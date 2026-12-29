/* Dados do app. Todas as telas usam a mesma interface, venha o dado de onde vier:
     on(colecao, fn) · set(colecao, id, doc) · del(colecao, id) · lote(ops) · novoId()
   Modos:
     claude  – dentro do Claude (artifact): banco compartilhado do próprio Claude.
     exemplo – dados fictícios guardados só neste aparelho, para conhecer o app.
     nuvem   – coordenação: dados num repositório PRIVADO do GitHub (servir-altar-dados),
               sincronizados entre aparelhos. A cada mudança, a parte pública (escala, nomes
               e chave Pix, nunca pagamentos) é publicada CRIPTOGRAFADA para os servidores.
     grupo   – servidores: leem a escala criptografada com o código do grupo. Só leitura. */
// Versão de teste (pasta /teste/): nomes inventados, sem login e com a memória do aparelho separada do app de verdade
const TESTE = /\/teste\//.test(location.pathname);
const PREFIXO = TESTE ? "teste_" : "";
const Dados = (() => {
  const GH = {
    api: "https://api.github.com",
    dono: "Schneidr17",
    repoDados: "servir-altar-dados", arquivoDados: "dados.json",
    repoApp: "servir-altar", arquivoGrupo: "dados/grupo.json"
  };
  // Só para testes no computador (localhost): permite apontar para um GitHub simulado
  try { if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem("sa_teste_api")) GH.api = localStorage.getItem("sa_teste_api"); } catch (e) {}

  const ler = k => { try { return JSON.parse(localStorage.getItem(PREFIXO + k)); } catch (e) { return null; } };
  const gravar = (k, v) => { try { v == null ? localStorage.removeItem(PREFIXO + k) : localStorage.setItem(PREFIXO + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const novoId = () => { const a = crypto.getRandomValues(new Uint8Array(15)); return Array.from(a, x => "abcdefghijklmnopqrstuvwxyz0123456789"[x % 36]).join("").slice(0, 20); };
  const b64 = bytes => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(String(s).replace(/\s/g, "")), c => c.charCodeAt(0));
  const textoB64 = t => b64(new TextEncoder().encode(t));
  const b64Texto = s => new TextDecoder().decode(unb64(s));

  /* ---------- Estado em memória com histórico por documento ----------
     estado = { v:1, t, cols: { escala: { id: {...doc, _t} }, ... } }
     _t = momento da última mudança do documento; exclusões viram {_del:1,_t} para sincronizar. */
  const vazio = () => ({ v: 1, t: 0, cols: {} });
  function lista(st, col) {
    return Object.entries((st.cols || {})[col] || {}).filter(([, d]) => d && !d._del)
      .map(([id, d]) => { const { _t, ...resto } = d; return { id, ...resto }; });
  }
  function mesclar(a, b) {
    const out = { v: 1, t: Math.max(a.t || 0, b.t || 0), cols: {} };
    const cols = new Set([...Object.keys(a.cols || {}), ...Object.keys(b.cols || {})]);
    for (const c of cols) {
      const A = (a.cols || {})[c] || {}, B = (b.cols || {})[c] || {}, O = {};
      for (const id of new Set([...Object.keys(A), ...Object.keys(B)])) {
        const x = A[id], y = B[id];
        O[id] = !x ? y : !y ? x : ((y._t || 0) > (x._t || 0) ? y : x);
      }
      out.cols[c] = O;
    }
    return out;
  }
  function limparExcluidos(st, dias = 90) {
    const lim = Date.now() - dias * 864e5;
    for (const c of Object.keys(st.cols || {})) for (const [id, d] of Object.entries(st.cols[c])) if (d && d._del && (d._t || 0) < lim) delete st.cols[c][id];
    return st;
  }

  /* ---------- Loja local (modo exemplo e base dos modos nuvem/grupo) ---------- */
  function lojaLocal(chave, semente, opcoes = {}) {
    let st = ler(chave);
    if (!st || !st.cols) { st = semente ? semente() : vazio(); gravar(chave, st); }
    const subs = {};
    const emitir = col => (subs[col] || []).forEach(fn => { try { fn(lista(st, col)); } catch (e) { console.error(e); } });
    const emitirTudo = () => Object.keys(subs).forEach(emitir);
    const salvo = cols => { st.t = Date.now(); gravar(chave, st); cols.forEach(emitir); opcoes.aoMudar && opcoes.aoMudar(); };
    const somenteLeitura = () => { throw new Error("somente-leitura"); };
    return {
      on(col, fn) { (subs[col] = subs[col] || []).push(fn); setTimeout(() => fn(lista(st, col)), 0); return () => { subs[col] = subs[col].filter(f => f !== fn); }; },
      async set(col, id, doc) { if (opcoes.leitura) somenteLeitura(); (st.cols[col] = st.cols[col] || {})[id] = { ...doc, _t: Date.now() }; salvo([col]); },
      async del(col, id) { if (opcoes.leitura) somenteLeitura(); (st.cols[col] = st.cols[col] || {})[id] = { _del: 1, _t: Date.now() }; salvo([col]); },
      async lote(ops) {
        if (opcoes.leitura) somenteLeitura();
        const t = Date.now(), cols = new Set();
        ops.forEach((o, i) => { st.cols[o.col] = st.cols[o.col] || {}; st.cols[o.col][o.id] = o.op === "del" ? { _del: 1, _t: t + i } : { ...o.doc, _t: t + i }; cols.add(o.col); });
        salvo([...cols]);
      },
      novoId,
      estado: () => st,
      trocar(novo) { st = novo && novo.cols ? novo : vazio(); gravar(chave, st); emitirTudo(); },
      apagar() { gravar(chave, null); }
    };
  }

  /* ---------- Dentro do Claude ---------- */
  function lojaClaude(db) {
    return {
      on(col, fn) { return db.collection(col).onSnapshot(s => fn(s.docs.map(d => ({ id: d.id, ...d.data() }))), () => fn(null)); },
      set: (col, id, doc) => db.doc(col + "/" + id).set(doc),
      del: (col, id) => db.doc(col + "/" + id).delete(),
      async lote(ops) { for (const o of ops) await (o.op === "del" ? db.doc(o.col + "/" + o.id).delete() : db.doc(o.col + "/" + o.id).set(o.doc)); },
      novoId: () => db.collection("escala").doc().id
    };
  }

  /* ---------- GitHub ---------- */
  function erroGH(status) {
    if (status === 401) return { code: "auth", message: "O GitHub recusou a chave de acesso. Crie uma chave nova e conecte de novo." };
    if (status === 403) return { code: "perm", message: "A chave precisa da permissão “Contents: Read and write” nos repositórios servir-altar e servir-altar-dados." };
    if (status === 404) return { code: "missing", message: "A chave não enxerga o repositório. Confira se servir-altar e servir-altar-dados estão marcados na chave." };
    if (status === 409 || status === 422) return { code: "conflict", message: "Dois aparelhos salvaram ao mesmo tempo. Tentando de novo…" };
    return { code: "http", message: "O GitHub respondeu com erro " + status + ". Tente de novo em instantes." };
  }
  async function gh(token, caminho, opts = {}) {
    let r;
    try {
      r = await fetch(GH.api + caminho, { ...opts, cache: "no-store", headers: {
        ...(token ? { Authorization: "Bearer " + token } : {}), Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28",
        ...(opts.body ? { "Content-Type": "application/json" } : {}) } });
    } catch (e) { throw { code: "offline", message: "Sem internet. As mudanças ficam guardadas neste aparelho e sobem depois." }; }
    if (!r.ok) throw erroGH(r.status);
    return r.json();
  }
  async function lerArquivo(token, repo, nome) {
    const base = `/repos/${GH.dono}/${repo}`;
    let f;
    try { f = await gh(token, `${base}/contents/${nome}`); }
    catch (e) { if (e.code !== "missing") throw e; await gh(token, base); return { data: null, sha: null }; }
    let conteudo = f.content;
    if (!conteudo) conteudo = (await gh(token, `${base}/git/blobs/${f.sha}`)).content; // arquivos acima de 1 MB
    try { return { data: JSON.parse(b64Texto(conteudo)), sha: f.sha }; } catch (e) { return { data: null, sha: f.sha }; }
  }
  const escreverArquivo = (token, repo, nome, obj, sha, msg) => gh(token, `/repos/${GH.dono}/${repo}/contents/${nome}`, { method: "PUT",
    body: JSON.stringify({ message: msg, content: textoB64(JSON.stringify(obj)), ...(sha ? { sha } : {}) }) });

  /* ---------- Código do grupo e criptografia (PBKDF2 + AES-256-GCM) ---------- */
  const ALFA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const limparCodigo = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  function gerarCodigo() {
    let s = "";
    while (s.length < 12) for (const x of crypto.getRandomValues(new Uint8Array(16))) if (x < 248 && s.length < 12) s += ALFA[x % 31];
    return s.slice(0, 4) + "-" + s.slice(4, 8) + "-" + s.slice(8);
  }
  async function derivar(codigo, salt, it) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(limparCodigo(codigo)), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: it, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  const chaves = new Map(); // a derivação é lenta de propósito: guarda a chave de cada sal já usado
  async function chaveDe(codigo, salt, it) {
    const k = limparCodigo(codigo) + "|" + b64(salt) + "|" + it;
    if (!chaves.has(k)) chaves.set(k, await derivar(codigo, salt, it));
    return chaves.get(k);
  }
  async function cifrarBytes(bytes, codigo, salt) {
    salt = salt || crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12)), it = 310000, k = await chaveDe(codigo, salt, it);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, bytes));
    return { v: 1, alg: "PBKDF2-SHA256+AES-256-GCM", it, salt: b64(salt), iv: b64(iv), ct: b64(ct), t: Date.now() };
  }
  async function decifrarBytes(env, codigo) {
    const k = await chaveDe(codigo, unb64(env.salt), env.it || 310000);
    try { return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(env.iv) }, k, unb64(env.ct))); }
    catch (e) { throw { code: "codigo", message: "Código do grupo incorreto. Confira com a coordenação." }; }
  }
  const cifrar = (texto, codigo) => cifrarBytes(new TextEncoder().encode(texto), codigo);
  const decifrar = async (env, codigo) => new TextDecoder().decode(await decifrarBytes(env, codigo));
  // As fotos usam um sal fixo por código, para a chave ser derivada uma vez só
  const SAL_FOTOS = new TextEncoder().encode("servir-altar-fotos");
  async function baixarFoto(arquivo, codigo) {
    const urls = [`https://raw.githubusercontent.com/${GH.dono}/${GH.repoApp}/main/${arquivo}`, arquivo];
    if (GH.api !== "https://api.github.com") urls.unshift(`${GH.api}/raw/${GH.repoApp}/${arquivo}`);
    for (const u of urls) { try { const r = await fetch(u); if (r.ok) return new Blob([await decifrarBytes(await r.json(), codigo)], { type: "image/jpeg" }); } catch (e) { if (e && e.code === "codigo") throw e; } }
    throw { code: "foto", message: "Não foi possível abrir a foto." };
  }

  // Parte que os servidores podem ver: escala (sem ligação com o cadastro), nome e nível de cada um e a chave Pix
  function extrairPublico(st) {
    const cols = st.cols || {}, out = { v: 1, t: Date.now(), cols: { escala: {}, situacao: {}, config: {} } };
    for (const [id, e] of Object.entries(cols.escala || {})) if (e && !e._del)
      out.cols.escala[id] = { data: e.data, hora: e.hora, celebracao: e.celebracao, comunidade: e.comunidade, obs: e.obs || "",
        funcoes: (e.funcoes || []).map(f => ({ funcao: f.funcao, ...(f.nome ? { nome: f.nome } : {}) })) };
    for (const [id, s] of Object.entries(cols.situacao || {})) if (s && !s._del && s.ativo !== false) out.cols.situacao[id] = { nome: s.nome, ativo: true, tipo: s.tipo || "Coroinha" };
    out.cols.avisos = {}; out.cols.fotos = {}; out.cols.videos = {}; out.cols.eventos = {};
    for (const [id, v] of Object.entries(cols.eventos || {})) if (v && !v._del) out.cols.eventos[id] = { titulo: v.titulo, tipo: v.tipo || "", data: v.data, hora: v.hora || "", local: v.local || "", descricao: v.descricao || "" };
    for (const [id, v] of Object.entries(cols.videos || {})) if (v && !v._del) out.cols.videos[id] = { titulo: v.titulo, url: v.url, data: v.data };
    for (const [id, a] of Object.entries(cols.avisos || {})) if (a && !a._del) out.cols.avisos[id] = { titulo: a.titulo, texto: a.texto || "", criado: a.criado, ate: a.ate || "", fixado: !!a.fixado };
    for (const [id, f] of Object.entries(cols.fotos || {})) if (f && !f._del) out.cols.fotos[id] = { arquivo: f.arquivo, legenda: f.legenda || "", data: f.data };
    const g = ((cols.config || {}).geral) || {};
    out.cols.config.geral = { valorMensal: g.valorMensal, inicioEscala: g.inicioEscala || "", ...(g.pix ? { pix: g.pix } : {}), ...(g.telCoordenacao ? { telCoordenacao: g.telCoordenacao } : {}) };
    return out;
  }

  /* ---------- Coordenação: repositório privado ---------- */
  function lojaNuvem(cfg, aoStatus) {
    const SY = { ocupado: false, timer: 0, ultima: ler("sa_nuvem_ultima") || 0, erro: "", pendente: false, mudancas: 0 };
    const avisar = () => aoStatus && aoStatus({ ...SY });
    const loja = lojaLocal("sa_dados_nuvem", null, { aoMudar: () => { SY.pendente = true; SY.mudancas++; agendar(); avisar(); } });
    function agendar(ms = 2500) { clearTimeout(SY.timer); SY.timer = setTimeout(rodada, ms); }
    async function publicarGrupo(st) {
      const codigo = (((st.cols.config || {}).grupo) || {}).codigo;
      if (!codigo) return;
      const texto = JSON.stringify(extrairPublico(st).cols);
      if (texto === ler("sa_grupo_publicado")) return;
      const env = await cifrar(texto, codigo);
      const { sha } = await lerArquivo(cfg.token, GH.repoApp, GH.arquivoGrupo).catch(() => ({ sha: null }));
      await escreverArquivo(cfg.token, GH.repoApp, GH.arquivoGrupo, env, sha, "Atualiza a escala do grupo (criptografada)");
      gravar("sa_grupo_publicado", texto);
    }
    let parado = false;
    async function rodada() {
      if (parado) return;
      if (SY.ocupado) return agendar(1500);
      SY.ocupado = true; avisar();
      const inicio = SY.mudancas;
      try {
        const { data: remoto, sha } = await lerArquivo(cfg.token, GH.repoDados, GH.arquivoDados);
        const local = JSON.parse(JSON.stringify(loja.estado()));
        const junto = limparExcluidos(remoto && remoto.cols ? mesclar(local, remoto) : local);
        const tJ = JSON.stringify(junto.cols);
        if (!remoto || tJ !== JSON.stringify(remoto.cols)) await escreverArquivo(cfg.token, GH.repoDados, GH.arquivoDados, junto, sha, "Atualiza os dados do Servir ao Altar");
        // mescla de novo com o que mudou neste aparelho enquanto a rede respondia
        const agora = mesclar(loja.estado(), junto);
        if (JSON.stringify(agora.cols) !== JSON.stringify(loja.estado().cols)) loja.trocar(agora);
        await publicarGrupo(junto);
        SY.ultima = Date.now(); gravar("sa_nuvem_ultima", SY.ultima); SY.erro = "";
        SY.pendente = SY.mudancas !== inicio;
        if (SY.pendente) agendar(1500);
      } catch (e) {
        SY.erro = e.message || "Não foi possível sincronizar agora.";
        if (e.code === "conflict") agendar(3000); else if (e.code === "offline") agendar(30000);
      }
      SY.ocupado = false; avisar();
    }
    const intervalo = setInterval(() => { if (document.visibilityState === "visible") rodada(); }, 120000);
    const aoVer = () => { if (document.visibilityState === "visible" || SY.pendente) rodada(); };
    document.addEventListener("visibilitychange", aoVer);
    window.addEventListener("online", rodada);
    setTimeout(rodada, 50);
    // Foto: cifrada com o código do grupo e guardada no repositório do app (só quem tem o código vê)
    async function enviarFoto(id, bytes) {
      const codigo = (((loja.estado().cols.config || {}).grupo) || {}).codigo;
      if (!codigo) throw { code: "semcodigo", message: "Crie o código do grupo antes de enviar fotos." };
      const arquivo = `dados/fotos/${id}.json`;
      await escreverArquivo(cfg.token, GH.repoApp, arquivo, await cifrarBytes(bytes, codigo, SAL_FOTOS), null, "Nova foto no mural (criptografada)");
      return arquivo;
    }
    return { ...loja, sincronizar: rodada, status: () => ({ ...SY }), enviarFoto,
      parar: () => { parado = true; clearInterval(intervalo); clearTimeout(SY.timer); document.removeEventListener("visibilitychange", aoVer); window.removeEventListener("online", rodada); } };
  }
  async function conectarNuvem(token) {
    token = String(token || "").trim();
    const user = await gh(token, "/user");
    const repo = await gh(token, `/repos/${GH.dono}/${GH.repoDados}`);
    if (repo.private !== true) throw { code: "publico", message: "O repositório servir-altar-dados precisa ser privado." };
    const { data } = await lerArquivo(token, GH.repoDados, GH.arquivoDados);
    return { cfg: { token, login: user.login }, remoto: data && data.cols ? data : null };
  }

  /* ---------- Servidores: leitura do arquivo criptografado ---------- */
  async function baixarGrupo() {
    const urls = [
      `https://raw.githubusercontent.com/${GH.dono}/${GH.repoApp}/main/${GH.arquivoGrupo}?t=${Date.now()}`,
      `${GH.arquivoGrupo}?t=${Date.now()}`
    ];
    if (GH.api !== "https://api.github.com") urls.unshift(`${GH.api}/raw/${GH.repoApp}/${GH.arquivoGrupo}`);
    let ultimoErro = { code: "offline", message: "Sem internet. Mostrando a última escala salva neste aparelho." };
    for (const u of urls) {
      try { const r = await fetch(u, { cache: "no-store" }); if (r.ok) return await r.json(); if (r.status === 404) ultimoErro = { code: "vazio", message: "A coordenação ainda não publicou a escala do grupo." }; }
      catch (e) {}
    }
    throw ultimoErro;
  }
  async function abrirGrupo(codigo) {
    const env = await baixarGrupo();
    const cols = JSON.parse(await decifrar(env, codigo));
    return { v: 1, t: env.t || Date.now(), cols };
  }
  function lojaGrupo(codigo, aoStatus) {
    const SY = { ocupado: false, ultima: ler("sa_grupo_ultima") || 0, erro: "" };
    const loja = lojaLocal("sa_dados_grupo", null, { leitura: true });
    const avisar = () => aoStatus && aoStatus({ ...SY });
    let parado = false;
    async function rodada() {
      if (parado || SY.ocupado) return; SY.ocupado = true; avisar();
      try { const st = await abrirGrupo(codigo); if (!parado && JSON.stringify(st.cols) !== JSON.stringify(loja.estado().cols)) loja.trocar(st); SY.ultima = Date.now(); gravar("sa_grupo_ultima", SY.ultima); SY.erro = ""; }
      catch (e) { SY.erro = e.message || "Não foi possível atualizar a escala."; }
      SY.ocupado = false; avisar();
    }
    const intervalo = setInterval(() => { if (document.visibilityState === "visible") rodada(); }, 180000);
    const aoVer = () => { if (document.visibilityState === "visible") rodada(); };
    document.addEventListener("visibilitychange", aoVer);
    setTimeout(rodada, 50);
    return { ...loja, sincronizar: rodada, status: () => ({ ...SY }),
      parar: () => { parado = true; clearInterval(intervalo); document.removeEventListener("visibilitychange", aoVer); } };
  }

  return { GH, ler, gravar, novoId, baixarFoto, lojaLocal, lojaClaude, lojaNuvem, lojaGrupo, conectarNuvem, abrirGrupo, gerarCodigo, limparCodigo, cifrar, decifrar, mesclar, extrairPublico, lista };
})();
