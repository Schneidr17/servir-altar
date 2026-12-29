/* Contas com e-mail e senha (Firebase). Cada pessoa cria a conta, preenche a ficha de inscrição
   e a coordenação aprova. Quando o projeto do Firebase existir, a configuração entra aqui. */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAGgwGmHYm9375FeV0ixK3DFDxanqpy9LM",
  authDomain: "servir-altar.firebaseapp.com",
  projectId: "servir-altar",
  storageBucket: "servir-altar.firebasestorage.app",
  messagingSenderId: "753059397414",
  appId: "1:753059397414:web:f768a5ce61f992415c8be7"
};

const Fb = (() => {
  let auth = null, db = null, usuario = null, desligaUsuario = null;
  const SDK = "https://www.gstatic.com/firebasejs/10.14.1/";
  const carregar = src => new Promise((ok, erro) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = erro; document.head.appendChild(s); });
  async function preparar() {
    if (db) return true;
    for (const f of ["firebase-app-compat.js", "firebase-auth-compat.js", "firebase-firestore-compat.js"]) await carregar(SDK + f);
    firebase.initializeApp(FIREBASE_CONFIG);
    auth = firebase.auth(); db = firebase.firestore();
    try { await db.enablePersistence({ synchronizeTabs: true }); } catch (e) {}
    return true;
  }
  const erroTexto = e => ({
    "auth/invalid-email": "Esse e-mail não é válido.",
    "auth/email-already-in-use": "Já existe uma conta com esse e-mail. Toque em “Entrar”.",
    "auth/weak-password": "A senha precisa ter pelo menos 6 letras ou números.",
    "auth/invalid-credential": "E-mail ou senha incorretos.",
    "auth/wrong-password": "E-mail ou senha incorretos.",
    "auth/user-not-found": "Não achamos conta com esse e-mail. Toque em “Criar conta”.",
    "auth/too-many-requests": "Muitas tentativas. Espere alguns minutos e tente de novo.",
    "auth/network-request-failed": "Sem internet. Confira a conexão."
  }[e && e.code] || "Não foi possível agora. Tente de novo.");
  function loja() {
    return {
      on(col, fn) { return db.collection(col).onSnapshot(s => fn(s.docs.map(d => ({ id: d.id, ...d.data() }))), () => fn(null)); },
      set: (col, id, doc) => db.collection(col).doc(id).set(doc),
      del: (col, id) => db.collection(col).doc(id).delete(),
      async lote(ops) {
        for (let i = 0; i < ops.length; i += 400) {
          const b = db.batch();
          ops.slice(i, i + 400).forEach(o => o.op === "del" ? b.delete(db.collection(o.col).doc(o.id)) : b.set(db.collection(o.col).doc(o.id), o.doc));
          await b.commit();
        }
      },
      novoId: () => db.collection("escala").doc().id,
      ler: async (col, id) => { const d = await db.collection(col).doc(id).get(); return d.exists ? { id: d.id, ...d.data() } : null; }
    };
  }
  return {
    ativo: () => !!FIREBASE_CONFIG && !TESTE, preparar, loja, erroTexto,
    auth: () => auth, db: () => db, usuario: () => usuario,
    entrar: (email, senha) => auth.signInWithEmailAndPassword(email, senha),
    criar: (email, senha) => auth.createUserWithEmailAndPassword(email, senha),
    recuperar: email => auth.sendPasswordResetEmail(email),
    async sair() { try { await auth.signOut(); } catch (e) {} await this.limparAparelho(); },
    // apaga a cópia dos dados guardada no aparelho, para a próxima pessoa que usar não encontrar nada
    async limparAparelho() {
      try { await db.terminate(); await db.clearPersistence(); } catch (e) {}
      location.reload();
    },
    // acompanha a conta (pendente, servidor, coordenação) para trocar de tela na hora da aprovação
    seguirUsuario(u, aoMudar) {
      if (desligaUsuario) desligaUsuario();
      desligaUsuario = db.collection("usuarios").doc(u.uid).onSnapshot(async d => {
        if (!d.exists) { await db.collection("usuarios").doc(u.uid).set({ email: u.email, papel: "pendente", criado: hoje() }); return; }
        usuario = { uid: u.uid, ...d.data() }; aoMudar(usuario);
      }, () => aoMudar(null));
    },
    async virarCoordenacao(u) {
      const b = db.batch();
      b.set(db.collection("sistema").doc("dono"), { uid: u.uid, email: u.email, desde: hoje() });
      b.set(db.collection("usuarios").doc(u.uid), { email: u.email, papel: "coordenacao", nome: (usuario && usuario.nome) || "", criado: hoje() });
      await b.commit();
    },
    temDono: async () => { try { return (await db.collection("sistema").doc("dono").get()).exists; } catch (e) { return true; } },
    lerFicha: async uid => { const d = await db.collection("fichas").doc(uid).get(); return d.exists ? d.data() : null; },
    salvarFicha: (uid, ficha) => db.collection("fichas").doc(uid).set({ ...ficha, status: "pendente", enviada: hoje() }),
    desligar() { if (desligaUsuario) desligaUsuario(); desligaUsuario = null; usuario = null; }
  };
})();

