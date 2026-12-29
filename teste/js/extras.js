/* Relatório do mês, caminho do servidor, agenda do grupo e checklist da sacristia.
   Usa o estado e os utilitários de app.js (carregado depois, mas só chamado após o início). */

/* ---------- Caminho do servidor ---------- */
const METAS_PADRAO = {
  "Acólito": { missas: 20, presenca: 85, reunioes: 3 },
  "Cerimoniário": { missas: 40, presenca: 90, reunioes: 6 }
};
const metas = () => ({ ...METAS_PADRAO, ...(S.config.metas || {}) });
const proximoNivel = tipo => tipo === "Cerimoniário" ? null : tipo === "Acólito" ? "Cerimoniário" : "Acólito";
// missas servidas: as que já passaram com a pessoa escalada e sem falta marcada
function servidas(teste) {
  let n = 0;
  S.escala.forEach(e => { if (!terminou(e)) return; (e.funcoes || []).forEach((f, i) => { const v = (e.presenca || {})[i]; if (teste(f) && v !== "f" && v !== "j") n++; }); });
  return n;
}
// Regras fixas do grupo para subir de nível
const REGRAS_TXT = {
  "Acólito": "Ter 14 anos ou mais, ir a pelo menos 80% das missas em que foi escalado e participar de 10 reuniões.",
  "Cerimoniário": "Ter feito a Crisma e ter 90% de presença nas missas OU 15 reuniões (basta um dos dois)."
};
function caminhoDe(m) {
  const alvo = proximoNivel(m.tipo); if (!alvo) return { alvo: null, itens: [], pronto: false };
  const pm = presencaDe(m.id), total = pm.p + pm.f, pct = total ? Math.round(pm.p / total * 100) : null, reun = presencaReunioes(m.id).p;
  const it = (rotulo, atual, meta, un, semDado, extra) => ({ rotulo, atual, meta, un, ok: !semDado && atual >= meta, semDado, ...extra });
  let itens, pronto;
  if (alvo === "Acólito") {
    const id = m.nascimento ? idade(m.nascimento) : null;
    itens = [it("Idade", id ?? 0, 14, " anos", id == null), it("Presença nas missas", pct ?? 0, 80, "%", pct == null), it("Reuniões", reun, 10, "")];
    pronto = itens.every(x => x.ok);
  } else {
    itens = [it("Presença nas missas", pct ?? 0, 90, "%", pct == null, { ou: true }), it("Reuniões", reun, 15, "", false, { ou: true }),
      { rotulo: "Crisma", sim: !!m.crisma, ok: !!m.crisma }];
    pronto = !!m.crisma && (itens[0].ok || itens[1].ok);
  }
  return { alvo, itens, pronto };
}

function barra(atual, meta, un = "") {
  const p = Math.min(100, meta ? Math.round(atual / meta * 100) : 0);
  return `<div class="trilha"><i style="width:${p}%" class="${p >= 100 ? "cheia" : ""}"></i></div><span class="nota num">${atual}${un} de ${meta}${un}</span>`;
}
function linhaRegra(x) {
  if (x.sim !== undefined) return `<div class="degrau"><span class="meta">${esc(x.rotulo)}</span><span class="nota">${x.sim ? "✅ Feita" : "⬜ Ainda não (marque no cadastro quando fizer)"}</span></div>`;
  return `<div class="degrau"><span class="meta">${esc(x.rotulo)}${x.semDado ? " · sem dado ainda" : ""}${x.ok ? " ✅" : ""}</span>${barra(x.atual, x.meta, x.un)}</div>`;
}
function blocoCaminho(m) {
  const c = caminhoDe(m);
  if (!c.alvo) return `<div class="caminho"><span class="rotulo">Caminho do servidor</span><p class="meta">${esc(primeiroNome(m.nome))} já é Cerimoniário, o último degrau. 🙌</p></div>`;
  const ou = c.itens.filter(x => x.ou), resto = c.itens.filter(x => !x.ou);
  return `<div class="caminho"><div class="cab"><span class="rotulo">Caminho até ${esc(c.alvo)}</span>${c.pronto ? '<span class="pilula ok">Pronto para subir</span>' : ""}</div>
    <p class="nota">${esc(REGRAS_TXT[c.alvo])}</p>
    ${ou.length ? `<div class="ou-grupo"><span class="nota"><b>Basta um destes:</b></span>${ou.map(linhaRegra).join('<span class="ou-sep">ou</span>')}</div>` : ""}
    ${resto.map(linhaRegra).join("")}
    ${c.pronto && podeEditar() ? `<button class="btn ouro" type="button" data-promover="${m.id}">Promover a ${esc(c.alvo)}</button>` : ""}</div>`;
}

async function promover(id) {
  const m = membroPorId(id), alvo = m && proximoNivel(m.tipo); if (!alvo) return;
  if (await gravar("membros", id, { ...semId(m), tipo: alvo })) { fecharFolha(); confete(); toast(`${primeiroNome(m.nome)} agora é ${alvo}!`, { rotulo: "Desfazer", fn: () => gravar("membros", id, semId(m)) }); }
}
// Versão do servidor: só o que a escala pública mostra (missas pelo nome) e o quiz deste aparelho
function cartaoMeuCaminho() {
  if (!S.eu) return "";
  const sit = S.situacao.find(x => norm(x.nome) === norm(S.eu)), tipo = (sit && sit.tipo) || "Coroinha", alvo = proximoNivel(tipo);
  const pr = typeof presencaNome === "function" ? presencaNome(S.eu) : { p: 0, f: 0 }, tot = pr.p + pr.f, pct = tot ? Math.round(pr.p / tot * 100) : null;
  const meta = alvo === "Cerimoniário" ? 90 : 80;
  return `<section class="cartao caminho-eu" aria-label="Meu caminho"><div class="cab"><span class="rotulo">Meu caminho · ${esc(tipo)}</span>${alvo ? `<span class="nota">próximo: ${esc(alvo)}</span>` : ""}</div>
    <div class="degraus">${["Coroinha", "Acólito", "Cerimoniário"].map((t, i, a) => `<span class="nivel ${t === tipo ? "atual" : a.indexOf(tipo) > i ? "feito" : ""}">${esc(t)}</span>`).join('<span class="liga"></span>')}</div>
    ${alvo ? `<p class="meta" style="margin-top:8px"><b>Para ser ${esc(alvo)}:</b> ${esc(REGRAS_TXT[alvo])}</p>
      <div class="degrau"><span class="meta">Minha presença nas missas${pct == null ? " · sem chamada ainda" : ""}</span>${barra(pct ?? 0, meta, "%")}</div>
      <p class="nota">As reuniões${alvo === "Acólito" ? " e a idade" : " e a Crisma"} a coordenação confere e avisa quando você estiver pronto para subir.</p>` : '<p class="meta">Você chegou ao último degrau. Ajude os mais novos! 🙌</p>'}</section>`;
}

function mudarMetas() {
  const mt = metas();
  const linha = alvo => `<fieldset><legend>Para virar ${alvo}</legend><div class="dois">
    <label class="campo">Missas servidas<input type="number" min="0" id="mt_${alvo}_missas" value="${mt[alvo].missas}"></label>
    <label class="campo">Presença mínima (%)<input type="number" min="0" max="100" id="mt_${alvo}_presenca" value="${mt[alvo].presenca}"></label></div>
    <label class="campo">Reuniões com presença<input type="number" min="0" id="mt_${alvo}_reunioes" value="${mt[alvo].reunioes}"></label></fieldset>`;
  abrirFolha("Metas do caminho", `<form class="form" id="fmt"><p class="meta">O app mostra quem já cumpriu as metas para subir de nível. Quem decide é sempre a coordenação.</p>${linha("Acólito")}${linha("Cerimoniário")}<button class="btn primario" type="submit">Salvar metas</button></form>`, c => {
    c.querySelector("#fmt").onsubmit = async ev => {
      ev.preventDefault();
      const novo = {}; for (const a of ["Acólito", "Cerimoniário"]) novo[a] = Object.fromEntries(["missas", "presenca", "reunioes"].map(k => [k, Number(c.querySelector(`#mt_${a}_${k}`).value) || 0]));
      if (await gravar("config", "geral", { ...S.config, metas: novo })) { fecharFolha(); toast("Metas salvas."); }
    };
  });
}