/* ---------- Telas antes de entrar no app ---------- */
const TELAS = {};
let modoEntrar = "entrar";
TELAS.entrar = () => `<div class="vista entrada">
  <div class="entrada-topo"><span class="medalha" style="width:92px;height:92px"><img src="${esc(imgEmblema())}" alt=""></span>
    <h2>Bem-vindo ao Servir ao Altar</h2><p class="meta">Acólitos e Coroinhas São Tarcísio · Paróquia Nossa Senhora da Conceição</p></div>
  <section class="cartao form">
    <div class="seg" role="group" aria-label="Entrar ou criar conta" style="align-self:center"><button type="button" data-modo-e="entrar" aria-pressed="${modoEntrar === "entrar"}">Entrar</button><button type="button" data-modo-e="criar" aria-pressed="${modoEntrar === "criar"}">Criar conta</button></div>
    <form class="form" id="fEntrar">
      <label class="campo">E-mail<input type="email" id="en_email" autocomplete="email" inputmode="email" placeholder="seuemail@gmail.com"></label>
      <label class="campo">Senha<input type="password" id="en_senha" autocomplete="${modoEntrar === "entrar" ? "current-password" : "new-password"}" placeholder="${modoEntrar === "entrar" ? "Sua senha" : "Pelo menos 6 letras ou números"}"></label>
      ${modoEntrar === "criar" ? '<label class="campo">Repita a senha<input type="password" id="en_senha2" autocomplete="new-password"></label><p class="nota">Crianças e adolescentes: peça ajuda ao seu responsável para criar a conta.</p>' : ""}
      <button class="btn primario" type="submit" id="en_ok">${modoEntrar === "entrar" ? "Entrar" : "Criar conta"}</button>
      <p class="nota" id="en_msg" role="alert"></p>
      ${modoEntrar === "entrar" ? '<button class="btn leve sm" type="button" id="en_esqueci">Esqueci a senha</button>' : ""}
    </form></section>
  <button class="btn leve" type="button" id="en_exemplo">${IC.olho} Ver o app de exemplo, sem conta</button></div>`;
const LIGAR_TELA = {};
LIGAR_TELA.entrar = root => {
  $$("[data-modo-e]", root).forEach(b => b.onclick = () => { modoEntrar = b.dataset.modoE; render(); });
  $("#en_exemplo", root).onclick = () => { lsSet("modo", "exemplo"); S.tela = null; iniciarLoja(); };
  const msg = $("#en_msg", root);
  const es = $("#en_esqueci", root);
  if (es) es.onclick = async () => {
    const email = $("#en_email", root).value.trim(); if (!email) { msg.textContent = "Digite seu e-mail acima e toque de novo em “Esqueci a senha”."; return; }
    try { await Fb.recuperar(email); msg.textContent = "Mandamos um link para criar uma senha nova. Veja seu e-mail (e a caixa de spam)."; } catch (e) { msg.textContent = Fb.erroTexto(e); }
  };
  $("#fEntrar", root).onsubmit = async ev => {
    ev.preventDefault();
    const email = $("#en_email", root).value.trim(), senha = $("#en_senha", root).value, ok = $("#en_ok", root);
    if (modoEntrar === "criar" && senha !== $("#en_senha2", root).value) { msg.textContent = "As duas senhas não são iguais."; return; }
    ok.disabled = true; msg.textContent = "";
    try { modoEntrar === "entrar" ? await Fb.entrar(email, senha) : await Fb.criar(email, senha); }
    catch (e) { msg.textContent = Fb.erroTexto(e); ok.disabled = false; }
  };
};