/* ---------- Relatório do mês ---------- */
function vRelatorio() {
  const mes = S.mesRel || hoje().slice(0, 7), [y, mm] = mes.split("-").map(Number);
  const doMes = S.escala.filter(e => e.data.slice(0, 7) === mes), feitas = doMes.filter(terminou);
  const vagas = doMes.reduce((s, e) => s + (e.funcoes || []).length, 0), cheias = doMes.reduce((s, e) => s + (e.funcoes || []).filter(f => f.nome).length, 0);
  const pres = { p: 0, f: 0, j: 0 }, porPessoa = {};
  feitas.forEach(e => (e.funcoes || []).forEach((f, i) => {
    if (!f.membroId) return; const v = (e.presenca || {})[i];
    const r = porPessoa[f.membroId] = porPessoa[f.membroId] || { s: 0, f: 0 };
    if (v === "f") r.f++; else if (v !== "j") r.s++;
    if (pres[v] != null) pres[v]++;
  }));
  const chamadas = feitas.filter(e => Object.keys(e.presenca || {}).length).length;
  const pctPres = pres.p + pres.f ? Math.round(pres.p / (pres.p + pres.f) * 100) : null;
  const ranking = Object.entries(porPessoa).map(([id, r]) => ({ m: membroPorId(id), ...r })).filter(x => x.m);
  const top = [...ranking].sort((a, b) => b.s - a.s).slice(0, 5), faltas = ranking.filter(x => x.f).sort((a, b) => b.f - a.f).slice(0, 5);
  const ativos = S.membros.filter(m => m.ativo !== false), naoServiram = ativos.filter(m => !porPessoa[m.id]);
  const reus = S.reunioes.filter(r => r.data.slice(0, 7) === mes);
  const reusCh = reus.filter(r => Object.keys(r.presenca || {}).length);
  const reuPres = reusCh.length ? Math.round(reusCh.reduce((s, r) => s + Object.values(r.presenca).filter(v => v === "p").length, 0) / reusCh.length) : null;
  let arrec = 0, pago = 0, np = 0;
  ativos.forEach(m => { const c = S.contrib[mes + "_" + m.id], v = c ? Number(c.valor) : valorMensal(); arrec += v; if (c && c.pago) { pago += v; np++; } });
  const prontos = ativos.map(m => ({ m, c: caminhoDe(m) })).filter(x => x.c.pronto);
  const aniv = ativos.filter(m => m.nascimento && Number(m.nascimento.slice(5, 7)) === mm);
  const opMes = Array.from({ length: 12 }, (_, i) => { const d = new Date(new Date().getFullYear(), new Date().getMonth() - 9 + i, 1); return ymd(d).slice(0, 7); }).reverse();
  const num = (v, l, cor) => `<div class="numero"><b style="${cor ? "color:" + cor : ""}">${v}</b><span>${l}</span></div>`;
  const lista = (arr, fn) => arr.length ? `<div class="pend-lista">${arr.map(fn).join("")}</div>` : '<p class="nota" style="margin-top:6px">Ninguém por aqui.</p>';
  const pessoa = (m, txt) => `<button type="button" class="pend-item" data-membro="${m.id}"><span class="avatar p ${classeTipo(m.tipo)}">${esc(iniciais(m.nome))}</span><span class="txt"><b>${esc(m.nome)}</b><span class="meta">${txt}</span></span></button>`;
  S._resumoMes = `📊 *Resumo de ${MESES_L[mm - 1]} de ${y}*\nAcólitos e Coroinhas São Tarcísio\n\n⛪ ${doMes.length} celebrações · ${cheias} de ${vagas} vagas preenchidas\n✅ Presença nas missas: ${pctPres == null ? "sem chamada" : pctPres + "%"}\n📋 Reuniões: ${reus.length}${reuPres != null ? " · média de " + reuPres + " presentes" : ""}\n💰 Caixa: ${brl(pago)} de ${brl(arrec)} · ${np} de ${ativos.length} em dia${top.length ? `\n\n🏅 Quem mais serviu:\n${top.slice(0, 3).map((x, i) => `${i + 1}. ${x.m.nome} (${x.s})`).join("\n")}` : ""}${aniv.length ? `\n\n🎂 Aniversariantes: ${aniv.map(m => primeiroNome(m.nome) + " (" + m.nascimento.slice(8) + ")").join(", ")}` : ""}\n\nDeus abençoe o nosso serviço! 🙏`;
  return `<div class="vista">
    ${segMembros()}
    <div class="cab"><h2>Relatório</h2><button class="btn sm primario" type="button" id="mandaRel">${IC.whats} Mandar resumo</button></div>
    <div class="chips rola" role="group" aria-label="Mês">${opMes.map(k => `<button class="chip" type="button" data-mesrel="${k}" aria-pressed="${k === mes}">${MESES[Number(k.slice(5)) - 1]} ${k.slice(2, 4)}</button>`).join("")}</div>
    <section class="cartao destaque-rel"><span class="rotulo">${cap(MESES_L[mm - 1])} de ${y}</span>
      <div class="numeros" style="margin-top:10px">${num(doMes.length, "celebrações")}${num(vagas ? Math.round(cheias / vagas * 100) + "%" : "–", "vagas cheias")}${num(pctPres == null ? "–" : pctPres + "%", "presença", "var(--ok)")}${num(np + "/" + ativos.length, "caixa em dia")}</div>
      <p class="nota" style="margin-top:10px">${feitas.length} celebrações já aconteceram · chamada feita em ${chamadas} · ${reus.length} ${reus.length === 1 ? "reunião" : "reuniões"}${reuPres != null ? ` com média de ${reuPres} presentes` : ""} · ${brl(pago)} de ${brl(arrec)} recebidos.</p></section>
    <section class="cartao"><span class="rotulo">🏅 Quem mais serviu</span>${lista(top, x => pessoa(x.m, `${x.s} ${x.s === 1 ? "missa" : "missas"}`))}</section>
    <section class="cartao"><span class="rotulo">Faltas sem justificar</span>${lista(faltas, x => pessoa(x.m, `${x.f} ${x.f === 1 ? "falta" : "faltas"}`))}</section>
    <section class="cartao"><span class="rotulo">Prontos para subir de nível</span>${lista(prontos, x => pessoa(x.m, `${esc(x.m.tipo)} → ${esc(x.c.alvo)}`))}<button class="btn leve sm" type="button" id="metas" style="margin-top:6px">Ver as regras do caminho</button></section>
    <section class="cartao"><span class="rotulo">Ativos que não serviram no mês · ${naoServiram.length}</span>${lista(naoServiram.slice(0, 12), m => pessoa(m, esc(m.disponibilidade ? m.disponibilidade.split("·")[0].trim() : "sem disponibilidade cadastrada")))}${naoServiram.length > 12 ? `<p class="nota">E mais ${naoServiram.length - 12}.</p>` : ""}</section></div>`;
}
function ligarRelatorio(root) {
  $$("[data-mesrel]", root).forEach(b => b.onclick = () => { S.mesRel = b.dataset.mesrel; render(); });
  $("#mandaRel", root).onclick = () => partilhar(S._resumoMes);
  $("#metas", root).onclick = () => abrirFolha("Regras para subir de nível", `<div class="form">${Object.entries(REGRAS_TXT).map(([n, t]) => `<p><b>${n}:</b> ${t}</p>`).join("")}<p class="nota">Quem decide e promove é sempre a coordenação.</p></div>`);
}

/* ---------- Agenda do grupo ---------- */
const TIPOS_EVENTO = ["Encontro", "Formação", "Ensaio", "Retiro", "Festa", "Outro"];
const eventosProximos = () => S.eventos.filter(ev => ev.data >= hoje()).sort((a, b) => (a.data + (a.hora || "")).localeCompare(b.data + (b.hora || "")));
const cartaoEvento = ev => { const d = parse(ev.data); return `<button type="button" class="evento" data-evento="${ev.id}"><span class="ev-data"><b>${d.getDate()}</b><small>${MESES[d.getMonth()]}</small></span>
  <span class="txt"><b>${esc(ev.titulo)}</b><span class="meta">${esc(DIAS_C[d.getDay()])}${ev.hora ? " · " + esc(H(ev.hora)) : ""}${ev.local ? " · " + esc(ev.local) : ""}</span></span><span class="pilula acolito">${esc(ev.tipo || "Encontro")}</span></button>`; };
function cartaoEventos() {
  const lista = eventosProximos().slice(0, 3);
  if (!lista.length) return "";
  return `<section class="cartao" aria-label="Agenda do grupo"><div class="cab"><span class="rotulo">Agenda do grupo</span><button class="btn leve sm" type="button" data-ir="escala|secaoEscala=agenda">Ver tudo</button></div><div class="lista" style="gap:6px;margin-top:8px">${lista.map(cartaoEvento).join("")}</div></section>`;
}
function vAgenda() {
  const prox = eventosProximos(), antes = S.eventos.filter(ev => ev.data < hoje()).sort((a, b) => b.data.localeCompare(a.data)).slice(0, 10);
  return `<section class="lista" aria-label="Agenda do grupo">
    <div class="cab"><span class="rotulo">Próximos encontros, formações e ensaios</span>${podeEditar() ? `<button class="btn sm primario" type="button" id="novoEv">${IC.mais} Evento</button>` : ""}</div>
    ${prox.length ? prox.map(cartaoEvento).join("") : `<div class="vazio"><b>Nada na agenda</b>${podeEditar() ? "Toque em “Evento” para marcar encontros, retiros e ensaios." : "Quando a coordenação marcar um encontro, ele aparece aqui."}</div>`}
    ${antes.length ? `<span class="rotulo" style="margin-top:10px">Já aconteceram</span>${antes.map(cartaoEvento).join("")}` : ""}</section>`;
}
function ligarAgenda(root) {
  const n = $("#novoEv", root); if (n) n.onclick = () => formEvento();
}
function verEvento(ev) {
  if (!ev) return;
  const fake = { id: ev.id, data: ev.data, hora: ev.hora || "15:00", celebracao: ev.titulo, comunidade: MATRIZ, obs: ev.descricao || "", funcoes: [] };
  abrirFolha(ev.titulo, `<div class="form"><div class="chips"><span class="pilula acolito">${esc(ev.tipo || "Encontro")}</span></div>
    <p class="meta">${esc(cap(dataLonga(ev.data)))}${ev.hora ? " às " + esc(H(ev.hora)) : ""}${ev.local ? " · " + esc(ev.local) : ""}</p>
    ${ev.descricao ? `<p style="white-space:pre-wrap">${esc(ev.descricao)}</p>` : ""}
    <a class="btn primario" href="${linkGoogle(fake).replace(/&location=[^&]*/, "&location=" + encodeURIComponent((ev.local || "Matriz") + ", Sabará - MG"))}" target="_blank" rel="noopener">${IC.agenda} Pôr na agenda do celular</a>
    <a class="btn" target="_blank" rel="noopener" href="${linkWhats(`📅 *${ev.titulo}*\n${cap(dataLonga(ev.data))}${ev.hora ? " às " + H(ev.hora) : ""}${ev.local ? " · " + ev.local : ""}${ev.descricao ? "\n\n" + ev.descricao : ""}\n\nAcólitos e Coroinhas São Tarcísio 🙏`)}">${IC.whats} Mandar no WhatsApp</a>
    ${podeEditar() ? `<div class="dois"><button class="btn" type="button" id="edEv">${IC.editar} Editar</button><button class="btn perigo" type="button" id="delEv">Excluir</button></div>` : ""}</div>`, c => {
    const ed = c.querySelector("#edEv"); if (ed) ed.onclick = () => formEvento(ev);
    const de = c.querySelector("#delEv"); if (de) de.onclick = async () => { const copia = semId(ev); if (await apagar("eventos", ev.id)) { fecharFolha(); toast("Evento excluído.", { rotulo: "Desfazer", fn: () => gravar("eventos", ev.id, copia) }); } };
  });
}
function formEvento(ev) {
  const v = ev || { data: addDays(hoje(), 7), hora: "15:00", local: "Matriz", tipo: "Encontro" };
  abrirFolha(ev ? "Editar evento" : "Novo evento", `<form class="form" id="fev">
    <div class="chips" id="tiposEv">${TIPOS_EVENTO.map(t => `<button type="button" class="chip" data-tev="${t}" aria-pressed="${t === v.tipo}">${t}</button>`).join("")}</div>
    <label class="campo">Título<input type="text" id="ev_tit" value="${esc(v.titulo || "")}" placeholder="Ex.: Retiro dos coroinhas"></label>
    <div class="dois"><label class="campo">Data${campoData("ev_data", v.data)}</label><label class="campo">Horário<input type="time" id="ev_hora" value="${esc(v.hora || "")}"></label></div>
    <label class="campo">Local<input type="text" id="ev_local" value="${esc(v.local || "")}"></label>
    <label class="campo">Detalhes<textarea id="ev_desc" placeholder="O que levar, quem deve ir…">${esc(v.descricao || "")}</textarea></label>
    <button class="btn primario" type="submit">Salvar evento</button></form>`, c => {
    let tipo = v.tipo;
    $$("[data-tev]", c).forEach(b => b.onclick = () => { tipo = b.dataset.tev; $$("[data-tev]", c).forEach(x => x.setAttribute("aria-pressed", x === b)); });
    c.querySelector("#fev").onsubmit = async e => {
      e.preventDefault();
      const titulo = c.querySelector("#ev_tit").value.trim(), data = iso(c.querySelector("#ev_data").value);
      if (!titulo) { toast("Dê um título ao evento."); return; } if (!data) { toast("Data inválida. Use dia/mês/ano."); return; }
      const doc = { titulo, data, tipo, hora: c.querySelector("#ev_hora").value, local: c.querySelector("#ev_local").value.trim(), descricao: c.querySelector("#ev_desc").value.trim() };
      if (await gravar("eventos", ev ? ev.id : S.loja.novoId(), doc)) { fecharFolha(); vibrar(12); toast(ev ? "Evento atualizado." : "Evento na agenda."); }
    };
  });
}