/* Ficha de inscrição (os mesmos dados que o formulário pedia, e mais a disponibilidade em toques) */
let fichaRascunho = null;
TELAS.ficha = () => {
  const f = fichaRascunho || {}, locais = [MATRIZ, ...COMUNIDADES];
  const disp = f.dispSel || {};
  const linhaDia = dw => `<div class="dia-disp"><span class="rotulo">${cap(DIAS[dw])}</span><div class="chips">${(HORARIOS[dw] || []).map(([h]) => `<button type="button" class="chip" data-disp="${dw}|${h}" aria-pressed="${!!(disp[dw] || []).includes(h)}">${H(h)}</button>`).join("")}</div></div>`;
  const inp = (id, lab, type = "text", ph = "", extra = "") => `<label class="campo">${lab}<input type="${type}" id="fi_${id}" value="${esc(f[id] || "")}" placeholder="${ph}" ${extra}></label>`;
  return `<div class="vista">
    <div class="cab"><h2>Ficha de inscrição</h2><button class="btn sm leve" type="button" id="fiSair">Sair</button></div>
    <p class="meta">Preencha com calma. A coordenação confere e libera o seu acesso. Se você já serve no altar, preencha também: assim atualizamos o seu cadastro.</p>
    <form class="form" id="fFicha">
      <fieldset><legend>Acólito ou coroinha</legend>
        ${inp("nome", "Nome completo *", "text", "Como está na certidão")}
        <div class="dois"><label class="campo">Data de nascimento *${campoData("fi_nascimento", f.nascimento)}</label>${inp("telefone", "Telefone (se tiver)", "tel", "(31) 90000-0000")}</div>
        <div class="dois"><label class="campo">Comunidade *<select id="fi_comunidade">${locais.map(c => `<option ${c === (f.comunidade || MATRIZ) ? "selected" : ""}>${esc(c)}</option>`).join("")}<option ${f.comunidade && !locais.includes(f.comunidade) ? "selected" : ""}>Outra</option></select></label>
          <label class="campo">Você já serve no altar?<select id="fi_situacao">${["Sou novo, quero começar", "Já sirvo como Coroinha", "Já sirvo como Acólito", "Já sirvo como Cerimoniário"].map(o => `<option ${o === f.situacao ? "selected" : ""}>${o}</option>`).join("")}</select></label></div>
      </fieldset>
      <fieldset><legend>Responsável</legend>
        ${inp("responsavel", "Nome completo do responsável *")}
        <div class="dois"><label class="campo">Parentesco<select id="fi_parentesco">${PARENTESCOS.map(p => `<option ${p === (f.parentesco || "Mãe") ? "selected" : ""}>${p}</option>`).join("")}<option ${f.parentesco === "Eu mesmo" ? "selected" : ""}>Eu mesmo</option></select></label>${inp("telResponsavel", "Telefone do responsável *", "tel", "(31) 90000-0000")}</div>
        ${inp("outroResponsavel", "Outro responsável (opcional)")}
        <div class="dois"><label class="campo">Parentesco<select id="fi_outroParentesco"><option></option>${PARENTESCOS.map(p => `<option ${p === f.outroParentesco ? "selected" : ""}>${p}</option>`).join("")}</select></label>${inp("outroTelefone", "Telefone do outro responsável", "tel")}</div>
      </fieldset>
      <fieldset><legend>Quando pode servir na Matriz</legend><p class="nota" style="margin-top:-4px">Toque nos horários em que você pode servir.</p>${SEMANA.map(linhaDia).join("")}</fieldset>
      <label class="campo">Saúde, alergias ou algo que a coordenação deva saber<textarea id="fi_obs" placeholder="Opcional">${esc(f.obs || "")}</textarea></label>
      <label class="aceite"><input type="checkbox" id="fi_aceite" ${f.aceite ? "checked" : ""}> <span>Autorizo a coordenação dos Acólitos e Coroinhas São Tarcísio a guardar estes dados para organizar a escala e falar com a família. Se o servidor tem menos de 18 anos, sou o responsável ou tenho a autorização dele.</span></label>
      <button class="btn ouro" type="submit" id="fi_ok">Enviar ficha</button><p class="nota" id="fi_msg" role="alert"></p>
    </form></div>`;
};
function lerFicha(root) {
  const g = id => ($("#fi_" + id, root) || {}).value?.trim?.() || "";
  const disp = {}; $$("[data-disp]", root).forEach(b => { if (b.getAttribute("aria-pressed") === "true") { const [dw, h] = b.dataset.disp.split("|"); (disp[dw] = disp[dw] || []).push(h); } });
  return { nome: g("nome"), nascimento: g("nascimento"), telefone: g("telefone"), comunidade: g("comunidade"), situacao: g("situacao"), responsavel: g("responsavel"), parentesco: g("parentesco"),
    telResponsavel: g("telResponsavel"), outroResponsavel: g("outroResponsavel"), outroParentesco: g("outroParentesco"), outroTelefone: g("outroTelefone"), obs: g("obs"), aceite: $("#fi_aceite", root).checked, dispSel: disp };
}
const textoDisp = disp => SEMANA.filter(dw => (disp[dw] || []).length).map(dw => `${cap(DIAS[dw])} às ${disp[dw].sort().map(H).join(" e ")}`).join("; ");
LIGAR_TELA.ficha = root => {
  $$("[data-disp]", root).forEach(b => b.onclick = () => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); vibrar(5); });
  $("#fiSair", root).onclick = () => Fb.sair();
  $("#fFicha", root).onsubmit = async ev => {
    ev.preventDefault();
    const f = lerFicha(root), msg = $("#fi_msg", root); fichaRascunho = f;
    if (!f.nome || f.nome.split(/\s+/).length < 2) { msg.textContent = "Escreva o nome completo."; return; }
    const nasc = iso(f.nascimento); if (!nasc) { msg.textContent = "Data de nascimento inválida. Use dia/mês/ano, ex.: 05/03/2012."; return; }
    if (!f.responsavel || String(f.telResponsavel).replace(/\D/g, "").length < 10) { msg.textContent = "Preencha o responsável e o telefone com DDD."; return; }
    if (!f.aceite) { msg.textContent = "Marque a autorização no fim da ficha."; return; }
    const ok = $("#fi_ok", root); ok.disabled = true; ok.textContent = "Enviando…";
    try {
      const u = Fb.auth().currentUser;
      await Fb.salvarFicha(u.uid, { ...f, nascimento: nasc, telefone: f.telefone.replace(/\D/g, ""), telResponsavel: f.telResponsavel.replace(/\D/g, ""), outroTelefone: f.outroTelefone.replace(/\D/g, ""), disponibilidade: textoDisp(f.dispSel), email: u.email });
      S.minhaFicha = await Fb.lerFicha(u.uid); S.tela = "espera"; vibrar(15); confete(); render();
    } catch (e) { msg.textContent = "Não foi possível enviar. Confira a internet e tente de novo."; ok.disabled = false; ok.textContent = "Enviar ficha"; }
  };
};
TELAS.espera = () => {
  const f = S.minhaFicha || {};
  return `<div class="vista entrada"><div class="entrada-topo"><span class="medalha" style="width:84px;height:84px"><img src="${esc(imgEmblema())}" alt=""></span>
    <h2>Ficha enviada!</h2><p class="meta">A coordenação vai conferir e liberar o seu acesso. Quando liberar, o app abre sozinho.</p></div>
    <section class="cartao"><span class="rotulo">Sua ficha</span><dl class="ficha" style="margin-top:10px"><dt>Nome</dt><dd>${esc(f.nome || "")}</dd><dt>Nascimento</dt><dd>${esc(br(f.nascimento))}</dd><dt>Comunidade</dt><dd>${esc(f.comunidade || "")}</dd><dt>Responsável</dt><dd>${esc(f.responsavel || "")}</dd><dt>Disponibilidade</dt><dd>${esc(f.disponibilidade || "—")}</dd></dl></section>
    <div class="dois"><button class="btn" type="button" id="esEditar">${IC.editar} Corrigir a ficha</button><button class="btn leve" type="button" id="esSair">Sair da conta</button></div>
    ${S.podeSerDono ? `<section class="faixa ouro">${IC.chave}<div><b>Primeira configuração</b> Se você é a coordenação e está configurando o app agora, toque abaixo. Só funciona uma vez.<div class="acoes"><button class="btn sm ouro" type="button" id="esDono">Sou a coordenação</button></div></div></section>` : ""}</div>`;
};
LIGAR_TELA.espera = root => {
  $("#esEditar", root).onclick = () => { fichaRascunho = { ...(S.minhaFicha || {}), nascimento: S.minhaFicha && S.minhaFicha.nascimento }; S.tela = "ficha"; render(); };
  $("#esSair", root).onclick = () => Fb.sair();
  const d = $("#esDono", root); if (d) d.onclick = async () => { try { await Fb.virarCoordenacao(Fb.auth().currentUser); toast("Pronto! Você é a coordenação."); } catch (e) { toast("A coordenação já foi configurada por outra conta."); } };
};