/* ---------- Checklist da sacristia ---------- */
const CHECKLIST = {
  "Credência": ["Cálice, patena e pala", "Purificatório e corporal", "Âmbula com hóstias suficientes", "Galhetas com vinho e água", "Lavabo com água e manustérgio", "Credência limpa e organizada"],
  "Cerimoniário": ["Missal marcado nas orações do dia", "Lecionário aberto na leitura certa", "Combinar com o padre o que muda na missa", "Conferir se todos os servidores chegaram", "Túnicas limpas e bem vestidas"],
  "Turíbulo": ["Carvão aceso a tempo", "Turíbulo limpo, sem cinza velha", "Isqueiro ou fósforo", "Lugar seguro para apoiar o turíbulo"],
  "Naveta": ["Naveta com incenso suficiente", "Colherzinha dentro da naveta", "Combinar com o turíbulo a hora de entrar"],
  "Sineteiro": ["Sineta no lugar, perto do altar", "Lembrar: toca pouco antes da consagração e nas elevações"],
  "Acólito": ["Velas do altar acesas", "Ajudar a credência na preparação das oferendas", "Conferir o ambão e o microfone"]
};
const listaChecklist = funcao => CHECKLIST[/^Cerimoni/.test(funcao) ? "Cerimoniário" : funcao] || CHECKLIST["Credência"];
function abrirChecklist(e, idx) {
  const f = e.funcoes[idx], itens = listaChecklist(f.funcao), chave = "check_" + e.id + "_" + idx;
  let feito = []; try { feito = JSON.parse(ls(chave) || "[]"); } catch (er) {}
  const desenha = c => {
    c.innerHTML = `<div class="form"><p class="meta">${esc(f.funcao)} · ${esc(cap(dataLonga(e.data)))} às ${esc(H(e.hora))}. Chegue 30 minutos antes e confira:</p>
      <div class="checklist">${itens.map((x, i) => `<button type="button" class="item-check ${feito.includes(i) ? "ok" : ""}" data-ck="${i}"><span class="caixa-ck">${feito.includes(i) ? IC.check : ""}</span>${esc(x)}</button>`).join("")}</div>
      <div class="quiz-barra"><i style="width:${Math.round(feito.length / itens.length * 100)}%"></i></div>
      <p class="nota">${feito.length === itens.length ? "Tudo pronto. Bom serviço! 🙏" : `${feito.length} de ${itens.length} conferidos.`}</p></div>`;
    $$("[data-ck]", c).forEach(b => b.onclick = () => {
      const i = Number(b.dataset.ck); feito = feito.includes(i) ? feito.filter(x => x !== i) : [...feito, i];
      lsSet(chave, JSON.stringify(feito)); vibrar(6); desenha(c);
      if (feito.length === itens.length) confete();
    });
  };
  abrirFolha("Checklist da sacristia", "", desenha);
}
function vChecklistAprender() {
  return Object.entries(CHECKLIST).map(([fn, itens]) => `<section class="cartao"><span class="rotulo">${esc(fn)}</span>${itens.map(x => `<div class="parte" style="grid-template-columns:22px 1fr"><span style="color:var(--talha)">✓</span><span>${esc(x)}</span></div>`).join("")}</section>`).join("");
}