/* ---------- Coordenação: aprovar inscrições ---------- */
function vInscricoes() {
  const pend = S.fichas.filter(f => f.status === "pendente").sort((a, b) => (a.enviada || "").localeCompare(b.enviada || ""));
  const feitas = S.fichas.filter(f => f.status !== "pendente").slice(0, 10);
  const card = f => `<button type="button" class="cartao pessoa" data-ficha="${f.id}"><span class="avatar">${esc(iniciais(f.nome))}</span><span class="txt"><span class="nm">${esc(f.nome)}</span><span class="meta">${esc(f.situacao || "")} · ${esc(f.comunidade || "")}</span><br><span class="nota">Enviada em ${esc(br(f.enviada))}</span></span>${f.status === "pendente" ? '<span class="pilula pend">Aguardando</span>' : f.status === "aprovada" ? '<span class="pilula ok">Aprovada</span>' : '<span class="pilula off">Recusada</span>'}</button>`;
  return `<div class="vista">${segMembros()}
    <div class="cab"><h2>Inscrições</h2></div>
    <p class="nota">Cada pessoa cria a conta no app e preenche a ficha. Aqui você confere e libera o acesso.</p>
    ${pend.length ? `<div class="lista">${pend.map(card).join("")}</div>` : '<div class="vazio"><b>Nenhuma inscrição esperando</b>Mande o link do app para os servidores e responsáveis criarem a conta.</div>'}
    ${feitas.length ? `<span class="rotulo">Já respondidas</span><div class="lista">${feitas.map(card).join("")}</div>` : ""}</div>`;
}
function ligarInscricoes(root) { $$("[data-ficha]", root).forEach(b => b.onclick = () => verFichaCoord(S.fichas.find(f => f.id === b.dataset.ficha))); }
function verFichaCoord(f) {
  if (!f) return;
  const tn = norm(f.nome).split(" ");
  const parecidos = S.membros.map(m => { const u = norm(m.nome).split(" "); return { m, n: u.filter(w => tn.includes(w)).length + (u[0] === tn[0] ? 1 : 0) }; }).filter(x => x.n >= 2).sort((a, b) => b.n - a.n).slice(0, 4);
  const tipoDe = s => /Acólito/.test(s) ? "Acólito" : /Cerimoniário/.test(s) ? "Cerimoniário" : "Coroinha";
  abrirFolha(f.nome, `<div class="form">
    <dl class="ficha"><dt>E-mail da conta</dt><dd>${esc(f.email || "")}</dd><dt>Nascimento</dt><dd>${esc(br(f.nascimento))} (${idade(f.nascimento)} anos)</dd><dt>Comunidade</dt><dd>${esc(f.comunidade)}</dd><dt>Situação</dt><dd>${esc(f.situacao)}</dd><dt>Telefone</dt><dd>${esc(foneBonito(f.telefone))}</dd>
      <dt>Responsável</dt><dd>${esc(f.responsavel)} (${esc(f.parentesco)}) · ${esc(foneBonito(f.telResponsavel))}</dd>${f.outroResponsavel ? `<dt>Outro</dt><dd>${esc(f.outroResponsavel)} ${f.outroParentesco ? "(" + esc(f.outroParentesco) + ")" : ""} · ${esc(foneBonito(f.outroTelefone))}</dd>` : ""}
      <dt>Disponibilidade</dt><dd>${esc(f.disponibilidade || "—")}</dd>${f.obs ? `<dt>Observações</dt><dd>${esc(f.obs)}</dd>` : ""}</dl>
    ${f.status === "pendente" ? `
    <div class="campo"><span>Ligar a um cadastro que já existe</span>
      <select id="liga"><option value="">Criar cadastro novo</option>${parecidos.map(x => `<option value="${x.m.id}" selected>${esc(x.m.nome)} (parecido)</option>`).join("")}${S.membros.filter(m => !parecidos.some(x => x.m.id === m.id)).sort((a, b) => a.nome.localeCompare(b.nome, "pt")).map(m => `<option value="${m.id}">${esc(m.nome)}</option>`).join("")}</select>
      <span class="nota">Se a pessoa já estava na lista, escolha o nome: o cadastro dela é atualizado com a ficha.</span></div>
    <div class="campo"><span>Acesso</span><div class="seg" role="group" style="align-self:flex-start"><button type="button" data-pap="servidor" aria-pressed="true">Servidor</button><button type="button" data-pap="coordenacao" aria-pressed="false">Coordenação</button></div></div>
    <button class="btn ouro" type="button" id="aprovar">${IC.check} Aprovar e liberar o acesso</button>
    <button class="btn perigo" type="button" id="recusar">Recusar</button>` : `<p class="meta">Esta ficha já foi ${f.status === "aprovada" ? "aprovada" : "recusada"}.</p>`}</div>`, c => {
    let papel = "servidor";
    $$("[data-pap]", c).forEach(b => b.onclick = () => { papel = b.dataset.pap; $$("[data-pap]", c).forEach(x => x.setAttribute("aria-pressed", x === b)); });
    const ap = c.querySelector("#aprovar");
    if (ap) ap.onclick = async () => {
      const ligar = c.querySelector("#liga").value, existente = ligar && membroPorId(ligar), id = existente ? existente.id : S.loja.novoId();
      const obs = [existente && existente.obs, f.outroResponsavel ? `Outro responsável: ${f.outroResponsavel}${f.outroParentesco ? " (" + f.outroParentesco + ")" : ""} ${f.outroTelefone || ""}`.trim() : "", f.obs ? "Saúde/observações: " + f.obs : ""].filter(Boolean);
      const membro = { ...(existente ? semId(existente) : { entrada: hoje(), ativo: true, endereco: "" }), nome: f.nome, nascimento: f.nascimento, comunidade: f.comunidade, telefone: f.telefone || (existente && existente.telefone) || "",
        responsavel: f.responsavel, parentesco: f.parentesco, telResponsavel: f.telResponsavel, disponibilidade: f.disponibilidade || (existente && existente.disponibilidade) || "",
        tipo: existente ? existente.tipo : tipoDe(f.situacao), obs: [...new Set(obs.join("\n").split("\n"))].join("\n"), ativo: true, uid: f.id };
      ap.disabled = true;
      try {
        await S.loja.lote([
          { op: "set", col: "membros", id, doc: membro },
          { op: "set", col: "usuarios", id: f.id, doc: { email: f.email || "", papel, nome: f.nome, membroId: id, criado: hoje() } },
          { op: "set", col: "fichas", id: f.id, doc: { ...semId(f), status: "aprovada", aprovadaEm: hoje(), membroId: id } }
        ]);
        await atualizarSituacao(id, membro);
        fecharFolha(); confete(); toast(`${primeiroNome(f.nome)} liberado no app.`);
      } catch (e) { ap.disabled = false; toast("Não foi possível aprovar. Tente de novo."); }
    };
    const re = c.querySelector("#recusar");
    if (re) re.onclick = async () => { if (await gravar("fichas", f.id, { ...semId(f), status: "recusada" })) { fecharFolha(); toast("Inscrição recusada."); } };
  });
}

/* ---------- Importar a cópia de segurança (dados que estavam no GitHub) ---------- */
function importarDados() {
  abrirFolha("Importar dados", `<div class="form"><p class="meta">Escolha o arquivo de dados (.json) com os membros, a escala e o caixa. Os documentos com o mesmo nome são substituídos.</p>
    <input type="file" id="arqImp" accept=".json,application/json"><p class="nota" id="impMsg"></p></div>`, c => {
    c.querySelector("#arqImp").onchange = async ev => {
      const msg = c.querySelector("#impMsg"), arq = ev.target.files[0]; if (!arq) return;
      try {
        const st = JSON.parse(await arq.text()), ops = [];
        for (const [col, docs] of Object.entries(st.cols || {})) {
          if (["fotos", "fotos_full"].includes(col)) continue;
          for (const [id, d] of Object.entries(docs)) { if (!d || d._del) continue; const { _t, ...doc } = d; if (col === "situacao") delete doc.meses; ops.push({ op: "set", col, id, doc }); }
        }
        msg.textContent = `Importando ${ops.length} registros…`;
        await S.loja.lote(ops);
        msg.textContent = `Pronto: ${ops.length} registros importados.`; toast("Dados importados."); confete();
      } catch (e) { msg.textContent = "Não foi possível ler o arquivo. Confira se é o arquivo certo (.json)."; }
    };
  });
}