/* ---------- Formação: temas prontos para reuniões e documentos da coordenação ---------- */
// Baseado no "Plano de formação para novos coroinhas" e no modelo de encontro em 5 passos do guia do coordenador
const TEMAS_FORMACAO = [
  ["O que é ser coroinha", "Entender a missão de servir no altar como gesto de fé, respeito e amor a Deus.", ["Acolhida", "Oração inicial", "O altar é lugar sagrado; a Missa se vive com respeito", "O coroinha serve a Deus e ajuda a comunidade", "Atividade: cada um responde “Por que eu quero ser coroinha?”", "Revisão final: servir é uma atitude importante"]],
  ["Postura, silêncio e reverência", "Aprender a se comportar na igreja, na sacristia e durante a celebração.", ["Acolhida", "Oração inicial", "Chegar no horário, falar baixo, caminhar com calma", "Sentar, levantar e ajoelhar com atenção; mãos bem posicionadas", "Atividade: treino de entrada em silêncio, caminhada até o altar e retorno", "Revisão final: o silêncio também é uma forma de oração"]],
  ["Objetos litúrgicos essenciais", "Reconhecer os principais objetos usados na Santa Missa e cuidar deles.", ["Acolhida", "Oração inicial", "Cálice, patena, galhetas, corporal, sanguíneo, missal, velas, cruz processional, ambão e lavabo", "Mostrar um objeto por vez: nome, função e cuidado", "Atividade: identificar os objetos nos cartões ilustrados", "Revisão final: quem conhece os objetos serve com mais segurança"]],
  ["Partes da Santa Missa", "Compreender a sequência da celebração e saber em que momento está servindo.", ["Acolhida", "Oração inicial", "Ritos iniciais, Liturgia da Palavra, Liturgia Eucarística, Comunhão e Ritos finais", "O que o coroinha faz em cada parte", "Atividade: organizar os cartões na ordem correta da Missa", "Revisão final: entender a Missa ajuda a servir melhor"]],
  ["Funções do coroinha na prática", "Conhecer as funções e treinar cada uma com calma.", ["Acolhida", "Oração inicial", "Procissão de entrada, cruz, velas, missal, lavabo e ofertório", "Observar os sinais do padre e retornar à sacristia com ordem", "Atividade: distribuir funções e simular os momentos principais", "Revisão final: servir bem é fazer cada função com atenção e amor"]],
  ["Ensaio geral e revisão", "Revisar o que foi aprendido e simular a Missa antes de servir.", ["Acolhida", "Oração inicial", "Revisar entrada e saída, postura, silêncio, lugares no presbitério e funções", "Simular a Missa por partes: entrada, Liturgia da Palavra, ofertório, lavabo e comunhão", "Correção com caridade: corrigir com calma e mostrar como melhorar", "Revisão final e orientações para a próxima Missa"]],
  ["Missa solene: turíbulo, naveta e sineta", "Preparar a equipe das missas solenes: cerimoniários, turíbulo, naveta, sineteiro e acólito.", ["Acolhida", "Oração inicial", "Quando se usa incenso e o que ele significa", "Cuidados com o carvão e o turíbulo; o que a naveta oferece ao padre", "A sineta: pouco antes da consagração e nas elevações", "Atividade: ensaio da entrada solene e da incensação", "Revisão final"]]
];
const DOCS_FORMACAO = [
  ["Plano de formação para novos coroinhas", "plano_de_formacao_para_novos_coroinhas.pdf"],
  ["Guia rápido do coordenador", "Guia_Rapido_do_Coordenador_de_Coroinhas_A4.pdf"],
  ["Checklist completo do coroinha", "checklist-completo-do-coroinha.pdf"],
  ["Guia de orações do coroinha", "Guia_de_Oracoes_do_Coroinha.pdf"],
  ["+100 cartões ilustrados", "cartoes-ilustrados.pdf"],
  ["Missal Romano (Brasil) 2023", "missal-romano-2023.pdf"]
];
function cartaoFormacao() {
  return `<section class="cartao"><span class="rotulo">Temas para as próximas reuniões</span>
    <p class="nota" style="margin-top:4px">Do plano de formação, no modelo de 5 passos: acolhida, oração, tema, prática e revisão. Toque para montar a reunião com a pauta pronta.</p>
    <div class="pend-lista">${TEMAS_FORMACAO.map(([t, o], i) => `<button type="button" class="pend-item" data-tema="${i}"><span class="ic ouro">${IC.livro}</span><span class="txt"><b>${i + 1}. ${esc(t)}</b><span class="meta">${esc(o)}</span></span></button>`).join("")}</div></section>
  <section class="cartao"><span class="rotulo">Documentos da coordenação</span>
    <p class="nota" style="margin-top:4px">Ficam no repositório privado do GitHub. Para abrir, entre com a conta Schneidr17.</p>
    <div class="pend-lista">${DOCS_FORMACAO.map(([t, f]) => `<a class="pend-item" style="text-decoration:none" target="_blank" rel="noopener" href="https://github.com/Schneidr17/servir-altar-dados/blob/main/formacao/${encodeURIComponent(f)}"><span class="ic azul">${IC.baixar}</span><span class="txt"><b>${esc(t)}</b><span class="meta">PDF</span></span></a>`).join("")}</div></section>`;
}