/* ---------- Ligação com o resto do app ---------- */
async function iniciarFirebase() {
  S.tela = "carregando"; render();
  try { await Fb.preparar(); } catch (e) { S.tela = null; toast("Sem internet para entrar. Mostrando o exemplo."); lsSet("modo", "exemplo"); return iniciarLoja(); }
  Fb.auth().onAuthStateChanged(async u => {
    if (!u) { Fb.desligar(); S.tela = "entrar"; S.loja = null; render(); return; }
    Fb.seguirUsuario(u, async conta => {
      if (!conta) { S.tela = "entrar"; render(); return; }
      if (conta.papel === "servidor" || conta.papel === "coordenacao") {
        const mudou = S.tela || S.modo !== "firebase" || S.coord !== (conta.papel === "coordenacao");
        S.tela = null; S.modo = "firebase"; S.coord = conta.papel === "coordenacao"; S.admin = S.coord && !S.previa;
        S.eu = conta.nome || ls(chaveEu()) || ""; S.loja = Fb.loja(); S.sync = null;
        if (mudou) { conectarListas(); S.animar = true; render(); }
        return;
      }
      S.minhaFicha = await Fb.lerFicha(u.uid).catch(() => null);
      S.podeSerDono = !(await Fb.temDono());
      if (!S.minhaFicha) { fichaRascunho = fichaRascunho || { nome: "" }; S.tela = "ficha"; }
      else S.tela = S.minhaFicha.status === "recusada" ? "recusada" : "espera";
      render();
    });
  });
}
TELAS.carregando = () => `<div class="vista entrada"><div class="entrada-topo"><span class="medalha" style="width:84px;height:84px"><img src="${esc(imgEmblema())}" alt=""></span><p class="meta">Abrindo…</p></div></div>`;
TELAS.recusada = () => `<div class="vista entrada"><div class="entrada-topo"><h2>Inscrição não aprovada</h2><p class="meta">Fale com a coordenação dos Acólitos e Coroinhas para saber mais.</p></div><button class="btn" type="button" id="reSair">Sair da conta</button></div>`;
LIGAR_TELA.recusada = root => { $("#reSair", root).onclick = () => Fb.sair(); };
