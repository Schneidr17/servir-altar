"use strict";
/* Servir ao Altar — Acólitos e Coroinhas São Tarcísio · Paróquia Nossa Senhora da Conceição, Sabará-MG */

/* ---------- Palavra do dia (uma por dia, em rodízio) ---------- */
const VERSOS = [
["O Senhor é o meu pastor, nada me faltará.","Salmo 23,1"],
["Tudo posso naquele que me fortalece.","Filipenses 4,13"],
["Servi ao Senhor com alegria; vinde à sua presença com cânticos.","Salmo 100,2"],
["Se alguém quer me servir, siga-me; e onde eu estiver, ali estará também o meu servo.","João 12,26"],
["Eu sou o pão vivo que desceu do céu. Quem comer deste pão viverá eternamente.","João 6,51"],
["Fazei isto em memória de mim.","Lucas 22,19"],
["Ninguém despreze a tua juventude; mas sê exemplo para os fiéis na palavra, no procedimento, no amor, na fé e na pureza.","1 Timóteo 4,12"],
["Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho.","Salmo 119,105"],
["Vós sois a luz do mundo.","Mateus 5,14"],
["Deixai vir a mim as crianças e não as impeçais, porque delas é o Reino de Deus.","Marcos 10,14"],
["O Filho do Homem não veio para ser servido, mas para servir.","Marcos 10,45"],
["Alegrei-me quando me disseram: vamos à casa do Senhor.","Salmo 122,1"],
["Buscai primeiro o Reino de Deus e a sua justiça, e todas essas coisas vos serão acrescentadas.","Mateus 6,33"],
["Confia no Senhor de todo o teu coração e não te apoies no teu próprio entendimento.","Provérbios 3,5"],
["Eis aqui a serva do Senhor; faça-se em mim segundo a tua palavra.","Lucas 1,38"],
["Fazei tudo o que ele vos disser.","João 2,5"],
["O amor é paciente, o amor é bondoso.","1 Coríntios 13,4"],
["Eu sou o caminho, a verdade e a vida.","João 14,6"],
["Permanecei em mim, e eu permanecerei em vós.","João 15,4"],
["Amai-vos uns aos outros, assim como eu vos amei.","João 15,12"],
["Onde dois ou três estiverem reunidos em meu nome, eu estou no meio deles.","Mateus 18,20"],
["Eis que estou convosco todos os dias, até o fim do mundo.","Mateus 28,20"],
["Lembra-te do teu Criador nos dias da tua juventude.","Eclesiastes 12,1"],
["Suba a minha oração diante de ti como incenso.","Salmo 141,2"],
["Santo, santo, santo é o Senhor dos exércitos; toda a terra está cheia da sua glória.","Isaías 6,3"],
["Eis-me aqui, envia-me.","Isaías 6,8"],
["Não temas, porque eu estou contigo.","Isaías 41,10"],
["Provai e vede como o Senhor é bom.","Salmo 34,9"],
["Tudo o que fizerdes, fazei-o de coração, como para o Senhor.","Colossenses 3,23"],
["Cada um sirva aos outros conforme o dom que recebeu.","1 Pedro 4,10"],
["Alegrai-vos sempre no Senhor; repito, alegrai-vos.","Filipenses 4,4"],
["Em tudo dai graças.","1 Tessalonicenses 5,18"],
["Felizes os puros de coração, porque verão a Deus.","Mateus 5,8"],
["Vinde a mim, todos vós que estais cansados e sobrecarregados, e eu vos aliviarei.","Mateus 11,28"],
["Eu sou a luz do mundo; quem me segue não andará nas trevas.","João 8,12"],
["Senhor, eu não sou digno de que entreis em minha morada, mas dizei uma palavra e serei salvo.","Mateus 8,8"],
["A minha alma engrandece o Senhor, e o meu espírito se alegra em Deus, meu Salvador.","Lucas 1,46-47"],
["Quem é fiel no pouco também é fiel no muito.","Lucas 16,10"],
["Deus ama a quem dá com alegria.","2 Coríntios 9,7"],
["Sede praticantes da Palavra, e não apenas ouvintes.","Tiago 1,22"],
["Eu sou a videira, vós os ramos.","João 15,5"],
["Em verdade vos digo: o que fizestes a um destes meus irmãos mais pequeninos, a mim o fizestes.","Mateus 25,40"],
["Bem-aventurados os que ouvem a palavra de Deus e a observam.","Lucas 11,28"],
["Aquietai-vos e sabei que eu sou Deus.","Salmo 46,11"],
["Cantai ao Senhor um cântico novo.","Salmo 96,1"],
["Ensina-nos a contar os nossos dias, para que alcancemos um coração sábio.","Salmo 90,12"],
["O Senhor é a minha luz e a minha salvação; de quem terei medo?","Salmo 27,1"],
["Pedi e vos será dado; buscai e achareis; batei e vos será aberto.","Mateus 7,7"],
["Fala, Senhor, que o teu servo escuta.","1 Samuel 3,10"],
["Que a paz de Cristo reine em vossos corações.","Colossenses 3,15"],
["Ide e fazei discípulos de todas as nações.","Mateus 28,19"],
["Felizes os que promovem a paz, porque serão chamados filhos de Deus.","Mateus 5,9"],
["Honra teu pai e tua mãe.","Êxodo 20,12"],
["Jesus crescia em sabedoria, em estatura e em graça diante de Deus e dos homens.","Lucas 2,52"],
["Este é o dia que o Senhor fez: exultemos e alegremo-nos nele.","Salmo 118,24"],
["Com amor eterno eu te amei.","Jeremias 31,3"],
["Meu Senhor e meu Deus!","João 20,28"],
["Não se perturbe o vosso coração. Credes em Deus, crede também em mim.","João 14,1"],
["Eu vim para que tenham vida, e a tenham em abundância.","João 10,10"],
["Quem permanece no amor permanece em Deus, e Deus nele.","1 João 4,16"]
];

/* ---------- Constantes ---------- */
const VERSAO = "11 de dezembro de 2026 (2)";
const FUNCOES = ["Cerimoniário", "Credência"];
// Missas mais solenes: dois cerimoniários, turíbulo, naveta, credência, sineteiro e acólito
const FUNCOES_SOLENE = ["Cerimoniário 1", "Cerimoniário 2", "Turíbulo", "Naveta", "Credência", "Sineteiro", "Acólito"];
const TODAS_FUNCOES = [...new Set([...FUNCOES, ...FUNCOES_SOLENE])];
const ehSolene = e => (e.funcoes || []).some(f => f.funcao === "Turíbulo" || f.funcao === "Cerimoniário 2");
const TIPOS = ["Coroinha", "Acólito", "Cerimoniário"];
const PARENTESCOS = ["Mãe","Pai","Avó","Avô","Tia","Tio","Irmã","Irmão","Madrinha","Padrinho","Padrasto","Madrasta","Outro"];
const HORAS = ["07:00", "11:00", "15:00", "18:00", "19:00"];
const OBS_PADRAO = "Chegar 30 minutos adiantado.";
const INICIO_PADRAO = "2026-12-14"; // a escala começa depois da novena de N. Sra. da Conceição
const MESES = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const MESES_L = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const DIAS = ["domingo","segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado"];
const DIAS_C = ["dom","seg","ter","qua","qui","sex","sáb"];
const RAIZ_DIA = ["domingo","segunda","terca","quarta","quinta","sexta","sabado"];
const MATRIZ = "Matriz";
const COMUNIDADES = ["Nossa Senhora Aparecida","Nossa Senhora do Ó","São José Operário","Santo Antônio do Pompéu","Rosa Mística","Mãe Rainha","Santa Cruz"];
/* Horários fixos da Matriz: [hora, celebração, semanas do mês (opcional)] */
const HORARIOS = {
  1: [["19:00","Confissão comunitária e Bênção do Santíssimo"]],
  2: [["15:00","Santa Missa"],["19:00","Santa Missa"]],
  3: [["19:00","Santa Missa"]],
  4: [["15:00","Santa Missa"]],
  5: [["18:00","Adoração e Bênção do Santíssimo",[1]],["19:00","Santa Missa"]],
  6: [["18:00","Santa Missa"]],
  0: [["07:00","Santa Missa"],["11:00","Santa Missa"],["19:00","Santa Missa"]]
};
const SEMANA = [1, 2, 3, 4, 5, 6, 0];

/* ---------- Datas e textos ---------- */
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const hoje = () => ymd(new Date());
const agoraHM = () => new Date().toTimeString().slice(0, 5);
const br = s => { if (!s) return ""; const [y, m, d] = s.split("-"); return `${d}/${m}/${y}`; };
function iso(t) { const m = String(t || "").match(/^(\d{2})\/(\d{2})\/(\d{4})$/); if (!m) return null; const s = `${m[3]}-${m[2]}-${m[1]}`, d = parse(s); return d.getDate() === +m[1] && d.getMonth() + 1 === +m[2] ? s : null; }
const campoData = (id, val) => `<input type="text" class="databr" inputmode="numeric" placeholder="dd/mm/aaaa" maxlength="10" autocomplete="off" id="${id}" value="${br(val)}">`;
document.addEventListener("input", e => {
  if (!e.target.classList || !e.target.classList.contains("databr")) return;
  const d = e.target.value.replace(/\D/g, "").slice(0, 8);
  e.target.value = d.length > 4 ? d.slice(0, 2) + "/" + d.slice(2, 4) + "/" + d.slice(4) : d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
});
function idade(nasc) { if (!nasc) return null; const n = parse(nasc), h = new Date(); let a = h.getFullYear() - n.getFullYear(); if (h.getMonth() < n.getMonth() || (h.getMonth() === n.getMonth() && h.getDate() < n.getDate())) a--; return a; }
const brl = v => (Number(v) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : "";
const dataLonga = s => { const d = parse(s); return DIAS[d.getDay()] + ", " + d.getDate() + " de " + MESES_L[d.getMonth()]; };
const dataCurta = s => { const d = parse(s); return DIAS_C[d.getDay()] + ", " + String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0"); };
const rotuloDia = s => s === hoje() ? "Hoje" : s === addDays(hoje(), 1) ? "Amanhã" : cap(dataLonga(s));
const iniciais = n => (n || "?").trim().split(/\s+/).filter(Boolean).filter((p, i, a) => i === 0 || i === a.length - 1).slice(0, 2).map(p => p[0]).join("").toUpperCase();
const primeiroNome = n => String(n || "").trim().split(/\s+/)[0] || "";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const fone = t => { const d = String(t || "").replace(/\D/g, ""); if (!d) return ""; return d.length <= 11 ? "55" + d : d; };
const foneBonito = t => { const d = String(t || "").replace(/\D/g, ""); if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`; if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`; return t || ""; };
const H = h => !h ? "" : h.endsWith(":00") ? String(Number(h.slice(0, 2))) + "h" : String(Number(h.slice(0, 2))) + "h" + h.slice(3);
const classeTipo = t => t === "Acólito" ? "acolito" : t === "Cerimoniário" ? "cer" : "coroinha";
function horariosDoDia(s) {
  const d = parse(s), sem = Math.ceil(d.getDate() / 7);
  return (HORARIOS[d.getDay()] || []).filter(h => !h[2] || h[2].includes(sem)).map(([hora, cel]) => ({ hora,
    celebracao: d.getDay() === 5 && hora === "19:00" && (sem === 3 || sem === 5) ? "Santa Missa com as Famílias" : cel }));
}
const funcoesPadrao = () => FUNCOES.map(f => ({ funcao: f }));
function versoDoDia(off = 0) { const d = new Date(); d.setDate(d.getDate() + off); const ini = new Date(d.getFullYear(), 0, 0); const n = Math.floor((d - ini) / 864e5) + d.getFullYear() * 7; return VERSOS[n % VERSOS.length]; }

/* ---------- Estado ---------- */
const S = {
  tab: "inicio", modo: "exemplo", loja: null, coord: false, admin: false, previa: false, pronto: false, animar: true,
  dl: null, assets: null, sync: null,
  escala: [], membros: [], contrib: {}, situacao: [], avisos: [], fotos: [], videos: [], reunioes: [], eventos: [], fichas: [], tela: null, config: { valorMensal: 5 }, grupo: null, trocaPendente: null,
  eu: "", local: "todos", vistaEscala: "lista", filtro: "proximas", mesCal: hoje().slice(0, 7), diaSel: hoje(),
  busca: "", filtroTipo: "Todos", mes: hoje().slice(0, 7), filtroCaixa: "todos", versoOff: 0, pixOpcao: null
};
const ls = k => { try { return localStorage.getItem("sa_" + k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { v == null ? localStorage.removeItem("sa_" + k) : localStorage.setItem("sa_" + k, v); } catch (e) {} };
const chaveEu = () => "eu_" + S.modo;
const exemplo = () => S.modo === "exemplo";
const inicioEscala = () => S.config.inicioEscala || INICIO_PADRAO;
const valorMensal = () => Number(S.config.valorMensal) || 0;

/* ---------- Ícones ---------- */
const svg = (p, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${p}</svg>`;
const IC = {
  inicio: svg('<path d="M12 3v4M12 3l-1.5 1.5M12 3l1.5 1.5"/><path d="M5 21V11a7 7 0 0 1 14 0v10"/><path d="M3 21h18M9 21v-5a3 3 0 0 1 6 0v5"/>'),
  escala: svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17.5h2"/>'),
  membros: svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14c2.3 0 4 1.5 4.6 4.2"/>'),
  caixa: svg('<path d="M4 9h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M2.5 9 5 5h14l2.5 4M9 13h6"/>'),
  contribuir: svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  whats: svg('<path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.3a8.5 8.5 0 1 1 15.6-4.5z"/><path d="M9 8.6c0 3.4 2.9 6.3 6.3 6.3l1.2-1.4-2-.9-.9 1c-1.3-.5-2.5-1.7-3-3l1-.9-.9-2z"/>'),
  agenda: svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>'),
  editar: svg('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
  mais: svg('<path d="M12 5v14M5 12h14"/>'),
  gerar: svg('<path d="M4 4v6h6"/><path d="M20 20v-6h-6"/><path d="M5.5 15a7 7 0 0 0 12.4 2M18.5 9A7 7 0 0 0 6.1 7"/>'),
  copiar: svg('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
  partilhar: svg('<path d="M12 15V3M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/>'),
  sino: svg('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>'),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  relogio: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  busca: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  seta: svg('<path d="m9 6 6 6-6 6"/>'),
  voltar: svg('<path d="m15 6-6 6 6 6"/>'),
  presente: svg('<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13"/><path d="M12 7c-2-3-5.5-3-5.5-1S9 7 12 7zM12 7c2-3 5.5-3 5.5-1S15 7 12 7z"/>'),
  cruz: svg('<path d="M12 3v18M7 8h10"/>'),
  chave: svg('<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16 7l2.5 2.5M14 9l2 2"/>'),
  nuvem: svg('<path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.6 1.5A3.8 3.8 0 0 1 17.5 18z"/>'),
  olho: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  baixar: svg('<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4 18v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1"/>'),
  telefone: svg('<path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),
  pessoa: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.4 4.2-6.5 8-6.5s7 2.1 8 6.5"/>'),
  aviso: svg('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>'),
  moeda: svg('<circle cx="12" cy="12" r="9"/><path d="M15 9.2c-.6-.8-1.7-1.2-3-1.2-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .9 3 2.1-1.3 2-3 2c-1.4 0-2.6-.5-3.2-1.4M12 6.5v11"/>'),
  instalar: svg('<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M12 8v6M9.5 11.5 12 14l2.5-2.5M10.5 18.5h3"/>'),
  sair: svg('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>'),
  play: svg('<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z"/>'),
  camera: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>'),
  livro: svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M12 7v6M9.5 9.5h5"/>'),
  megafone: svg('<path d="M3 10v4h3l6 4V6L6 10z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>'),
  auto: svg('<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/><path d="M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>'),
  vela: svg('<path d="M12 3c1.6 1.8 1.6 3.3 0 4.6-1.6-1.3-1.6-2.8 0-4.6zM9 9h6v12H9z"/>')
};
const RAIOS = `<svg class="raios" viewBox="0 0 100 100" aria-hidden="true"><g stroke="#e2b452" stroke-width="1" opacity=".7">${Array.from({ length: 28 }, (_, i) => { const a = i * Math.PI / 14, r1 = 12, r2 = i % 2 ? 36 : 48; return `<line x1="${(50 + r1 * Math.cos(a)).toFixed(1)}" y1="${(50 + r1 * Math.sin(a)).toFixed(1)}" x2="${(50 + r2 * Math.cos(a)).toFixed(1)}" y2="${(50 + r2 * Math.sin(a)).toFixed(1)}"/>`; }).join("")}</g><circle cx="50" cy="50" r="8" fill="#e2b452" opacity=".6"/></svg>`;

/* ---------- Utilidades de tela ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let toastT;
function toast(msg, acao) {
  let t = $(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.innerHTML = `<span>${esc(msg)}</span>${acao ? `<button type="button">${esc(acao.rotulo)}</button>` : ""}`;
  if (acao) t.querySelector("button").onclick = () => { t.remove(); acao.fn(); };
  clearTimeout(toastT); toastT = setTimeout(() => t.remove(), acao ? 5500 : 2800);
}
const vibrar = (ms = 10) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
function confete() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"); c.id = "confete"; document.body.appendChild(c);
  const dpr = Math.min(2, devicePixelRatio || 1), W = c.width = innerWidth * dpr, Hh = c.height = innerHeight * dpr;
  c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px";
  const ctx = c.getContext("2d"), cores = ["#e9c46a", "#1d3f8c", "#ffffff", "#b8862a", "#9bbaf2", "#f3dc9f"];
  const ps = Array.from({ length: 130 }, () => ({ x: W / 2 + (Math.random() - .5) * W * .35, y: Hh * .4, vx: (Math.random() - .5) * 15 * dpr, vy: (-Math.random() * 15 - 6) * dpr,
    r: (4 + Math.random() * 6) * dpr, c: cores[Math.random() * cores.length | 0], a: Math.random() * 6, va: (Math.random() - .5) * .35 }));
  let t = 0;
  (function quadro() {
    t++; ctx.clearRect(0, 0, W, Hh);
    for (const p of ps) { p.vy += .42 * dpr; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 3, p.r, p.r * .66); ctx.restore(); }
    if (t < 150) requestAnimationFrame(quadro); else c.remove();
  })();
}
async function copiar(txt, aviso = "Copiado. É só colar no WhatsApp.") {
  try { await navigator.clipboard.writeText(txt); toast(aviso); }
  catch (e) { abrirFolha("Copie o texto", `<textarea id="cpy" style="min-height:220px">${esc(txt)}</textarea><p class="nota" style="margin-top:8px">Selecione o texto e copie.</p>`); setTimeout(() => { const c = $("#cpy"); c && c.select(); }, 50); }
}
async function partilhar(txt) {
  if (navigator.share && S.modo !== "claude") { try { await navigator.share({ text: txt }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
  copiar(txt);
}
const linkWhats = (txt, tel) => `https://wa.me/${exemplo() ? "" : (tel || "")}?text=${encodeURIComponent(txt)}`;
async function baixar(nome, conteudo, tipo) {
  if (S.modo === "claude") { if (!S.dl) { toast("O download não está disponível aqui."); return; } try { await S.dl.save({ filename: nome, data: conteudo }); } catch (e) { toast("Download cancelado."); } return; }
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = document.createElement("a"); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function abrirFolha(titulo, html, aoMontar) {
  const C = $("#camada");
  C.innerHTML = `<div class="fundo-folha" id="ff"><div class="folha" role="dialog" aria-modal="true" aria-label="${esc(titulo)}">
    <div class="alca" id="alca" aria-hidden="true"><i></i></div>
    <div class="folha-cab"><h2>${esc(titulo)}</h2><button class="btn leve sm" type="button" id="fechaF">Fechar</button></div>
    <div id="corpoF">${html}</div></div></div>`;
  const ff = $("#ff"), folha = ff.firstElementChild, alca = $("#alca");
  $("#fechaF").onclick = fecharFolha;
  ff.addEventListener("click", e => { if (e.target === ff) fecharFolha(); });
  let y0 = null, dy = 0;
  alca.onpointerdown = e => { y0 = e.clientY; dy = 0; alca.setPointerCapture(e.pointerId); folha.style.transition = "none"; };
  alca.onpointermove = e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); folha.style.transform = `translateY(${dy}px)`; };
  alca.onpointerup = alca.onpointercancel = () => { if (y0 == null) return; folha.style.transition = "transform .2s"; if (dy > 110) fecharFolha(); else folha.style.transform = ""; y0 = null; };
  document.body.style.overflow = "hidden";
  if (aoMontar) aoMontar($("#corpoF"));
}
function fecharFolha() { $("#camada").innerHTML = ""; document.body.style.overflow = ""; }
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#ff")) fecharFolha(); });
function confirmarEm(box, texto, rotulo, fn) {
  box.innerHTML = `<div class="confirma">${esc(texto)} <button class="btn sm perigo" type="button" data-sim>${esc(rotulo)}</button><button class="btn sm" type="button" data-nao>Cancelar</button></div>`;
  box.querySelector("[data-nao]").onclick = () => { box.innerHTML = ""; };
  box.querySelector("[data-sim]").onclick = fn;
}
const imgEmblema = () => S.modo === "claude" && S.config.logoId ? "/_blob/" + S.config.logoId : "img/emblema.jpg";
const imgFundo = () => S.modo === "claude" && S.config.fundoId ? "/_blob/" + S.config.fundoId : "img/sao-tarcisio.jpg";

/* ---------- Gravação ---------- */
const podeEditar = () => S.admin && S.loja && S.modo !== "grupo";
async function gravar(col, id, doc) { try { await S.loja.set(col, id, doc); return true; } catch (e) { toast("Não foi possível salvar. Verifique a conexão e tente de novo."); return false; } }
async function apagar(col, id) { try { await S.loja.del(col, id); return true; } catch (e) { toast("Não foi possível excluir. Tente de novo."); return false; } }
async function lote(ops) { try { await S.loja.lote(ops); return true; } catch (e) { toast("Parou no meio por falha de conexão. Tente de novo."); return false; } }
const semId = d => { const { id, ...r } = d; return r; };

/* ---------- Escala: consultas ---------- */
const escalaOrdenada = () => [...S.escala].sort((a, b) => (a.data + (a.hora || "")).localeCompare(b.data + (b.hora || "")));
const souEu = f => !!S.eu && !!f.nome && norm(f.nome) === norm(S.eu);
const membroPorId = id => S.membros.find(m => m.id === id);
const incompleta = e => (e.funcoes || []).some(f => !f.nome);
const terminou = e => e.data < hoje() || (e.data === hoje() && e.hora && addMin(e.hora, 75) < agoraHM());
function addMin(h, n) { const [a, b] = h.split(":").map(Number), t = a * 60 + b + n; return String(Math.floor(t / 60) % 24).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"); }
const proximas = () => escalaOrdenada().filter(e => !terminou(e));
function nomesConhecidos() {
  const s = new Set();
  S.situacao.forEach(x => x.ativo !== false && x.nome && s.add(x.nome));
  S.escala.forEach(e => (e.funcoes || []).forEach(f => f.nome && s.add(f.nome)));
  if (S.admin) S.membros.forEach(m => m.ativo !== false && m.nome && s.add(m.nome));
  return [...s].sort((a, b) => a.localeCompare(b, "pt"));
}
const servicosNoMes = (id, mes) => S.escala.filter(e => e.data.slice(0, 7) === mes && (e.funcoes || []).some(f => f.membroId === id)).length;
const liturgiaDe = e => Liturgia.missa(e.data, e.hora);
const ondeTexto = e => e.comunidade && norm(e.comunidade) !== norm(MATRIZ) ? "Comunidade " + e.comunidade : "Matriz";

function msgEscala(e) {
  const linhas = (e.funcoes || []).filter(f => f.nome).map(f => `• ${f.funcao}: ${f.nome}`).join("\n");
  const L = liturgiaDe(e);
  return `✝️ *Escala – ${cap(dataLonga(e.data))}*\n${e.hora ? "🕖 " + H(e.hora) + " · " : ""}${e.celebracao || "Santa Missa"} · ${ondeTexto(e)}\n🎨 Cor litúrgica: ${L.corNome}${L.celebracao ? " (" + L.celebracao + ")" : ""}\n\n${linhas || "(sem nomes ainda)"}\n\n${e.obs ? "⚠️ " + e.obs + "\n" : ""}Deus abençoe o seu serviço! 🙏`;
}
const msgPessoal = (e, f) => `Olá, ${primeiroNome(f.nome)}! Lembrete: você está na escala de ${dataLonga(e.data)}${e.hora ? " às " + H(e.hora) : ""} (${e.celebracao || "Santa Missa"}, ${ondeTexto(e)}), na função de ${f.funcao}. ${e.obs || OBS_PADRAO} Deus abençoe! 🙏`;
function msgSemana() {
  const h = hoje(), fim = addDays(h, 7), lista = proximas().filter(e => e.data <= fim);
  if (!lista.length) return "";
  let txt = `✝️ *Escala da semana · Acólitos e Coroinhas São Tarcísio*\n`, dia = "";
  for (const e of lista) {
    if (e.data !== dia) { dia = e.data; const L = liturgiaDe(e); txt += `\n*${cap(dataLonga(e.data))}* · ${L.corNome}\n`; }
    txt += `🕖 ${H(e.hora)} ${e.celebracao || "Santa Missa"}${norm(e.comunidade) !== norm(MATRIZ) && e.comunidade ? " · " + e.comunidade : ""}\n`;
    (e.funcoes || []).forEach(f => { txt += `   • ${f.funcao}: ${f.nome || "a definir"}\n`; });
  }
  return txt + `\n${OBS_PADRAO} Deus abençoe! 🙏`;
}

/* ---------- Agenda do celular ---------- */
function horarioEvento(e) {
  const [hh, mm] = (e.hora || "19:00").split(":").map(Number), ini = parse(e.data); ini.setHours(hh, mm, 0);
  const fim = new Date(ini.getTime() + 90 * 60000), f = d => ymd(d).replace(/-/g, "") + "T" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0") + "00";
  return [f(ini), f(fim)];
}
function textoEvento(e) {
  const f = (e.funcoes || []).find(souEu);
  const titulo = `${f ? f.funcao + " · " : ""}${e.celebracao || "Santa Missa"}`;
  const local = norm(e.comunidade || MATRIZ) === norm(MATRIZ) ? "Matriz de Nossa Senhora da Conceição, Sabará - MG" : "Comunidade " + e.comunidade + ", Sabará - MG";
  const L = liturgiaDe(e);
  const det = `${f ? `Você serve como ${f.funcao}.\n` : ""}Cor litúrgica: ${L.corNome}.\n${e.obs || OBS_PADRAO}\nAcólitos e Coroinhas São Tarcísio`;
  return { titulo, local, det };
}
function linkGoogle(e) {
  const [a, b] = horarioEvento(e), { titulo, local, det } = textoEvento(e);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(titulo)}&dates=${a}/${b}&ctz=America/Sao_Paulo&details=${encodeURIComponent(det)}&location=${encodeURIComponent(local)}`;
}
function arquivoIcs(e) {
  const [a, b] = horarioEvento(e), { titulo, local, det } = textoEvento(e);
  const x = s => String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
  const agora = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sao Tarcisio//Servir ao Altar//PT", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    `UID:${e.id}-${e.data}@servir-altar`, `DTSTAMP:${agora}`, `DTSTART:${a}`, `DTEND:${b}`, `SUMMARY:${x(titulo)}`, `LOCATION:${x(local)}`, `DESCRIPTION:${x(det)}`,
    "BEGIN:VALARM", "TRIGGER:-PT90M", "ACTION:DISPLAY", `DESCRIPTION:${x(titulo)}`, "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
}
function porNaAgenda(e) {
  abrirFolha("Pôr na agenda", `<div class="form">
    <p class="meta">${esc(cap(dataLonga(e.data)))} às ${esc(H(e.hora))} · ${esc(e.celebracao || "Santa Missa")}. O celular avisa 1h30 antes.</p>
    <a class="btn primario bloco" href="${linkGoogle(e)}" target="_blank" rel="noopener">${IC.agenda} Google Agenda (Android)</a>
    <button class="btn bloco" type="button" id="icsBtn">${IC.baixar} Agenda do iPhone ou outra (.ics)</button></div>`, c => {
    c.querySelector("#icsBtn").onclick = () => baixar(`missa-${e.data}.ics`, arquivoIcs(e), "text/calendar");
  });
}

/* ---------- Abas ---------- */
function abasDisponiveis() {
  return S.admin
    ? [["inicio", "Início", IC.inicio], ["escala", "Escala", IC.escala], ["membros", "Membros", IC.membros], ["caixa", "Caixa", IC.caixa], ["aprender", "Aprender", IC.livro]]
    : [["inicio", "Início", IC.inicio], ["escala", "Escala", IC.escala], ["contribuir", "Caixa", IC.caixa], ["aprender", "Aprender", IC.livro]];
}
function irPara(tab, extra) { S.tab = tab; Object.assign(S, extra || {}); S.animar = true; try { history.replaceState(null, "", "#" + tab); } catch (e) {} render(); window.scrollTo({ top: 0 }); }
function renderAbas() {
  const semana = addDays(hoje(), 7), falta = S.admin ? proximas().filter(e => e.data <= semana && incompleta(e)).length : 0;
  $("#abas").innerHTML = abasDisponiveis().map(([k, l, ic]) => `<button type="button" data-tab="${k}" ${S.tab === k ? 'aria-current="page"' : ""}>${ic}<span>${l}</span>${k === "escala" && falta ? `<span class="bolha" aria-label="${falta} missas a completar">${falta}</span>` : ""}</button>`).join("");
  $$("#abas button").forEach(b => b.onclick = () => { vibrar(6); irPara(b.dataset.tab); });
}

/* ---------- Render ---------- */
const VISTAS = {}, LIGAR = {};
let renderT;
function agendarRender() { clearTimeout(renderT); renderT = setTimeout(render, 40); }
function render() {
  if (S.tela && typeof TELAS !== "undefined" && TELAS[S.tela]) {
    $("nav.abas").hidden = true;
    $("#app").innerHTML = TELAS[S.tela]();
    LIGAR_TELA[S.tela] && LIGAR_TELA[S.tela]($("#app"));
    return;
  }
  $("nav.abas").hidden = false;
  const tabsOk = [...abasDisponiveis().map(t => t[0]), "ajustes", "pastoral", "perfil", "privacidade"];
  if (!tabsOk.includes(S.tab)) S.tab = "inicio";
  renderAbas();
  const app = $("#app"), y = window.scrollY;
  const previa = S.previa ? `<div class="faixa ouro previa" role="status">${IC.olho}<div><b>Você está vendo o app como um servidor.</b> É assim que acólitos, coroinhas e responsáveis enxergam.<div class="acoes"><button class="btn sm" type="button" id="voltaCoord">Voltar para a coordenação</button></div></div></div>` : "";
  app.innerHTML = previa + VISTAS[S.tab]();
  const v = app.querySelector(".vista");
  if (v && S.animar) { v.classList.add("entra"); [...v.children].forEach((c, i) => c.style.setProperty("--i", i)); }
  if (!S.animar) window.scrollTo({ top: y });
  S.animar = false;
  const vc = $("#voltaCoord"); if (vc) vc.onclick = () => mudarPrevia(false);
  LIGAR[S.tab] && LIGAR[S.tab](app);
  ligarComum(app);
  atualizarTopo();
}
function mudarPrevia(v) {
  fecharFolha(); S.previa = v; S.admin = S.coord && !v;
  S.eu = ls(chaveEu()) || (v && exemplo() ? "Lucas Andrade" : "");
  conectarListas(); irPara(v ? "inicio" : S.tab === "contribuir" ? "inicio" : S.tab);
}
function atualizarTopo() {
  const md = $("#medalha img"), src = imgEmblema(); if (md && md.getAttribute("src") !== src) md.setAttribute("src", src);
  const dot = $("#syncDot"), st = S.sync;
  if (!dot) return;
  dot.hidden = !st; if (!st) return;
  dot.className = "sync-dot" + (st.erro ? " erro" : st.ocupado ? " ocupado" : "");
  dot.title = st.erro ? st.erro : st.ocupado ? "Sincronizando…" : "Sincronizado";
}
function ligarComum(root) {
  $$("[data-agenda]", root).forEach(b => b.onclick = () => porNaAgenda(S.escala.find(x => x.id === b.dataset.agenda)));
  $$("[data-copia]", root).forEach(b => b.onclick = () => copiar(msgEscala(S.escala.find(x => x.id === b.dataset.copia))));
  $$("[data-editar]", root).forEach(b => b.onclick = () => formEscala(S.escala.find(x => x.id === b.dataset.editar)));
  $$("[data-vaga]", root).forEach(b => b.onclick = () => { const [id, i] = b.dataset.vaga.split(":"); escolherServidor(S.escala.find(x => x.id === id), Number(i)); });
  $$("[data-ir]", root).forEach(b => b.onclick = () => { const [tab, ...resto] = b.dataset.ir.split("|"); const extra = {}; resto.forEach(p => { const [k, v] = p.split("="); extra[k] = v; }); irPara(tab, extra); });
  $$("[data-membro]", root).forEach(b => b.onclick = () => detalheMembro(membroPorId(b.dataset.membro)));
  $$("[data-evento]", root).forEach(b => b.onclick = () => verEvento(S.eventos.find(x => x.id === b.dataset.evento)));
  $$("[data-ck-missa]", root).forEach(b => b.onclick = () => { const [id, i] = b.dataset.ckMissa.split(":"); abrirChecklist(S.escala.find(x => x.id === id), Number(i)); });
  $$("[data-chamada]", root).forEach(b => b.onclick = () => fazerChamada(S.escala.find(x => x.id === b.dataset.chamada)));
  $$("[data-troca]", root).forEach(b => b.onclick = () => { const [id, i] = b.dataset.troca.split(":"); pedirTroca(S.escala.find(x => x.id === id), Number(i)); });
}

/* ---------- Cartão de missa ---------- */
function cartaoMissa(e, opc = {}) {
  const L = liturgiaDe(e), minha = (e.funcoes || []).some(souEu), acabou = terminou(e), pres = e.presenca || {};
  const PRES = { p: ["ok", "Presente"], f: ["pend", "Faltou"], j: ["off", "Justificou"] };
  const vagas = (e.funcoes || []).map((f, i) => {
    const m = f.membroId && S.admin ? membroPorId(f.membroId) : null, eu = souEu(f);
    const av = f.nome ? `<span class="avatar p ${classeTipo(m ? m.tipo : "")}">${esc(iniciais(f.nome))}</span>` : `<span class="avatar p vazio-av">${S.admin ? "+" : "?"}</span>`;
    const marca = S.admin && f.nome && PRES[pres[i]] ? `<span class="pilula ${PRES[pres[i]][0]}">${PRES[pres[i]][1]}</span>` : eu ? '<span class="pilula voce">Você</span>' : "";
    const corpo = `${av}<span><span class="fn">${esc(f.funcao)}</span><span class="quem ${f.nome ? "" : "falta"}">${f.nome ? esc(f.nome) : S.admin ? "Escolher quem serve" : "A definir"}</span></span>${marca}`;
    if (podeEditar()) return `<li><button type="button" class="funcao ${eu ? "eu" : ""}" data-vaga="${e.id}:${i}" aria-label="${esc(f.funcao)}: ${esc(f.nome || "escolher quem serve")}">${corpo}</button></li>`;
    const troca = eu && !acabou && !S.admin ? `<span class="acoes-f"><button class="btn sm leve" type="button" data-ck-missa="${e.id}:${i}">Checklist</button><button class="btn sm leve" type="button" data-troca="${e.id}:${i}">Não posso ir</button></span>` : "";
    return `<li class="funcao ${eu ? "eu" : ""}">${corpo}${troca}</li>`;
  }).join("");
  const temGente = (e.funcoes || []).some(f => f.nome), chamadaFeita = temGente && (e.funcoes || []).every((f, i) => !f.nome || pres[i]);
  const litTxt = L.vespertina ? `${L.celebracao || L.tempo} · missa vespertina` : (L.celebracao || L.tempo);
  return `<article class="cartao missa ${minha ? "minha" : ""}">
    <div class="hora"><b>${esc(H(e.hora) || "—")}</b>${opc.comData ? `<small>${esc(dataCurta(e.data))}</small>` : ""}<span class="pinta ${L.cor}" style="--lit:${L.hex}" title="Cor litúrgica: ${esc(L.corNome)}"></span></div>
    <div style="min-width:0">
      <h3>${esc(e.celebracao || "Santa Missa")}${ehSolene(e) ? ' <span class="pilula acolito">Solene</span>' : ""}</h3>
      <div class="onde">${esc(ondeTexto(e))} · <span title="Cor litúrgica">${esc(L.corNome)}</span>${litTxt ? " · " + esc(litTxt) : ""}</div>
      <ul class="funcoes">${vagas || '<li class="nota">Nenhuma função definida.</li>'}</ul>
      ${e.obs ? `<div class="obs">${IC.info}<span>${esc(e.obs)}</span></div>` : ""}
      <div class="acoes">
        <button class="btn sm" type="button" data-copia="${e.id}">${IC.whats} WhatsApp</button>
        ${(minha || S.admin) && !acabou ? `<button class="btn sm" type="button" data-agenda="${e.id}">${IC.agenda} Agenda</button>` : ""}
        ${podeEditar() && acabou && temGente ? `<button class="btn sm ${chamadaFeita ? "" : "primario"}" type="button" data-chamada="${e.id}">${IC.check} ${chamadaFeita ? "Chamada feita" : "Fazer chamada"}</button>` : ""}
        ${podeEditar() ? `<button class="btn sm" type="button" data-editar="${e.id}">${IC.editar} Editar</button>` : ""}
      </div>
    </div></article>`;
}
function grupoPorDia(lista, opc = {}) {
  let html = "", dia = "";
  for (const e of lista) {
    if (e.data !== dia) {
      dia = e.data; const L = Liturgia.dia(e.data);
      html += `<div class="dia-cab"><span class="dn ${dia === hoje() ? "hoje" : ""}">${esc(rotuloDia(dia))}</span><span class="lit"><span class="pinta ${L.cor}" style="--lit:${L.hex}"></span><span>${esc(L.celebracao || L.tempo)}</span></span></div>`;
    }
    html += cartaoMissa(e, opc);
  }
  return html;
}

/* ---------- INÍCIO ---------- */
function saudacao() {
  const h = new Date().getHours(), oi = h < 5 ? "Boa noite" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  const nome = S.eu ? primeiroNome(S.eu) : S.admin ? "coordenação" : "";
  const foto = ls("minha_foto");
  return `<section class="saudacao" style="display:flex;align-items:center;gap:12px"><div style="flex:1;min-width:0"><span class="rotulo">${esc(cap(dataLonga(hoje())))}</span><h2>${oi}${nome ? ", " + esc(nome) : ""}</h2></div>
    ${S.eu && !S.admin ? `<button type="button" class="avatar-eu" data-ir="perfil" aria-label="Meu perfil">${foto ? `<img src="${foto}" alt="">` : esc(iniciais(S.eu))}</button>` : ""}</section>`;
}
function cartaoLiturgia() {
  const L = Liturgia.dia(hoje()), dom = Liturgia.dia(addDays(hoje(), 7 - new Date().getDay()));
  const prox = new Date().getDay() !== 0 && dom.celebracao ? `<div class="nota" style="margin-top:6px">Domingo: ${esc(dom.celebracao)} · ${esc(dom.corNome)}</div>` : "";
  return `<section class="cartao liturgia" aria-label="Cor litúrgica de hoje">
    <div class="estola ${L.cor}" style="--lit:${L.hex}"></div>
    <div style="min-width:0"><div class="tempo">${esc(L.tempo)}</div>
      <h3>${esc(L.celebracao || "Dia de semana")}</h3>
      <div class="cor"><span class="pinta ${L.cor}" style="--lit:${L.hex}"></span>Cor litúrgica: ${esc(L.corNome)}</div>
      ${L.extra ? `<div class="nota" style="margin-top:4px">${esc(L.extra)}</div>` : ""}${prox}</div></section>`;
}
function contagem(e) {
  const [hh, mm] = (e.hora || "19:00").split(":").map(Number), alvo = parse(e.data); alvo.setHours(hh, mm, 0);
  const min = Math.round((alvo - new Date()) / 60000), dd = Math.round((parse(e.data) - parse(hoje())) / 864e5);
  if (min <= 0) return { b: "Agora", s: "a celebração já começou" };
  if (dd >= 2) return { b: String(dd), s: `dias · ${dataCurta(e.data)} às ${H(e.hora)}` };
  if (dd === 1) return { b: "Amanhã", s: `às ${H(e.hora)}` };
  if (min < 60) return { b: min + " min", s: "para começar · chegue 30 min antes" };
  return { b: `${Math.floor(min / 60)}h${String(min % 60).padStart(2, "0")}`, s: `para começar, às ${H(e.hora)}` };
}
function cartaoProxima(e) {
  const f = e.funcoes.find(souEu), c = contagem(e), hojeMesmo = e.data === hoje();
  return `<section class="proxima ${hojeMesmo ? "hoje" : ""}" aria-label="Sua próxima escala">${RAIOS}
    <span class="rotulo">${hojeMesmo ? "Você serve hoje" : "Sua próxima escala"}</span>
    <div class="contagem" data-contagem="${e.id}"><b>${esc(c.b)}</b><span>${esc(c.s)}</span></div>
    <div class="qual"><b>${esc(f.funcao)}</b> · ${esc(e.celebracao || "Santa Missa")} · ${esc(ondeTexto(e))}</div>
    <div class="nota" style="position:relative;margin-top:2px">${esc(e.obs || OBS_PADRAO)}</div>
    <div class="acoes"><button class="btn sm ouro" type="button" data-agenda="${e.id}">${IC.agenda} Pôr na agenda</button><button class="btn sm" type="button" data-ir="escala|filtro=minhas|vistaEscala=lista">Minhas escalas</button></div></section>`;
}
function cartaoHojeMatriz() {
  const h = hoje(), lista = horariosDoDia(h), ag = agoraHM();
  let prox = lista.findIndex(x => addMin(x.hora, 60) > ag);
  const pts = lista.map((x, i) => {
    const passou = addMin(x.hora, 60) <= ag, agora = x.hora <= ag && !passou;
    const [a, b] = x.hora.split(":").map(Number), [c, d] = ag.split(":").map(Number), falta = a * 60 + b - (c * 60 + d);
    const em = i === prox && !agora && falta > 0 ? `<em>em ${falta >= 60 ? Math.floor(falta / 60) + "h" + (falta % 60 ? String(falta % 60).padStart(2, "0") : "") : falta + " min"}</em>` : agora ? "<em>agora</em>" : "";
    return `<div class="ponto ${passou ? "passou" : ""} ${agora ? "agora" : ""}"><i></i><b>${esc(H(x.hora))}</b><small>${esc(x.celebracao)}</small>${em}</div>`;
  }).join("");
  const amanha = horariosDoDia(addDays(h, 1)).map(x => H(x.hora)).join(", ");
  return `<section class="cartao" aria-label="Celebrações de hoje na Matriz">
    <div class="cab"><span class="rotulo">Hoje na Matriz</span><button class="btn leve sm" type="button" id="verHorarios">Horários da semana</button></div>
    ${pts ? `<div class="linha-tempo">${pts}</div>` : `<p class="meta" style="margin-top:8px">Sem celebrações hoje na Matriz.${amanha ? " Amanhã: " + esc(amanha) + "." : ""}</p>`}</section>`;
}
function folhaHorarios() {
  const dow = new Date().getDay();
  const linhas = SEMANA.map(dw => {
    const itens = (HORARIOS[dw] || []).map(([h, c, sem]) => `<div><b>${H(h)}</b> ${esc(c)}${sem ? `<span class="nota"> · ${sem.map(n => n + "ª").join(", ")} semana do mês</span>` : ""}${dw === 5 && h === "19:00" ? `<span class="nota"> · 3ª e 5ª semana: com as Famílias</span>` : ""}</div>`).join("");
    return `<div class="item-ajuste" style="${dw === dow ? "background:var(--talha-clara);border-radius:12px;padding-inline:10px" : ""}"><span class="rotulo" style="width:42px;flex:none">${DIAS_C[dw]}</span><div class="txt">${itens}</div></div>`;
  }).join("");
  abrirFolha("Horários da Matriz", `<div class="grupo-ajustes" style="padding:0">${linhas}</div><p class="nota" style="margin-top:10px">Horários fixos da Matriz de Nossa Senhora da Conceição. As comunidades têm horários próprios.</p>`);
}
function santinho() {
  const [txt, ref] = versoDoDia(S.versoOff), off = S.versoOff;
  const quando = off === 0 ? "Palavra do dia" : off === -1 ? "Palavra de ontem" : "Palavra de " + dataLonga(addDays(hoje(), off)).split(",")[0];
  return `<section class="santinho" id="santinho" aria-label="Palavra do dia">
    <div class="pintura" style="background-image:url('${esc(imgFundo())}')"></div>
    ${off < 0 ? `<button class="seta dir" type="button" data-verso="1" aria-label="Próximo dia">${IC.seta}</button>` : ""}
    ${off > -6 ? `<button class="seta esq" type="button" data-verso="-1" aria-label="Dia anterior">${IC.voltar}</button>` : ""}
    <span class="rotulo">${esc(quando)}</span>
    <blockquote>“${esc(txt)}”</blockquote>
    <cite>${esc(ref)}</cite>
    <div class="barra"><div class="dias" role="tablist" aria-label="Dias">${[-6, -5, -4, -3, -2, -1, 0].map(n => `<button type="button" data-ir-verso="${n}" aria-label="${n === 0 ? "Hoje" : n === -1 ? "Ontem" : -n + " dias atrás"}" aria-current="${n === off}"></button>`).join("")}</div>
      <button class="btn sm" type="button" id="partVerso">${IC.partilhar} Enviar</button></div>
    <div class="lema" style="margin-top:12px">Quem ama quer estar sempre perto</div></section>`;
}
function cartaoPendencias() {
  const h = hoje(), sem = addDays(h, 7), itens = [];
  const faltam = proximas().filter(e => e.data <= sem && incompleta(e));
  if (faltam.length) itens.push(["", IC.escala, `${faltam.length} ${faltam.length === 1 ? "missa precisa" : "missas precisam"} de servidor`, "Nos próximos 7 dias. Toque para completar.", "escala|filtro=incompletas|vistaEscala=lista"]);
  const semCham = semChamada();
  if (semCham.length) itens.push(["azul", IC.check, `${semCham.length} ${semCham.length === 1 ? "missa sem chamada" : "missas sem chamada"}`, "Marque quem veio e quem faltou.", "escala|filtro=chamada|vistaEscala=lista"]);
  faltosos().forEach(({ m, f }) => itens.push(["", IC.aviso, `${primeiroNome(m.nome)} faltou ${f} vezes`, "Nos últimos 30 dias, sem justificar. Toque para ver o contato.", "membro|" + m.id]));
  const ativos = S.membros.filter(m => m.ativo !== false), mes = h.slice(0, 7);
  const pend = ativos.filter(m => !(S.contrib[mes + "_" + m.id] && S.contrib[mes + "_" + m.id].pago));
  if (ativos.length && pend.length) itens.push(["ouro", IC.moeda, `${pend.length} contribuições em aberto em ${MESES_L[Number(mes.slice(5)) - 1]}`, `${brl(pend.reduce((s, m) => s + (S.contrib[mes + "_" + m.id] ? Number(S.contrib[mes + "_" + m.id].valor) : valorMensal()), 0))} a receber`, "caixa|filtroCaixa=pendentes|mes=" + mes]);
  const anivHoje = ativos.filter(m => m.nascimento && m.nascimento.slice(5) === h.slice(5));
  anivHoje.forEach(m => itens.push(["azul", IC.presente, `Hoje é aniversário de ${primeiroNome(m.nome)}!`, `${m.nome} faz ${idade(m.nascimento)} anos. Toque para mandar os parabéns.`, "membro|" + m.id]));
  if (!(S.config.pix && S.config.pix.chave)) itens.push(["azul", IC.chave, "Cadastre a chave Pix", "Para todos contribuírem pelo app.", "pix"]);
  if (S.modo === "nuvem" && !(S.grupo && S.grupo.codigo)) itens.push(["azul", IC.chave, "Crie o código do grupo", "Os servidores usam o código para ver a escala.", "ajustes"]);
  if (!itens.length) return `<section class="faixa">${IC.check}<div><b>Tudo em ordem.</b> As missas dos próximos 7 dias estão completas e as contribuições do mês estão em dia.</div></section>`;
  return `<section class="cartao" aria-label="Pendências da coordenação"><span class="rotulo">Para a coordenação</span><div class="pend-lista">${itens.map(([cl, ic, t, s, alvo]) => `<button type="button" class="pend-item" data-pend="${esc(alvo)}"><span class="ic ${cl}">${ic}</span><span class="txt"><b>${esc(t)}</b><span class="meta">${esc(s)}</span></span>${IC.seta.replace("<svg", '<svg class="seta-d"')}</button>`).join("")}</div></section>`;
}
function cartaoQuemSou() {
  return `<section class="faixa ouro">${IC.pessoa}<div><b>Quem é você?</b> Escolha seu nome para ver quando você serve e como está sua contribuição.<div class="acoes"><button class="btn sm ouro" type="button" id="escolherEu">Escolher meu nome</button></div></div></section>`;
}
function cartaoMinhaContrib() {
  const sit = minhaSituacao(); if (!sit) return "";
  const mesAtual = sit.atual;
  return `<section class="cartao" aria-label="Minha contribuição"><div class="cab"><span class="rotulo">Minha contribuição · ${sit.y}</span><button class="btn leve sm" type="button" data-ir="contribuir">Ver tudo</button></div>
    <div class="meses" style="margin-top:10px">${sit.meses.map(x => `<span class="mes ${x.pago ? "pago" : x.i <= mesAtual.i ? "aberto" : "futuro"}" title="${MESES_L[x.i]}: ${x.pago ? "pago" : "em aberto"}">${MESES[x.i].slice(0, 1)}</span>`).join("")}</div>
    <p class="meta" style="margin-top:10px">${mesAtual.pago ? `<b style="color:var(--ok)">${cap(MESES_L[mesAtual.i])}: pago ✓</b>` : `<b style="color:var(--aviso)">${cap(MESES_L[mesAtual.i])}: falta ${brl(mesAtual.valor)}</b>`} · ${sit.falta ? `falta ${brl(sit.falta)} no ano` : "ano quitado 🙏"}</p></section>`;
}
function cartaoAniversarios() {
  const mes = new Date().getMonth() + 1, h = hoje();
  const lista = S.membros.filter(m => m.ativo !== false && m.nascimento && Number(m.nascimento.slice(5, 7)) === mes).sort((a, b) => a.nascimento.slice(8).localeCompare(b.nascimento.slice(8)));
  if (!lista.length) return "";
  return `<section class="cartao"><span class="rotulo">Aniversariantes de ${MESES_L[mes - 1]}</span><div class="pend-lista">${lista.map(m => {
    const dia = m.nascimento.slice(8), hojeE = m.nascimento.slice(5) === h.slice(5), ja = m.nascimento.slice(5) < h.slice(5);
    return `<button type="button" class="pend-item" data-membro="${m.id}"><span class="avatar ${classeTipo(m.tipo)}">${esc(iniciais(m.nome))}</span><span class="txt"><b>${esc(m.nome)}</b><span class="meta">${hojeE ? "🎂 Hoje!" : "Dia " + dia} · ${ja || hojeE ? "fez" : "faz"} ${idade(m.nascimento) + (ja || hojeE ? 0 : 1)} anos</span></span>${IC.seta.replace("<svg", '<svg class="seta-d"')}</button>`;
  }).join("")}</div></section>`;
}
function faixaExemplo() {
  if (!exemplo() || ls("ok_exemplo") === "1") return "";
  return `<section class="faixa">${IC.info}<div><b>Este é um exemplo com nomes fictícios.</b> Toque à vontade: tudo fica só neste aparelho. Para usar com o grupo de verdade, vá em Ajustes.<div class="acoes"><button class="btn sm" type="button" id="okExemplo">Entendi</button><button class="btn sm leve" type="button" id="abreAjustes">Ajustes</button></div></div></section>`;
}
function faixaInstalar() {
  if (S.modo === "claude" || instalado() || ls("ok_instalar") === "1" || !(pedidoInstalar || ehIOS)) return "";
  return `<section class="faixa">${IC.instalar}<div><b>Instale o app no celular.</b> Ele ganha um ícone na tela inicial e abre mesmo sem internet.<div class="acoes"><button class="btn sm primario" type="button" id="instalarBtn">Instalar</button><button class="btn sm leve" type="button" id="okInstalar">Agora não</button></div></div></section>`;
}
VISTAS.inicio = () => {
  const prox = proximas(), minhas = S.eu ? prox.filter(e => (e.funcoes || []).some(souEu)) : [], doDia = escalaOrdenada().filter(e => e.data === hoje());
  const nomes = nomesConhecidos();
  return `<div class="vista">
    ${faixaExemplo()}
    ${saudacao()}
    ${!S.eu && nomes.length && !S.admin ? cartaoQuemSou() : ""}
    ${!S.admin && minhas[0] ? cartaoProxima(minhas[0]) : ""}
    ${!S.admin && S.eu && !minhas[0] ? '<section class="faixa">' + IC.info + '<div><b>Você não está em nenhuma escala por enquanto.</b> Quando a coordenação publicar, sua próxima missa aparece aqui.</div></section>' : ""}
    ${cartaoMural()}
    ${S.admin && minhas[0] ? cartaoProxima(minhas[0]) : ""}
    ${cartaoLiturgia()}
    ${S.admin ? cartaoPendencias() : ""}
    ${S.admin ? cartaoHojeMatriz() : ""}
    <section class="lista" aria-label="Missas de hoje">
      <div class="cab"><h2>Missas de hoje</h2>${podeEditar() ? `<button class="btn sm primario" type="button" id="novaH">${IC.mais} Nova missa</button>` : ""}</div>
      ${!S.pronto ? '<div class="vazio"><b>Carregando a escala…</b></div>' :
        doDia.length ? doDia.map(e => cartaoMissa(e)).join("") : `<div class="vazio"><b>Nenhuma missa na escala hoje</b>${prox.length ? "A próxima é " + esc(rotuloDia(prox[0].data).toLowerCase()) + " às " + esc(H(prox[0].hora)) + "." : podeEditar() ? "Use “Gerar mês” na aba Escala." : "Assim que a coordenação publicar, ela aparece aqui."}</div>`}
      <button class="btn bloco" type="button" data-ir="escala|filtro=proximas|vistaEscala=lista">Ver a escala completa</button>
    </section>
    ${cartaoEventos()}
    ${santinho()}
    ${!S.admin ? cartaoMinhaContrib() : ""}
    ${faixaInstalar()}
    ${S.admin ? cartaoAniversarios() : ""}</div>`;
};
LIGAR.inicio = root => {
  const n = $("#novaH", root); if (n) n.onclick = () => formEscala();
  const vh = $("#verHorarios", root); if (vh) vh.onclick = folhaHorarios;
  const q = $("#escolherEu", root); if (q) q.onclick = escolherEu;
  const ok = $("#okExemplo", root); if (ok) ok.onclick = () => { lsSet("ok_exemplo", "1"); render(); };
  const aj = $("#abreAjustes", root); if (aj) aj.onclick = () => irPara("ajustes");
  const ib = $("#instalarBtn", root); if (ib) ib.onclick = instalar;
  const oi = $("#okInstalar", root); if (oi) oi.onclick = () => { lsSet("ok_instalar", "1"); render(); };
  const na = $("#novoAviso", root); if (na) na.onclick = () => formAviso();
  const ta = $("#todosAvisos", root); if (ta) ta.onclick = todosAvisos;
  $$("[data-aviso]", root).forEach(b => b.onclick = () => verAviso(S.avisos.find(a => a.id === b.dataset.aviso)));
  $$("[data-pend]", root).forEach(b => b.onclick = () => {
    const alvo = b.dataset.pend;
    if (alvo === "pix") return configurarPix();
    if (alvo.startsWith("membro|")) { const m = membroPorId(alvo.split("|")[1]); if (m) return detalheMembro(m); }
    const [tab, ...resto] = alvo.split("|"), extra = {}; resto.forEach(p => { const [k, v] = p.split("="); extra[k] = v; }); irPara(tab, extra);
  });
  // Palavra do dia: setas, pontos e deslizar o dedo
  const st = $("#santinho", root);
  if (st) {
    const muda = d => { const novo = Math.max(-6, Math.min(0, S.versoOff + d)); if (novo !== S.versoOff) { S.versoOff = novo; vibrar(5); render(); } };
    $$("[data-verso]", st).forEach(b => b.onclick = () => muda(Number(b.dataset.verso)));
    $$("[data-ir-verso]", st).forEach(b => b.onclick = () => { S.versoOff = Number(b.dataset.irVerso); render(); });
    let x0 = null;
    st.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; x0 = e.clientX; });
    st.addEventListener("pointerup", e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) muda(dx > 0 ? -1 : 1); });
    $("#partVerso", st).onclick = () => { const [t, r] = versoDoDia(S.versoOff); partilhar(`📖 Palavra do dia\n\n“${t}”\n(${r})\n\nAcólitos e Coroinhas São Tarcísio`); };
  }
};

VISTAS.aprender = () => vAprender();
LIGAR.aprender = root => ligarAprender(root);

/* ---------- Mural de avisos ---------- */
const avisosAtivos = () => S.avisos.filter(a => !a.ate || a.ate >= hoje()).sort((a, b) => (b.fixado ? 1 : 0) - (a.fixado ? 1 : 0) || (b.criado || "").localeCompare(a.criado || ""));
function cartaoMural() {
  const lista = avisosAtivos();
  if (!lista.length && !podeEditar()) return "";
  const item = a => `<button type="button" class="pend-item" data-aviso="${a.id}"><span class="ic ${a.fixado ? "ouro" : "azul"}">${IC.megafone}</span><span class="txt"><b>${esc(a.titulo)}</b><span class="meta">${esc((a.texto || "").split("\n")[0].slice(0, 90))}</span></span>${IC.seta.replace("<svg", '<svg class="seta-d"')}</button>`;
  return `<section class="cartao" aria-label="Mural de avisos"><div class="cab"><span class="rotulo">Mural de avisos</span>${podeEditar() ? `<button class="btn leve sm" type="button" id="novoAviso">${IC.mais} Aviso</button>` : ""}</div>
    ${lista.length ? `<div class="pend-lista">${lista.slice(0, 3).map(item).join("")}</div>${lista.length > 3 ? `<button class="btn leve sm" type="button" id="todosAvisos">Ver os ${lista.length} avisos</button>` : ""}` : '<p class="meta" style="margin-top:6px">Nenhum aviso no mural. Use para ensaios, reuniões e a túnica do dia.</p>'}</section>`;
}
const msgAviso = a => `📢 *${a.titulo}*\n\n${a.texto || ""}\n\nAcólitos e Coroinhas São Tarcísio 🙏`;
function verAviso(a) {
  if (!a) return;
  abrirFolha(a.titulo, `<div class="form"><p style="white-space:pre-wrap;font-size:15.5px">${esc(a.texto || "")}</p>
    <p class="nota">Publicado em ${esc(br(a.criado))}${a.ate ? " · fica no mural até " + esc(br(a.ate)) : ""}</p>
    <a class="btn primario" target="_blank" rel="noopener" href="${linkWhats(msgAviso(a))}">${IC.whats} Mandar no WhatsApp</a>
    ${podeEditar() ? `<button class="btn" type="button" id="edAv">${IC.editar} Editar</button>` : ""}</div>`, c => { const ed = c.querySelector("#edAv"); if (ed) ed.onclick = () => formAviso(a); });
}
function todosAvisos() {
  abrirFolha("Mural de avisos", `<div class="pend-lista">${avisosAtivos().map(a => `<button type="button" class="pend-item" data-av2="${a.id}"><span class="ic ${a.fixado ? "ouro" : "azul"}">${IC.megafone}</span><span class="txt"><b>${esc(a.titulo)}</b><span class="meta">${esc(br(a.criado))}</span></span></button>`).join("")}</div>`, c => {
    $$("[data-av2]", c).forEach(b => b.onclick = () => verAviso(S.avisos.find(a => a.id === b.dataset.av2)));
  });
}
function formAviso(a) {
  if (!podeEditar()) return;
  const v = a || { criado: hoje(), ate: addDays(hoje(), 7), fixado: false };
  abrirFolha(a ? "Editar aviso" : "Novo aviso", `<form class="form" id="fav">
    <label class="campo">Título<input type="text" id="av_tit" value="${esc(v.titulo || "")}" placeholder="Ex.: Ensaio para o Natal" maxlength="80"></label>
    <label class="campo">Aviso<textarea id="av_txt" placeholder="Ex.: Sábado, às 15h, na Matriz. Venham de túnica." style="min-height:120px">${esc(v.texto || "")}</textarea></label>
    <div class="dois"><label class="campo">Fica no mural até${campoData("av_ate", v.ate)}<span class="nota">Deixe vazio para não sair.</span></label>
      <label style="display:flex;gap:10px;align-items:center;font-weight:600;font-size:14px;align-self:center"><input type="checkbox" id="av_fix" ${v.fixado ? "checked" : ""} style="width:20px;min-height:20px"> Fixar no topo</label></div>
    <button class="btn primario" type="submit">${a ? "Salvar aviso" : "Publicar no mural"}</button>
    ${a ? '<button class="btn perigo" type="button" id="delAv">Tirar do mural</button>' : ""}</form>`, c => {
    const d = c.querySelector("#delAv");
    if (d) d.onclick = async () => { const copia = semId(a); if (await apagar("avisos", a.id)) { fecharFolha(); toast("Aviso retirado.", { rotulo: "Desfazer", fn: () => gravar("avisos", a.id, copia) }); } };
    c.querySelector("#fav").onsubmit = async ev => {
      ev.preventDefault();
      const titulo = c.querySelector("#av_tit").value.trim(), texto = c.querySelector("#av_txt").value.trim(), ateTxt = c.querySelector("#av_ate").value.trim();
      if (!titulo) { toast("Dê um título ao aviso."); return; }
      const ate = ateTxt ? iso(ateTxt) : ""; if (ateTxt && !ate) { toast("Data inválida. Use dia/mês/ano."); return; }
      const id = a ? a.id : S.loja.novoId(), doc = { titulo, texto, ate, fixado: c.querySelector("#av_fix").checked, criado: v.criado || hoje() };
      if (await gravar("avisos", id, doc)) {
        fecharFolha(); vibrar(12);
        toast(a ? "Aviso atualizado." : "Aviso publicado no mural.", a ? null : { rotulo: "Mandar no WhatsApp", fn: () => window.open(linkWhats(msgAviso(doc)), "_blank", "noopener") });
      }
    };
  });
}

/* ---------- Presença (chamada depois da missa) ---------- */
const semChamada = () => S.escala.filter(e => terminou(e) && e.data >= addDays(hoje(), -21) && (e.funcoes || []).some((f, i) => f.nome && !(e.presenca || {})[i]));
function presencaDe(id, desde) {
  const r = { p: 0, f: 0, j: 0 };
  S.escala.forEach(e => { if (!terminou(e) || (desde && e.data < desde)) return; (e.funcoes || []).forEach((f, i) => { const v = (e.presenca || {})[i]; if (f.membroId === id && r[v] != null) r[v]++; }); });
  return r;
}
const faltosos = () => S.membros.filter(m => m.ativo !== false).map(m => ({ m, f: presencaDe(m.id, addDays(hoje(), -30)).f })).filter(x => x.f >= 2).sort((a, b) => b.f - a.f).slice(0, 3);
function fazerChamada(e) {
  if (!e || !podeEditar()) return;
  const pres = { ...(e.presenca || {}) }, OP = [["p", "Veio"], ["f", "Faltou"], ["j", "Justificou"]];
  const linhas = (e.funcoes || []).map((f, i) => f.nome ? `<div class="item-ajuste" style="flex-wrap:wrap"><div class="txt"><b>${esc(f.nome)}</b><span class="meta">${esc(f.funcao)}</span></div>
    <div class="seg" role="group" aria-label="Presença de ${esc(f.nome)}">${OP.map(([k, l]) => `<button type="button" data-p="${i}|${k}" aria-pressed="${pres[i] === k}">${l}</button>`).join("")}</div></div>` : "").join("");
  abrirFolha("Chamada", `<div class="form"><p class="meta">${esc(cap(dataLonga(e.data)))} às ${esc(H(e.hora))} · ${esc(e.celebracao || "Santa Missa")}</p>
    <div class="grupo-ajustes" style="padding:0">${linhas}</div>
    <div class="dois"><button class="btn" type="button" id="todosVieram">Todos vieram</button><button class="btn primario" type="button" id="salvaCham">Salvar chamada</button></div></div>`, c => {
    const marca = () => $$("[data-p]", c).forEach(b => { const [i, k] = b.dataset.p.split("|"); b.setAttribute("aria-pressed", pres[i] === k); });
    $$("[data-p]", c).forEach(b => b.onclick = () => { const [i, k] = b.dataset.p.split("|"); pres[i] = k; vibrar(6); marca(); });
    c.querySelector("#todosVieram").onclick = () => { (e.funcoes || []).forEach((f, i) => { if (f.nome) pres[i] = "p"; }); marca(); };
    c.querySelector("#salvaCham").onclick = async () => { if (await gravar("escala", e.id, { ...semId(e), presenca: pres })) { fecharFolha(); toast("Chamada salva."); } };
  });
}

/* ---------- Fotos da pastoral ---------- */
const INSTAGRAM = "https://www.instagram.com/acolitos.conceicao/";
const fotoURL = new Map();
const codigoFotos = () => S.modo === "nuvem" ? (S.grupo && S.grupo.codigo) : S.modo === "grupo" ? ls("codigo") : null;
async function carregarFotos(root) {
  for (const img of $$("img[data-foto]", root)) {
    const f = S.fotos.find(x => x.id === img.dataset.foto); if (!f) continue;
    if (f.url) { img.src = f.url; continue; }
    if (f.thumb) { img.src = fotoURL.get(f.id) || f.thumb; continue; }
    if (fotoURL.has(f.id)) { img.src = fotoURL.get(f.id); continue; }
    const cod = codigoFotos(); if (!cod || !f.arquivo) continue;
    Dados.baixarFoto(f.arquivo, cod).then(b => { const u = URL.createObjectURL(b); fotoURL.set(f.id, u); $$(`img[data-foto="${f.id}"]`).forEach(i => i.src = u); }).catch(() => {});
  }
}
VISTAS.pastoral = () => {
  const pode = podeEditar() && S.modo !== "grupo";
  return `<div class="vista">
    <div class="cab"><h2>Nossa pastoral</h2><button class="btn sm" type="button" data-ir="inicio">${IC.voltar} Voltar</button></div>
    <a class="cartao" href="${INSTAGRAM}" target="_blank" rel="noopener" style="display:flex;gap:14px;align-items:center;text-decoration:none;color:inherit">
      <span class="ic ouro" style="width:48px;height:48px;border-radius:16px">${IC.camera}</span>
      <span style="min-width:0;flex:1"><b style="display:block;font-size:16px">@acolitos.conceicao</b><span class="meta">Siga o Instagram dos Acólitos e Coroinhas</span></span>${IC.seta.replace("<svg", '<svg class="seta-d"')}</a>
    <section class="cartao hino" aria-label="Hino de São Tarcísio"><span class="rotulo">Hino de São Tarcísio</span>
      <p class="meta" style="margin:6px 0 10px">Ouça e aprenda o hino do nosso padroeiro.</p>
      <audio controls preload="none" src="audio/hino-sao-tarcisio.m4a" style="width:100%">Seu celular não toca este áudio.</audio></section>
    <section class="cartao" aria-label="Fotos"><div class="cab"><span class="rotulo">Fotos · ${S.fotos.length}</span>${pode ? `<button class="btn leve sm" type="button" id="novaFoto">${IC.mais} Fotos</button>` : ""}</div>
      ${S.fotos.length ? `<div class="fotos">${S.fotos.map(f => `<button type="button" class="foto" data-abrir-foto="${f.id}" aria-label="${esc(f.legenda || "Foto")}"><img data-foto="${f.id}" alt="${esc(f.legenda || "")}"></button>`).join("")}</div>`
        : `<p class="meta" style="margin-top:6px">${pode ? "Toque em “Fotos” para pôr aqui as fotos das missas, encontros e festas do grupo." : "As fotos das missas e encontros do grupo aparecem aqui."}</p>`}
      <input type="file" id="arqFoto" accept="image/*" multiple hidden></section>
    <section class="cartao" aria-label="Vídeos"><div class="cab"><span class="rotulo">Vídeos · ${S.videos.length}</span>${pode ? `<button class="btn leve sm" type="button" id="novoVideo">${IC.mais} Vídeo</button>` : ""}</div>
      ${S.videos.length ? `<div class="pend-lista">${S.videos.map(v => `<div class="pend-item" style="cursor:default"><span class="ic azul">${IC.play}</span><a class="txt" href="${esc(v.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><b>${esc(v.titulo)}</b><span class="meta">${esc(br(v.data))} · abrir vídeo</span></a>${pode ? `<button class="btn sm leve" type="button" data-tira-video="${v.id}" aria-label="Tirar ${esc(v.titulo)}">Tirar</button>` : ""}</div>`).join("")}</div>`
        : `<p class="meta" style="margin-top:6px">${pode ? "Cole o link de um vídeo do Instagram, YouTube ou Google Drive." : "Os vídeos do grupo aparecem aqui."}</p>`}</section></div>`;
};
LIGAR.pastoral = root => {
  const arq = $("#arqFoto", root), nf = $("#novaFoto", root);
  if (nf) nf.onclick = () => arq.click();
  if (arq) arq.onchange = () => { const fs = [...arq.files]; arq.value = ""; enviarFotos(fs); };
  $$("[data-abrir-foto]", root).forEach(b => b.onclick = () => verFoto(S.fotos.find(x => x.id === b.dataset.abrirFoto)));
  carregarFotos(root);
  const nv = $("#novoVideo", root); if (nv) nv.onclick = formVideo;
  $$("[data-tira-video]", root).forEach(b => b.onclick = async () => { const v = S.videos.find(x => x.id === b.dataset.tiraVideo), copia = semId(v); if (await apagar("videos", v.id)) toast("Vídeo retirado.", { rotulo: "Desfazer", fn: () => gravar("videos", v.id, copia) }); });
};
function formVideo() {
  abrirFolha("Novo vídeo", `<form class="form" id="fvi"><label class="campo">Título<input type="text" id="vi_tit" placeholder="Ex.: Procissão de Corpus Christi" maxlength="90"></label>
    <label class="campo">Link do vídeo<input type="url" id="vi_url" placeholder="https://www.instagram.com/reel/…"></label><button class="btn primario" type="submit">Pôr na pastoral</button></form>`, c => {
    c.querySelector("#fvi").onsubmit = async ev => {
      ev.preventDefault();
      const titulo = c.querySelector("#vi_tit").value.trim(), url = c.querySelector("#vi_url").value.trim();
      if (!titulo || !/^https:\/\//.test(url)) { toast("Preencha o título e um link que comece com https://"); return; }
      if (await gravar("videos", S.loja.novoId(), { titulo, url, data: hoje() })) { fecharFolha(); toast("Vídeo adicionado."); }
    };
  });
}
function reduzirImagem(arq, max, qualidade) {
  return new Promise((ok, erro) => {
    const img = new Image(), url = URL.createObjectURL(arq);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      c.toBlob(b => b ? ok(b) : erro(new Error("imagem")), "image/jpeg", qualidade);
    };
    img.onerror = () => { URL.revokeObjectURL(url); erro(new Error("imagem")); };
    img.src = url;
  });
}
async function enviarFotos(arquivos) {
  if (!arquivos.length) return;
  if (S.modo === "nuvem" && !(S.grupo && S.grupo.codigo)) { toast("Crie o código do grupo em Ajustes antes de enviar fotos."); return; }
  abrirFolha("Novas fotos", `<form class="form" id="ffo"><p class="meta">${arquivos.length} ${arquivos.length === 1 ? "foto escolhida" : "fotos escolhidas"}. ${S.modo === "nuvem" ? "Elas vão criptografadas: só quem tem o código do grupo consegue ver." : "No exemplo, as fotos ficam só neste aparelho."}</p>
    <label class="campo">Legenda<input type="text" id="fo_leg" placeholder="Ex.: Missa da Imaculada Conceição" maxlength="90"></label>
    <button class="btn primario" type="submit" id="fo_ok">Pôr no mural</button><p class="nota" id="fo_msg"></p></form>`, c => {
    c.querySelector("#ffo").onsubmit = async ev => {
      ev.preventDefault();
      const ok = c.querySelector("#fo_ok"), legenda = c.querySelector("#fo_leg").value.trim(); ok.disabled = true;
      let feitas = 0;
      for (const arq of arquivos) {
        ok.textContent = `Enviando ${feitas + 1} de ${arquivos.length}…`;
        try {
          const id = S.loja.novoId();
          if (S.modo === "firebase") {
            const grande = await reduzirImagem(arq, 1280, .8), mini = await reduzirImagem(arq, 360, .7);
            const paraURL = b => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); });
            await gravar("fotos_full", id, { url: await paraURL(grande) });
            await gravar("fotos", id, { thumb: await paraURL(mini), legenda, data: hoje() });
          } else if (S.modo === "nuvem") {
            const blob = await reduzirImagem(arq, 1600, .82), arquivo = await S.loja.enviarFoto(id, new Uint8Array(await blob.arrayBuffer()));
            fotoURL.set(id, URL.createObjectURL(blob));
            await gravar("fotos", id, { arquivo, legenda, data: hoje() });
          } else {
            const blob = await reduzirImagem(arq, 900, .72), url = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
            await gravar("fotos", id, { url, legenda, data: hoje() });
          }
          feitas++;
        } catch (e) { c.querySelector("#fo_msg").textContent = e.message || "Uma foto não pôde ser enviada."; }
      }
      if (feitas) { fecharFolha(); vibrar(14); toast(feitas === 1 ? "Foto no mural." : `${feitas} fotos no mural.`); } else { ok.disabled = false; ok.textContent = "Tentar de novo"; }
    };
  });
}
function verFoto(f) {
  if (!f) return;
  if (S.modo === "firebase" && f.thumb && !fotoURL.has(f.id)) S.loja.ler("fotos_full", f.id).then(g => { if (g && g.url) { fotoURL.set(f.id, g.url); $$(`img[data-foto="${f.id}"]`).forEach(i => i.src = g.url); } }).catch(() => {});
  abrirFolha(f.legenda || "Foto", `<div class="form"><img data-foto="${f.id}" alt="${esc(f.legenda || "")}" style="width:100%;border-radius:16px;background:var(--pedra);min-height:200px;object-fit:contain">
    <p class="nota">${esc(br(f.data))}</p>
    ${podeEditar() && S.modo !== "grupo" ? '<button class="btn perigo" type="button" id="delFoto">Tirar do mural</button>' : ""}</div>`, c => {
    carregarFotos(c);
    const d = c.querySelector("#delFoto");
    if (d) d.onclick = async () => { const copia = semId(f); if (S.modo === "firebase") apagar("fotos_full", f.id); if (await apagar("fotos", f.id)) { fecharFolha(); toast("Foto retirada.", { rotulo: "Desfazer", fn: () => gravar("fotos", f.id, copia) }); } };
  });
}
function todasFotos() {
  abrirFolha("Fotos da pastoral", `<div class="fotos">${S.fotos.map(f => `<button type="button" class="foto" data-abrir-foto="${f.id}"><img data-foto="${f.id}" alt="${esc(f.legenda || "")}"></button>`).join("")}</div>`, c => {
    carregarFotos(c); $$("[data-abrir-foto]", c).forEach(b => b.onclick = () => verFoto(S.fotos.find(x => x.id === b.dataset.abrirFoto)));
  });
}

/* ---------- Pedido de troca (o servidor avisa que não pode ir) ---------- */
function pedirTroca(e, idx) {
  if (!e) return;
  const f = e.funcoes[idx], tel = fone(S.config.telCoordenacao), base = location.origin + location.pathname;
  const motivos = ["Viagem", "Doença", "Prova ou escola", "Compromisso de família", "Outro"];
  abrirFolha("Não posso ir", `<form class="form" id="ftr">
    <p class="meta">${esc(f.funcao)} · ${esc(cap(dataLonga(e.data)))} às ${esc(H(e.hora))}. A coordenação recebe o pedido no WhatsApp e escolhe quem vai no seu lugar.</p>
    <div class="campo"><span>Motivo</span><div class="chips" id="mot">${motivos.map((m, i) => `<button type="button" class="chip" data-m="${esc(m)}" aria-pressed="${i === 0}">${esc(m)}</button>`).join("")}</div></div>
    <label class="campo">Quer explicar? (opcional)<input type="text" id="tr_txt" placeholder="Ex.: posso trocar com a missa de domingo às 11h"></label>
    <button class="btn primario" type="submit">${IC.whats} Mandar o pedido</button>
    ${tel ? "" : '<p class="nota">A coordenação ainda não cadastrou o WhatsApp no app. O pedido será copiado para você colar no grupo.</p>'}</form>`, c => {
    let motivo = motivos[0];
    $$("[data-m]", c).forEach(b => b.onclick = () => { motivo = b.dataset.m; $$("[data-m]", c).forEach(x => x.setAttribute("aria-pressed", x === b)); });
    c.querySelector("#ftr").onsubmit = ev => {
      ev.preventDefault();
      const extra = c.querySelector("#tr_txt").value.trim();
      const msg = `🔁 *Pedido de troca*\n${f.nome} não pode servir em ${dataLonga(e.data)} às ${H(e.hora)} (${f.funcao}, ${e.celebracao || "Santa Missa"}).\nMotivo: ${motivo}${extra ? " – " + extra : ""}\n\nPara escolher quem vai no lugar, abra:\n${base}#troca=${e.id}~${idx}`;
      fecharFolha();
      if (tel) window.open(linkWhats(msg, tel), "_blank", "noopener"); else copiar(msg, "Pedido copiado. Cole no grupo da coordenação.");
    };
  });
}
function abrirTrocaPendente() {
  if (!S.trocaPendente || !S.pronto || !S.admin) return;
  const [id, i] = S.trocaPendente.split("~"), e = S.escala.find(x => x.id === id);
  S.trocaPendente = null;
  try { history.replaceState(null, "", "#escala"); } catch (err) {}
  if (!e) { toast("Esta missa não está mais na escala."); return; }
  escolherServidor(e, Number(i), true);
}

/* ---------- Quem é você? ---------- */
function escolherEu() {
  const nomes = nomesConhecidos();
  const linha = n => `<button type="button" class="opcao" data-nome="${esc(n)}" aria-pressed="${norm(n) === norm(S.eu)}"><span class="avatar">${esc(iniciais(n))}</span><span class="txt"><span class="nm">${esc(n)}</span></span></button>`;
  abrirFolha("Quem é você?", `<div class="form">
    <p class="meta">Escolha seu nome. Ele fica salvo só neste aparelho e serve para mostrar suas escalas e sua contribuição.</p>
    <div class="busca">${IC.busca}<input type="search" id="buscaEu" placeholder="Digite seu nome" autocomplete="off"></div>
    <div id="nomesEu" class="lista" style="gap:2px">${nomes.map(linha).join("") || '<p class="nota">Ainda não há nomes na escala.</p>'}</div>
    ${S.eu ? '<button class="btn leve" type="button" id="limpaEu">Não quero escolher agora</button>' : ""}
    <p class="nota">Não achou seu nome? Fale com a coordenação para incluir você.</p></div>`, c => {
    const lista = c.querySelector("#nomesEu");
    const liga = () => $$("[data-nome]", lista).forEach(b => b.onclick = () => { S.eu = b.dataset.nome; lsSet(chaveEu(), S.eu); fecharFolha(); vibrar(12); toast(`Olá, ${primeiroNome(S.eu)}! Agora o app mostra as suas escalas.`); render(); lembretes(); });
    liga();
    c.querySelector("#buscaEu").oninput = ev => { const q = norm(ev.target.value); lista.innerHTML = nomes.filter(n => norm(n).includes(q)).map(linha).join("") || '<p class="nota">Nenhum nome encontrado.</p>'; liga(); };
    const l = c.querySelector("#limpaEu"); if (l) l.onclick = () => { S.eu = ""; lsSet(chaveEu(), null); fecharFolha(); render(); };
  });
}

/* ---------- ESCALA ---------- */
function listaFiltrada() {
  let lista = escalaOrdenada();
  if (S.filtro === "chamada") { const ids = new Set(semChamada().map(e => e.id)); lista = lista.filter(e => ids.has(e.id)).reverse(); }
  else if (S.filtro === "anteriores") lista = lista.filter(terminou).reverse();
  else lista = lista.filter(e => !terminou(e));
  if (S.filtro === "minhas") lista = lista.filter(e => (e.funcoes || []).some(souEu));
  if (S.filtro === "incompletas") lista = lista.filter(incompleta);
  if (S.local === "matriz") lista = lista.filter(e => norm(e.comunidade || MATRIZ) === norm(MATRIZ));
  else if (S.local !== "todos") lista = lista.filter(e => norm(e.comunidade) === norm(S.local));
  return lista;
}
function calendario() {
  const [y, m] = S.mesCal.split("-").map(Number), ini = new Date(y, m - 1, 1), h = hoje();
  const primeiro = new Date(ini); primeiro.setDate(1 - ini.getDay());
  const porDia = {}; escalaOrdenada().forEach(e => (porDia[e.data] = porDia[e.data] || []).push(e));
  let cel = DIAS_C.map(d => `<span class="sem">${d.slice(0, 1)}</span>`).join("");
  for (let i = 0; i < 42; i++) {
    const d = new Date(primeiro); d.setDate(primeiro.getDate() + i); const s = ymd(d);
    if (i >= 35 && d.getMonth() !== m - 1) break;
    const lista = porDia[s] || [];
    const pts = lista.slice(0, 4).map(e => { const L = liturgiaDe(e); return (e.funcoes || []).some(souEu) ? '<i class="eu"></i>' : S.admin && incompleta(e) && !terminou(e) ? '<i class="falta"></i>' : `<i style="--lit:${L.hex}"></i>`; }).join("");
    cel += `<button type="button" class="${d.getMonth() !== m - 1 ? "fora" : ""} ${s === h ? "hoje" : ""}" data-dia="${s}" aria-pressed="${s === S.diaSel}" aria-label="${esc(dataLonga(s))}: ${lista.length} celebrações">${d.getDate()}<span class="pts">${pts}</span></button>`;
  }
  const doDia = escalaOrdenada().filter(e => e.data === S.diaSel);
  return `<section class="cartao"><div class="cal-cab"><button class="icone-btn" style="color:var(--tinta);border-color:var(--linha);background:var(--papel)" type="button" data-mes="-1" aria-label="Mês anterior">${IC.voltar}</button>
      <h3>${MESES_L[m - 1]} de ${y}</h3><button class="icone-btn" style="color:var(--tinta);border-color:var(--linha);background:var(--papel)" type="button" data-mes="1" aria-label="Próximo mês">${IC.seta}</button></div>
    <div class="cal">${cel}</div>
    <div class="chips" style="margin-top:10px;gap:14px"><span class="nota" style="display:flex;align-items:center;gap:5px"><span class="pinta" style="--lit:var(--talha-viva);width:8px;height:8px"></span>Você serve</span>${S.admin ? '<span class="nota" style="display:flex;align-items:center;gap:5px"><span class="pinta" style="background:transparent;box-shadow:inset 0 0 0 1.5px var(--aviso);width:8px;height:8px"></span>Falta servidor</span>' : ""}<span class="nota">As outras bolinhas têm a cor litúrgica.</span></div></section>
    <div class="lista">${doDia.length ? grupoPorDia(doDia) : `<div class="vazio"><b>${esc(rotuloDia(S.diaSel))}</b>Nenhuma celebração na escala neste dia.${podeEditar() ? `<div style="margin-top:10px"><button class="btn sm primario" type="button" id="novaNoDia">${IC.mais} Criar missa neste dia</button></div>` : ""}</div>`}</div>`;
}
VISTAS.escala = () => {
  if (!["todos", "matriz", ...COMUNIDADES].includes(S.local)) S.local = "todos";
  const filtros = [["proximas", "Próximas"], ["anteriores", "Anteriores"], ...(S.eu ? [["minhas", "Minhas"]] : []), ...(S.admin ? [["incompletas", "A completar"], ["chamada", "Sem chamada"]] : [])];
  if (!filtros.some(f => f[0] === S.filtro)) S.filtro = "proximas";
  const lista = listaFiltrada();
  const nIncomp = S.admin ? proximas().filter(incompleta).length : 0, nCham = S.admin ? semChamada().length : 0;
  const corpo = S.vistaEscala === "calendario" ? calendario()
    : `<div class="lista">${!S.pronto ? '<div class="vazio"><b>Carregando…</b></div>' : lista.length ? grupoPorDia(lista) : `<div class="vazio"><b>Nada por aqui</b>${S.filtro === "anteriores" ? "Ainda não há celebrações anteriores registradas." : S.filtro === "minhas" ? "Você não está em nenhuma escala próxima." : S.filtro === "incompletas" ? "Todas as próximas missas já têm servidores. 🙌" : podeEditar() ? "Crie a primeira missa com “Nova” ou “Gerar mês”." : "A coordenação ainda não publicou a escala."}</div>`}</div>`;
  const segEsc = `<div class="seg" role="group" aria-label="Seção" style="align-self:flex-start"><button type="button" data-sece="missas" aria-pressed="${S.secaoEscala !== "agenda"}">Missas</button><button type="button" data-sece="agenda" aria-pressed="${S.secaoEscala === "agenda"}">Agenda do grupo</button></div>`;
  if (S.secaoEscala === "agenda") return `<div class="vista">${segEsc}<div class="cab"><h2>Agenda</h2></div>${vAgenda()}</div>`;
  return `<div class="vista">
    ${segEsc}
    <div class="cab"><h2>Escala</h2>${podeEditar() ? `<div class="cab-acoes"><button class="btn sm" type="button" id="gerar">${IC.gerar} Gerar mês</button><button class="btn sm primario" type="button" id="nova">${IC.mais} Nova</button></div>` : ""}</div>
    ${podeEditar() && nIncomp ? `<button class="btn ouro" type="button" id="auto">${IC.auto} Preencher a escala automaticamente</button>` : ""}
    <div class="cab" style="align-items:center"><div class="seg" role="group" aria-label="Modo de ver"><button type="button" data-vista="lista" aria-pressed="${S.vistaEscala === "lista"}">Lista</button><button type="button" data-vista="calendario" aria-pressed="${S.vistaEscala === "calendario"}">Calendário</button></div>
      ${proximas().some(e => e.data <= addDays(hoje(), 7)) ? `<button class="btn sm leve" type="button" id="partSemana">${IC.whats} Escala da semana</button>` : ""}</div>
    ${S.vistaEscala === "lista" ? `<div class="chips rola" role="group" aria-label="Filtro">${filtros.map(([k, l]) => `<button class="chip" type="button" data-f="${k}" aria-pressed="${S.filtro === k}">${l}${k === "incompletas" && nIncomp ? ` <span class="n">${nIncomp}</span>` : ""}${k === "chamada" && nCham ? ` <span class="n">${nCham}</span>` : ""}</button>`).join("")}</div>` : ""}
    <label class="campo" style="font-weight:600">Local<select id="locSel">${[["todos", "Matriz e todas as comunidades"], ["matriz", "Só a Matriz"], ...COMUNIDADES.map(c => [c, c])].map(([k, l]) => `<option value="${esc(k)}" ${S.local === k ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>
    ${corpo}</div>`;
};
LIGAR.escala = root => {
  $$("[data-sece]", root).forEach(b => b.onclick = () => { S.secaoEscala = b.dataset.sece; S.animar = true; render(); });
  if (S.secaoEscala === "agenda") return ligarAgenda(root);
  const n = $("#nova", root); if (n) n.onclick = () => formEscala();
  const g = $("#gerar", root); if (g) g.onclick = gerarMes;
  const au = $("#auto", root); if (au) au.onclick = preencherAuto;
  const ps = $("#partSemana", root); if (ps) ps.onclick = () => partilhar(msgSemana());
  $("#locSel", root).onchange = e => { S.local = e.target.value; lsSet("local", S.local); render(); };
  $$("[data-f]", root).forEach(b => b.onclick = () => { S.filtro = b.dataset.f; render(); });
  $$("[data-vista]", root).forEach(b => b.onclick = () => { S.vistaEscala = b.dataset.vista; lsSet("vista", S.vistaEscala); S.animar = true; render(); });
  $$("[data-mes]", root).forEach(b => b.onclick = () => {
    const [y, m] = S.mesCal.split("-").map(Number), d = new Date(y, m - 1 + Number(b.dataset.mes), 1); S.mesCal = ymd(d).slice(0, 7);
    if (S.diaSel.slice(0, 7) !== S.mesCal) { const pri = escalaOrdenada().find(e => e.data.slice(0, 7) === S.mesCal && e.data >= hoje()) || escalaOrdenada().find(e => e.data.slice(0, 7) === S.mesCal); S.diaSel = pri ? pri.data : S.mesCal + "-01"; }
    render();
  });
  $$("[data-dia]", root).forEach(b => b.onclick = () => { S.diaSel = b.dataset.dia; if (S.diaSel.slice(0, 7) !== S.mesCal) S.mesCal = S.diaSel.slice(0, 7); vibrar(5); render(); });
  const nd = $("#novaNoDia", root); if (nd) nd.onclick = () => formEscala(null, S.diaSel);
};

/* ---------- Escolher quem serve (com sugestões pela disponibilidade) ---------- */
/* Nota de 0 a 3+ para alguém servir nesta missa e função, só pela disponibilidade e pelo tipo */
function avaliar(m, e, funcao) {
  const dw = parse(e.data).getDay(), raiz = RAIZ_DIA[dw], horaN = e.hora ? Number(e.hora.slice(0, 2)) : null;
  const disp = norm(m.disponibilidade || "");
  let nota = 1, motivo = "Sem disponibilidade cadastrada", classe = "";
  if (disp) {
    const partes = disp.split(/[;·]/).filter(p => p.includes(raiz));
    if (partes.length || disp.includes(raiz)) {
      const horas = partes.flatMap(p => [...p.matchAll(/(\d{1,2})\s*h/g)].map(x => Number(x[1])));
      if (horaN != null && horas.length) {
        if (horas.includes(horaN)) { nota = 3; motivo = `Disponível ${DIAS_C[dw]} ${horaN}h`; classe = "bom"; }
        else { nota = 1.5; motivo = `Prefere ${DIAS_C[dw]} ${[...new Set(horas)].map(x => x + "h").join(", ")}`; }
      } else { nota = 2.5; motivo = `Disponível ${DIAS[dw]}`; classe = "bom"; }
    } else { nota = 0; motivo = `Não costuma servir ${dw === 0 || dw === 6 ? "no" : "na"} ${DIAS[dw]}`; classe = "ruim"; }
  }
  const cer = /^Cerimoni/.test(funcao);
  if (cer && m.tipo === "Cerimoniário") nota += .6;
  if (cer && m.tipo === "Coroinha") nota -= .4;
  if (funcao === "Acólito" && m.tipo === "Acólito") nota += .5;
  if (e.comunidade && norm(e.comunidade) !== norm(MATRIZ) && norm(m.comunidade).includes(norm(e.comunidade))) { nota += .8; motivo += " · da comunidade"; }
  if (norm(e.comunidade || MATRIZ) === norm(MATRIZ) && /nao serve (mais )?na matriz/.test(norm(m.obs))) { nota = -1; motivo = "Não serve na Matriz"; classe = "ruim"; }
  return { nota, motivo, classe };
}
function sugestoes(e, idx) {
  const funcao = e.funcoes[idx].funcao;
  return S.membros.filter(m => m.ativo !== false).map(m => {
    let { nota, motivo, classe } = avaliar(m, e, funcao);
    const noMes = servicosNoMes(m.id, e.data.slice(0, 7));
    if (S.escala.some(x => x.id !== e.id && x.data === e.data && (x.funcoes || []).some(f => f.membroId === m.id))) { nota -= 2; motivo = "Já está escalado neste dia"; classe = "ruim"; }
    if (e.funcoes.some((f, j) => j !== idx && f.membroId === m.id)) { nota -= 5; motivo = "Já está nesta missa"; classe = "ruim"; }
    return { m, nota: nota - noMes * .15, motivo, classe, noMes };
  }).sort((a, b) => b.nota - a.nota || a.m.nome.localeCompare(b.m.nome, "pt"));
}
/* Preenche as vagas vazias com rodízio justo: quem tem disponibilidade e serviu menos no período */
function planoAuto(lista) {
  const conta = {}, noDia = {}, plano = [];
  const ativos = S.membros.filter(m => m.ativo !== false);
  const ini = lista.length ? lista[0].data : hoje(), fim = lista.length ? lista[lista.length - 1].data : hoje();
  S.escala.forEach(e => { if (e.data < ini || e.data > fim) return; (e.funcoes || []).forEach(f => { if (!f.membroId) return; conta[f.membroId] = (conta[f.membroId] || 0) + 1; (noDia[e.data] = noDia[e.data] || new Set()).add(f.membroId); }); });
  for (const e of lista) {
    const funcoes = e.funcoes.map(f => ({ ...f }));
    let mudou = false;
    funcoes.forEach((f, i) => {
      if (f.nome) return;
      const dia = noDia[e.data] = noDia[e.data] || new Set();
      const cand = ativos.filter(m => !dia.has(m.id)).map(m => ({ m, ...avaliar(m, e, f.funcao) })).filter(x => x.nota >= 2.4)
        .map(x => ({ ...x, pts: x.nota - (conta[x.m.id] || 0) * .8 })).sort((a, b) => b.pts - a.pts || a.m.nome.localeCompare(b.m.nome, "pt"));
      if (!cand.length) return;
      const m = cand[0].m; funcoes[i] = { funcao: f.funcao, membroId: m.id, nome: m.nome };
      dia.add(m.id); conta[m.id] = (conta[m.id] || 0) + 1; mudou = true;
    });
    if (mudou) plano.push({ e, funcoes });
  }
  return plano;
}
function preencherAuto() {
  if (!podeEditar()) return;
  const periodos = [["14", "Próximos 14 dias", addDays(hoje(), 14)], ["30", "Próximos 30 dias", addDays(hoje(), 30)], ["60", "Próximos 60 dias", addDays(hoje(), 60)]];
  abrirFolha("Preencher automaticamente", `<div class="form">
    <p class="meta">O app escolhe quem serve nas vagas vazias pela disponibilidade de cada um, fazendo rodízio: quem serviu menos entra primeiro. Ninguém fica em duas missas no mesmo dia. As vagas já preenchidas não mudam.</p>
    <div class="chips" id="per">${periodos.map(([k, l], i) => `<button type="button" class="chip" data-per="${k}" aria-pressed="${i === 0}">${l}</button>`).join("")}</div>
    <div class="cartao liso" id="prevAuto"></div>
    <button class="btn ouro" type="button" id="okAuto">Preencher</button></div>`, c => {
    let fim = periodos[0][2], plano = [];
    const calcula = () => {
      const lista = proximas().filter(e => e.data <= fim && incompleta(e) && norm(e.comunidade || MATRIZ) === norm(MATRIZ));
      plano = planoAuto(lista);
      const vagas = lista.reduce((s, e) => s + e.funcoes.filter(f => !f.nome).length, 0);
      const preenche = plano.reduce((s, p) => s + p.funcoes.filter((f, i) => f.nome && !p.e.funcoes[i].nome).length, 0);
      const usados = new Set(plano.flatMap(p => p.funcoes.filter((f, i) => !p.e.funcoes[i].nome && f.membroId).map(f => f.membroId)));
      c.querySelector("#prevAuto").innerHTML = vagas ? `<b>${preenche} de ${vagas} vagas</b> serão preenchidas, com ${usados.size} pessoas diferentes.<div class="nota">${vagas - preenche ? `${vagas - preenche} vagas ficam vazias por falta de alguém disponível naquele horário.` : "Todas as vagas do período ficam preenchidas."} Depois você ainda pode trocar qualquer nome tocando na vaga.</div>` : "Não há vagas vazias neste período.";
      const ok = c.querySelector("#okAuto"); ok.disabled = !preenche; ok.textContent = preenche ? `Preencher ${preenche} vagas` : "Preencher";
    };
    $$("[data-per]", c).forEach(b => b.onclick = () => { fim = periodos.find(p => p[0] === b.dataset.per)[2]; $$("[data-per]", c).forEach(x => x.setAttribute("aria-pressed", x === b)); calcula(); });
    calcula();
    c.querySelector("#okAuto").onclick = async () => {
      const antes = plano.map(p => ({ op: "set", col: "escala", id: p.e.id, doc: semId(p.e) }));
      if (await lote(plano.map(p => ({ op: "set", col: "escala", id: p.e.id, doc: { ...semId(p.e), funcoes: p.funcoes } })))) {
        fecharFolha(); vibrar(20); confete();
        toast("Escala preenchida. Confira os nomes.", { rotulo: "Desfazer", fn: () => lote(antes) });
        irPara("escala", { filtro: "proximas", vistaEscala: "lista" });
      }
    };
  });
}
function escolherServidor(e, idx, troca) {
  if (!e || !podeEditar()) return;
  const f = e.funcoes[idx], lista = sugestoes(e, idx);
  const linha = s => `<button type="button" class="opcao" data-pessoa="${s.m.id}" aria-pressed="${s.m.id === f.membroId}"><span class="avatar ${classeTipo(s.m.tipo)}">${esc(iniciais(s.m.nome))}</span><span class="txt"><span class="nm">${esc(s.m.nome)}</span><span class="porque ${s.classe}">${esc(s.motivo)} · ${s.noMes}× no mês</span></span><span class="pilula ${classeTipo(s.m.tipo)}">${esc(s.m.tipo || "")}</span></button>`;
  const bons = lista.filter(s => s.nota >= 2.4), resto = lista.filter(s => s.nota < 2.4);
  abrirFolha(`${f.funcao} · ${dataCurta(e.data)} ${H(e.hora)}`, `<div class="form">
    ${troca && f.nome ? `<div class="faixa ouro">${IC.gerar}<div><b>Pedido de troca de ${esc(f.nome)}.</b> Escolha quem vai no lugar. O app oferece mandar o aviso para a pessoa.</div></div>` : ""}
    <p class="meta">${esc(e.celebracao || "Santa Missa")} · ${esc(ondeTexto(e))}. As sugestões seguem a disponibilidade de cada um e quem serviu menos no mês.</p>
    <div class="busca">${IC.busca}<input type="search" id="buscaP" placeholder="Buscar pelo nome" autocomplete="off"></div>
    <div id="listaP" class="lista" style="gap:2px">
      ${bons.length ? `<span class="rotulo">Sugeridos</span>${bons.map(linha).join("")}` : ""}
      ${resto.length ? `<span class="rotulo" style="margin-top:8px">Todos</span>${resto.map(linha).join("")}` : ""}
      ${lista.length ? "" : '<p class="nota">Cadastre os membros na aba Membros para escolher aqui.</p>'}
    </div>
    <div class="dois"><button class="btn" type="button" id="livre">Digitar outro nome</button>${f.nome ? '<button class="btn perigo" type="button" id="tirar">Deixar vazio</button>' : ""}</div></div>`, c => {
    const salvarVaga = async (novo, aviso) => {
      const antes = JSON.parse(JSON.stringify(e.funcoes));
      const funcoes = e.funcoes.map((x, j) => j === idx ? novo : x);
      if (await gravar("escala", e.id, { ...semId(e), funcoes })) {
        fecharFolha(); vibrar(12);
        const m = novo.membroId && membroPorId(novo.membroId), tel = m && (fone(m.telefone) || fone(m.telResponsavel));
        if (troca && m) toast(aviso, { rotulo: "Avisar no WhatsApp", fn: () => window.open(linkWhats(msgPessoal(e, novo), tel), "_blank", "noopener") });
        else toast(aviso, { rotulo: "Desfazer", fn: () => gravar("escala", e.id, { ...semId(e), funcoes: antes }) });
      }
    };
    const liga = () => $$("[data-pessoa]", c).forEach(b => b.onclick = () => { const m = membroPorId(b.dataset.pessoa); salvarVaga({ funcao: f.funcao, membroId: m.id, nome: m.nome }, `${m.nome}: ${f.funcao}.`); });
    liga();
    c.querySelector("#buscaP").oninput = ev => { const q = norm(ev.target.value); c.querySelector("#listaP").innerHTML = lista.filter(s => norm(s.m.nome).includes(q)).map(linha).join("") || '<p class="nota">Ninguém com esse nome.</p>'; liga(); };
    c.querySelector("#livre").onclick = () => {
      c.innerHTML = `<form class="form" id="fl"><label class="campo">Nome de quem vai servir<input type="text" id="nomeLivre" value="${esc(f.membroId ? "" : f.nome || "")}" placeholder="Ex.: Padre Tiago, visitante"></label><button class="btn primario" type="submit">Salvar</button></form>`;
      c.querySelector("#nomeLivre").focus();
      c.querySelector("#fl").onsubmit = ev => { ev.preventDefault(); const nome = c.querySelector("#nomeLivre").value.trim(); if (!nome) return; salvarVaga({ funcao: f.funcao, nome }, `${nome}: ${f.funcao}.`); };
    };
    const t = c.querySelector("#tirar"); if (t) t.onclick = () => salvarVaga({ funcao: f.funcao }, `${f.funcao} ficou sem ninguém.`);
  });
}

/* ---------- Nova missa / editar ---------- */
function formEscala(e, diaInicial) {
  if (!podeEditar()) return;
  const base = hoje() > inicioEscala() ? hoje() : inicioEscala();
  let ed = e;
  if (!ed) { const d = diaInicial || base, h0 = horariosDoDia(d)[0] || { hora: "19:00", celebracao: "Santa Missa" }; ed = { data: d, hora: h0.hora, celebracao: h0.celebracao, comunidade: MATRIZ, obs: OBS_PADRAO, funcoes: funcoesPadrao() }; }
  const naMatriz = norm(ed.comunidade || MATRIZ) === norm(MATRIZ);
  const dias = Array.from({ length: 14 }, (_, i) => addDays(base, i));
  const ativos = S.membros.filter(m => m.ativo !== false).sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  const linhaFn = (f, i) => `<div class="linha-fn" data-i="${i}">
     <select aria-label="Função">${[...new Set([...TODAS_FUNCOES, f.funcao].filter(Boolean))].map(x => `<option ${x === f.funcao ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>
     <select aria-label="Pessoa"><option value="">— a definir —</option>${ativos.map(m => `<option value="${m.id}" ${m.id === f.membroId ? "selected" : ""}>${esc(m.nome)}</option>`).join("")}${f.nome && !f.membroId ? `<option value="txt:${esc(f.nome)}" selected>${esc(f.nome)}</option>` : ""}</select>
     <button type="button" class="x" aria-label="Remover função">×</button></div>`;
  abrirFolha(e ? "Editar missa" : "Nova missa", `<form class="form" id="fe">
    <div class="campo"><span>Local</span>
      <div class="chips" id="locais"><button type="button" class="chip" data-l="m" aria-pressed="${naMatriz}">Matriz</button><button type="button" class="chip" data-l="c" aria-pressed="${!naMatriz}">Comunidade</button></div>
      <select id="e_com" ${naMatriz ? "hidden" : ""} aria-label="Comunidade"><option value="">— escolha a comunidade —</option>${[...new Set([...COMUNIDADES, naMatriz ? "" : ed.comunidade].filter(Boolean))].map(c => `<option ${!naMatriz && c === ed.comunidade ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
    <div class="campo"><span>Data</span>
      <div class="chips rola" id="dias">${dias.map(s => `<button type="button" class="chip" data-d="${s}" aria-pressed="${s === ed.data}">${s === hoje() ? "Hoje" : s === addDays(hoje(), 1) ? "Amanhã" : DIAS_C[parse(s).getDay()] + " " + parse(s).getDate() + "/" + (parse(s).getMonth() + 1)}</button>`).join("")}</div>
      <label class="nota" style="display:flex;gap:8px;align-items:center;font-weight:500">Outra data: ${campoData("e_data_br", ed.data)}</label><input type="hidden" id="e_data" value="${esc(ed.data)}">
      <div class="meta" id="dataTxt"></div></div>
    <div class="campo"><span>Horário</span>
      <div class="chips" id="horas">${HORAS.map(h => `<button type="button" class="chip hora" data-h="${h}">${H(h)}</button>`).join("")}<button type="button" class="chip" id="outroH">Outro horário</button></div>
      <input type="time" id="e_hora" value="${esc(ed.hora || "")}"><div class="nota" id="horaTxt"></div></div>
    <label class="campo">Celebração<input type="text" id="e_cel" value="${esc(ed.celebracao || "")}" placeholder="Santa Missa, Adoração, Casamento…"></label>
    <fieldset><legend>Funções e servidores</legend>
      <div class="seg" role="group" aria-label="Tipo de missa" style="align-self:flex-start"><button type="button" data-tipo="comum" aria-pressed="${!ehSolene(ed)}">Missa comum</button><button type="button" data-tipo="solene" aria-pressed="${ehSolene(ed)}">Missa solene</button></div>
      <span class="nota" id="tipoTxt">${ehSolene(ed) ? "Cerimoniário 1 e 2, Turíbulo, Naveta, Credência, Sineteiro e Acólito." : "Cerimoniário e Credência."}</span>
      <div id="fns" style="display:flex;flex-direction:column;gap:8px">${(ed.funcoes || []).map(linhaFn).join("")}</div>
      <button type="button" class="btn sm" id="addFn">${IC.mais} Adicionar função</button>
      ${ativos.length ? "" : '<p class="nota">Cadastre os membros na aba Membros para escolhê-los aqui.</p>'}</fieldset>
    <label class="campo">Observação<input type="text" id="e_obs" value="${esc(ed.obs || "")}" placeholder="Ex.: túnica vermelha, ensaio às 7h"></label>
    <button class="btn primario" type="submit">Salvar missa</button>
    ${e ? `<button class="btn perigo" type="button" id="delE">Excluir esta missa</button><div id="cfE"></div>` : ""}</form>`, body => {
    const fns = body.querySelector("#fns");
    const liga = () => fns.querySelectorAll(".x").forEach(x => x.onclick = () => x.parentElement.remove());
    liga();
    // Troca entre missa comum e solene mantendo quem já estava escolhido
    $$("[data-tipo]", body).forEach(b => b.onclick = () => {
      const solene = b.dataset.tipo === "solene";
      $$("[data-tipo]", body).forEach(x => x.setAttribute("aria-pressed", x === b));
      body.querySelector("#tipoTxt").textContent = solene ? "Cerimoniário 1 e 2, Turíbulo, Naveta, Credência, Sineteiro e Acólito." : "Cerimoniário e Credência.";
      const atuais = [...fns.querySelectorAll(".linha-fn")].map(r => { const [s1, s2] = r.querySelectorAll("select"); return { funcao: s1.value, v: s2.value }; });
      const pega = nomes => { const i = atuais.findIndex(a => nomes.includes(a.funcao) && a.v); return i < 0 ? "" : atuais.splice(i, 1)[0].v; };
      const novas = (solene ? FUNCOES_SOLENE : FUNCOES).map(fn => ({ funcao: fn, v: pega(/^Cerimoni/.test(fn) ? ["Cerimoniário", "Cerimoniário 1", "Cerimoniário 2"] : [fn]) }));
      fns.innerHTML = novas.map((n, i) => { const m = membroPorId(n.v); return linhaFn(m ? { funcao: n.funcao, membroId: m.id, nome: m.nome } : n.v.startsWith("txt:") ? { funcao: n.funcao, nome: n.v.slice(4) } : { funcao: n.funcao }, i); }).join("");
      liga(); vibrar(6);
    });
    const dIn = body.querySelector("#e_data"), hIn = body.querySelector("#e_hora"), cel = body.querySelector("#e_cel"), comIn = body.querySelector("#e_com");
    let matriz = naMatriz, livre = naMatriz && !!e && !horariosDoDia(ed.data).some(x => x.hora === ed.hora);
    // Na Matriz só os horários fixos daquele dia ficam clicáveis; nas comunidades o horário é livre
    const sinc = () => {
      body.querySelectorAll("#locais .chip").forEach(c => c.setAttribute("aria-pressed", (c.dataset.l === "m") === matriz));
      comIn.hidden = matriz; body.querySelector("#horas").hidden = !matriz; hIn.hidden = matriz && !livre;
      body.querySelector("#outroH").setAttribute("aria-pressed", livre);
      body.querySelectorAll("#dias .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.d === dIn.value));
      const L = dIn.value ? Liturgia.missa(dIn.value, hIn.value) : null;
      body.querySelector("#dataTxt").textContent = dIn.value ? cap(dataLonga(dIn.value)) + (L ? " · cor litúrgica: " + L.corNome + (L.celebracao ? " (" + L.celebracao + ")" : "") : "") : "";
      const brIn = body.querySelector("#e_data_br"); if (document.activeElement !== brIn) brIn.value = br(dIn.value);
      if (!matriz) { body.querySelector("#horaTxt").textContent = ""; return; }
      const hs = dIn.value ? horariosDoDia(dIn.value) : [];
      if (!livre && hs.length && !hs.some(x => x.hora === hIn.value)) hIn.value = hs[0].hora;
      body.querySelectorAll("#horas .hora").forEach(c => { const ok = hs.some(x => x.hora === c.dataset.h); c.disabled = !ok; c.setAttribute("aria-pressed", !livre && ok && c.dataset.h === hIn.value); });
      const h = hs.find(x => x.hora === hIn.value);
      body.querySelector("#horaTxt").textContent = livre ? "Horário fora dos fixos da Matriz. Escolha a hora acima." : h ? h.celebracao : hs.length ? "" : "A Matriz não tem celebração fixa neste dia. Use “Outro horário”.";
      if (h && (!e || e.data !== dIn.value || e.hora !== hIn.value)) cel.value = h.celebracao;
    };
    body.querySelectorAll("#locais .chip").forEach(b => b.onclick = () => { matriz = b.dataset.l === "m"; sinc(); if (!matriz) comIn.focus(); });
    body.querySelectorAll("#dias .chip").forEach(b => b.onclick = () => { dIn.value = b.dataset.d; sinc(); });
    body.querySelectorAll("#horas .hora").forEach(b => b.onclick = () => { livre = false; hIn.value = b.dataset.h; sinc(); });
    body.querySelector("#outroH").onclick = () => { livre = !livre; sinc(); if (livre) hIn.focus(); };
    body.querySelector("#e_data_br").addEventListener("input", ev => { const s = iso(ev.target.value); if (s) { dIn.value = s; sinc(); } });
    hIn.addEventListener("change", sinc);
    sinc();
    body.querySelector("#addFn").onclick = () => { fns.insertAdjacentHTML("beforeend", linhaFn({ funcao: "Credência" }, Date.now())); liga(); };
    const del = body.querySelector("#delE");
    if (del) del.onclick = () => confirmarEm(body.querySelector("#cfE"), "Excluir esta missa da escala?", "Excluir", async () => {
      const copia = semId(e);
      if (await apagar("escala", e.id)) { fecharFolha(); toast("Missa excluída.", { rotulo: "Desfazer", fn: () => gravar("escala", e.id, copia) }); }
    });
    body.querySelector("#fe").onsubmit = async ev => {
      ev.preventDefault();
      const funcoes = [...fns.querySelectorAll(".linha-fn")].map(r => {
        const [s1, s2] = r.querySelectorAll("select"), v = s2.value;
        if (v.startsWith("txt:")) return { funcao: s1.value, nome: v.slice(4) };
        const m = membroPorId(v); return m ? { funcao: s1.value, membroId: m.id, nome: m.nome } : { funcao: s1.value };
      });
      const doc = { data: dIn.value, hora: hIn.value, celebracao: cel.value.trim() || "Santa Missa", comunidade: matriz ? MATRIZ : comIn.value.trim(), obs: body.querySelector("#e_obs").value.trim(), funcoes, ...(e && e.presenca ? { presenca: e.presenca } : {}) };
      if (!doc.data) { toast("Escolha a data."); return; }
      if (!matriz && !doc.comunidade) { toast("Escolha a comunidade."); comIn.focus(); return; }
      if (!doc.hora) { toast("Escolha o horário."); return; }
      const id = e ? e.id : S.loja.novoId();
      if (await gravar("escala", id, doc)) { fecharFolha(); vibrar(12); toast(e ? "Missa atualizada." : "Missa adicionada à escala."); if (!e) { S.diaSel = doc.data; S.mesCal = doc.data.slice(0, 7); } }
    };
  });
}
function celebracoesDoMes(mes, incluirBencao) {
  const [y, m] = mes.split("-").map(Number), out = [];
  for (let d = new Date(y, m - 1, 1); d.getMonth() === m - 1; d.setDate(d.getDate() + 1)) {
    const s = ymd(d); if (s < hoje() || s < inicioEscala()) continue;
    horariosDoDia(s).forEach(h => {
      if (!incluirBencao && /Bênção|Adoração/.test(h.celebracao)) return;
      if (!S.escala.some(x => x.data === s && x.hora === h.hora && norm(x.comunidade || MATRIZ) === norm(MATRIZ))) out.push({ data: s, ...h });
    });
  }
  return out;
}
function gerarMes() {
  let prox = new Date(); prox.setDate(1); if (new Date().getDate() > 20) prox.setMonth(prox.getMonth() + 1);
  if (ymd(prox).slice(0, 7) < inicioEscala().slice(0, 7)) prox = parse(inicioEscala().slice(0, 7) + "-01");
  const opcoes = Array.from({ length: 13 }, (_, i) => { const d = new Date(prox.getFullYear(), prox.getMonth() + i, 1); return [ymd(d).slice(0, 7), MESES_L[d.getMonth()] + " de " + d.getFullYear()]; });
  abrirFolha("Gerar escala do mês", `<form class="form" id="fg">
    <p class="meta">Cria as celebrações da Matriz pelos horários fixos, com Cerimoniário e Credência. Depois é só tocar em cada vaga para escolher quem serve. Datas passadas e missas já criadas ficam como estão.</p>
    <label class="campo">Mês<select id="g_mes">${opcoes.map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select></label>
    <label style="display:flex;gap:10px;align-items:center;font-weight:600;font-size:14px"><input type="checkbox" id="g_ben" checked style="width:20px;min-height:20px"> Incluir Confissão, Adoração e Bênção do Santíssimo</label>
    <div class="cartao liso" id="g_prev"></div>
    <button class="btn primario" type="submit" id="g_ok">Criar</button></form>`, body => {
    const mes = body.querySelector("#g_mes"), ben = body.querySelector("#g_ben"), prev = body.querySelector("#g_prev"), ok = body.querySelector("#g_ok");
    const atualiza = () => {
      const l = celebracoesDoMes(mes.value, ben.checked);
      prev.innerHTML = l.length ? `<b>${l.length} celebrações</b> serão criadas<div class="nota">${l.filter(x => parse(x.data).getDay() === 0).length} aos domingos · ${l.filter(x => /Famílias/.test(x.celebracao)).length} com as Famílias · a partir de ${esc(br(l[0].data))}</div>` : "Nada a criar neste mês: já está tudo na escala ou as datas já passaram.";
      ok.textContent = l.length ? `Criar ${l.length} celebrações` : "Criar"; ok.disabled = !l.length;
    };
    mes.onchange = atualiza; ben.onchange = atualiza; atualiza();
    body.querySelector("#fg").onsubmit = async ev => {
      ev.preventDefault();
      const l = celebracoesDoMes(mes.value, ben.checked); ok.disabled = true; ok.textContent = "Criando…";
      const ops = l.map(c => ({ op: "set", col: "escala", id: S.loja.novoId(), doc: { data: c.data, hora: c.hora, celebracao: c.celebracao, comunidade: MATRIZ, obs: OBS_PADRAO, funcoes: funcoesPadrao() } }));
      if (await lote(ops)) { fecharFolha(); vibrar(20); toast(`${l.length} celebrações criadas. Agora toque nas vagas para escolher quem serve.`); S.filtro = "incompletas"; irPara("escala", { vistaEscala: "lista" }); }
      else { ok.disabled = false; ok.textContent = "Tentar de novo"; }
    };
  });
}

/* ---------- MEMBROS ---------- */
const segMembros = () => `<div class="seg" role="group" aria-label="Seção" style="align-self:flex-start"><button type="button" data-secm="membros" aria-pressed="${!["reunioes", "relatorio", "inscricoes"].includes(S.secaoMembros)}">Membros</button><button type="button" data-secm="reunioes" aria-pressed="${S.secaoMembros === "reunioes"}">Reuniões</button><button type="button" data-secm="relatorio" aria-pressed="${S.secaoMembros === "relatorio"}">Relatório</button>${S.modo === "firebase" ? `<button type="button" data-secm="inscricoes" aria-pressed="${S.secaoMembros === "inscricoes"}">Inscrições${S.fichas.filter(f => f.status === "pendente").length ? " · " + S.fichas.filter(f => f.status === "pendente").length : ""}</button>` : ""}</div>`;
VISTAS.membros = () => {
  if (S.secaoMembros === "reunioes") return vReunioes();
  if (S.secaoMembros === "relatorio") return vRelatorio();
  if (S.secaoMembros === "inscricoes") return vInscricoes();
  const q = norm(S.busca), mesAtual = hoje().slice(5, 7);
  let lista = S.membros.filter(m => S.filtroTipo === "Todos" ? m.ativo !== false : S.filtroTipo === "Inativos" ? m.ativo === false : S.filtroTipo === "Aniversariantes" ? m.ativo !== false && m.nascimento && m.nascimento.slice(5, 7) === mesAtual : m.tipo === S.filtroTipo && m.ativo !== false);
  if (q) lista = S.membros.filter(m => norm([m.nome, m.comunidade, m.responsavel, m.disponibilidade].join(" ")).includes(q));
  lista.sort((a, b) => S.filtroTipo === "Aniversariantes" && !q ? a.nascimento.slice(8).localeCompare(b.nascimento.slice(8)) : a.nome.localeCompare(b.nome, "pt"));
  const at = S.membros.filter(m => m.ativo !== false), cont = t => at.filter(m => m.tipo === t).length;
  const filtros = [["Todos", at.length], ["Coroinha", cont("Coroinha")], ["Acólito", cont("Acólito")], ["Cerimoniário", cont("Cerimoniário")], ["Aniversariantes", at.filter(m => m.nascimento && m.nascimento.slice(5, 7) === mesAtual).length], ["Inativos", S.membros.length - at.length]];
  return `<div class="vista">
    ${segMembros()}
    <div class="cab"><h2>Membros</h2><div class="cab-acoes"><button class="btn sm" type="button" id="csv">${IC.baixar} Planilha</button><button class="btn sm primario" type="button" id="novoM">${IC.mais} Cadastrar</button></div></div>
    <div class="numeros"><div class="numero"><b>${at.length}</b><span>ativos</span></div><div class="numero"><b>${cont("Coroinha")}</b><span>coroinhas</span></div><div class="numero"><b>${cont("Acólito")}</b><span>acólitos</span></div><div class="numero"><b>${cont("Cerimoniário")}</b><span>cerimoniários</span></div></div>
    <div class="busca">${IC.busca}<input type="search" id="busca" placeholder="Nome, comunidade, responsável ou dia (ex.: sábado)" value="${esc(S.busca)}" autocomplete="off"></div>
    <div class="chips rola" role="group" aria-label="Filtrar">${filtros.map(([t, n]) => `<button class="chip" type="button" data-t="${t}" aria-pressed="${S.filtroTipo === t && !q}">${t === "Todos" || t === "Aniversariantes" || t === "Inativos" ? t : t + "s"} <span class="n">${n}</span></button>`).join("")}</div>
    <div class="lista" id="mlista">${!S.pronto ? '<div class="vazio"><b>Carregando…</b></div>' : lista.length ? lista.map(m => {
      const anivMes = m.nascimento && m.nascimento.slice(5, 7) === mesAtual, i = idade(m.nascimento);
      return `<button type="button" class="cartao pessoa ${m.ativo === false ? "inativa" : ""}" data-membro="${m.id}">
        <span class="avatar ${classeTipo(m.tipo)}">${esc(iniciais(m.nome))}</span>
        <span class="txt"><span class="nm">${esc(m.nome)}${anivMes ? " 🎂" : ""}</span><span class="meta">${[i != null ? i + " anos" : "", m.comunidade].filter(Boolean).map(esc).join(" · ")}</span>${m.disponibilidade ? `<br><span class="nota">${esc(m.disponibilidade.split("·")[0].trim())}</span>` : ""}</span>
        <span class="pilula ${m.ativo === false ? "off" : classeTipo(m.tipo)}">${m.ativo === false ? "Inativo" : esc(m.tipo || "")}</span></button>`;
    }).join("") : `<div class="vazio"><b>${S.membros.length ? "Ninguém encontrado" : "Nenhum membro cadastrado"}</b>${S.membros.length ? "Tente outra busca ou outro filtro." : "Toque em “Cadastrar” para incluir o primeiro acólito ou coroinha."}</div>`}</div>
    <p class="nota">Os dados pessoais desta aba aparecem só para a coordenação.</p></div>`;
};
LIGAR.membros = root => {
  $$("[data-secm]", root).forEach(b => b.onclick = () => { S.secaoMembros = b.dataset.secm; S.animar = true; render(); });
  if (S.secaoMembros === "reunioes") return ligarReunioes(root);
  if (S.secaoMembros === "relatorio") return ligarRelatorio(root);
  if (S.secaoMembros === "inscricoes") return ligarInscricoes(root);
  $("#novoM", root).onclick = () => formMembro();
  $("#csv", root).onclick = exportarCSV;
  const b = $("#busca", root);
  b.oninput = () => { S.busca = b.value; const pos = b.selectionStart; render(); const nb = $("#busca"); nb.focus(); nb.setSelectionRange(pos, pos); };
  $$("[data-t]", root).forEach(x => x.onclick = () => { S.filtroTipo = x.dataset.t; S.busca = ""; render(); });
};
function anoDoMembro(id, y) {
  let pagos = 0, falta = 0; const meses = [];
  for (let i = 1; i <= 12; i++) { const c = S.contrib[`${y}-${String(i).padStart(2, "0")}_${id}`], pago = !!(c && c.pago); meses.push(pago); if (pago) pagos++; else falta += c ? Number(c.valor) : valorMensal(); }
  return { pagos, falta, meses };
}
function detalheMembro(m) {
  if (!m) return;
  const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : "";
  const nasc = m.nascimento ? parse(m.nascimento).toLocaleDateString("pt-BR") + ` (${idade(m.nascimento)} anos)` : "";
  const serv = S.escala.filter(e => (e.funcoes || []).some(f => f.membroId === m.id)), prox = serv.filter(e => !terminou(e)), feitos = serv.length - prox.length;
  const y = hoje().slice(0, 4), ano = anoDoMembro(m.id, y), anivHoje = m.nascimento && m.nascimento.slice(5) === hoje().slice(5);
  const telM = fone(m.telefone), telR = fone(m.telResponsavel);
  const parabens = `Feliz aniversário, ${primeiroNome(m.nome)}! 🎂 Que Deus abençoe sua vida e seu serviço no altar. Um abraço dos Acólitos e Coroinhas São Tarcísio! 🙏`;
  abrirFolha(m.nome, `<div class="form">
    <div style="display:flex;gap:14px;align-items:center"><span class="avatar grande ${classeTipo(m.tipo)}">${esc(iniciais(m.nome))}</span>
      <div style="min-width:0"><div class="chips" style="gap:6px"><span class="pilula ${classeTipo(m.tipo)}">${esc(m.tipo || "")}</span>${m.ativo === false ? '<span class="pilula off">Inativo</span>' : ""}${anivHoje ? '<span class="pilula voce">🎂 Aniversário hoje</span>' : ""}</div>
      <p class="meta" style="margin-top:6px">${feitos} ${feitos === 1 ? "serviço feito" : "serviços feitos"} · ${prox.length} ${prox.length === 1 ? "agendado" : "agendados"}</p>
      ${(() => { const r = presencaReunioes(m.id), p = presencaDe(m.id); return (r.p + r.f + r.j ? `<p class="meta">Reuniões: <b style="color:var(--ok)">${r.p} ${r.p === 1 ? "presença" : "presenças"}</b> · <b style="color:var(--aviso)">${r.f} ${r.f === 1 ? "falta" : "faltas"}</b> · ${r.j} justificada${r.j === 1 ? "" : "s"}</p>` : "") + (p.p + p.f + p.j ? `<p class="meta">Missas: <b style="color:var(--ok)">${p.p} ${p.p === 1 ? "veio" : "vieram"}</b> · <b style="color:var(--aviso)">${p.f} ${p.f === 1 ? "falta" : "faltas"}</b> · ${p.j} justificada${p.j === 1 ? "" : "s"}</p>` : ""); })()}</div></div>
    <div class="chips">
      ${telM ? `<a class="btn sm" target="_blank" rel="noopener" href="${linkWhats(anivHoje ? parabens : "", telM)}">${IC.whats} ${esc(primeiroNome(m.nome))}</a>` : ""}
      ${telR ? `<a class="btn sm" target="_blank" rel="noopener" href="${linkWhats(anivHoje ? parabens : "", telR)}">${IC.whats} Responsável</a>` : ""}
      ${(telR || telM) && !exemplo() ? `<a class="btn sm" href="tel:+${telR || telM}">${IC.telefone} Ligar</a>` : ""}
    </div>
    ${blocoCaminho(m)}
    <div><span class="rotulo">Contribuição ${y} · ${ano.pagos}/12</span><div class="meses" style="margin-top:8px">${ano.meses.map((p, i) => `<span class="mes ${p ? "pago" : i <= new Date().getMonth() ? "aberto" : "futuro"}">${MESES[i].slice(0, 1)}</span>`).join("")}</div></div>
    ${prox.length ? `<div><span class="rotulo">Próximas escalas</span><div class="nota" style="margin-top:6px;display:flex;flex-direction:column;gap:4px">${prox.slice(0, 4).map(e => `<span>${esc(dataCurta(e.data))} ${esc(H(e.hora))} · ${esc((e.funcoes.find(f => f.membroId === m.id) || {}).funcao || "")} · ${esc(e.celebracao || "")}</span>`).join("")}</div></div>` : ""}
    <dl class="ficha">${row("Nome", esc(m.nome))}${row("Nascimento", esc(nasc))}${row("Comunidade", esc(m.comunidade))}${row("Telefone", esc(foneBonito(m.telefone)))}${row("Responsável", esc(m.responsavel ? m.responsavel + (m.parentesco ? ` (${m.parentesco})` : "") : ""))}${row("Tel. responsável", esc(foneBonito(m.telResponsavel)))}${row("Endereço", esc(m.endereco))}${row("Entrou em", esc(m.entrada ? parse(m.entrada).toLocaleDateString("pt-BR") : ""))}${row("Disponibilidade", esc(m.disponibilidade))}${row("Observações", esc(m.obs).replace(/\n/g, "<br>"))}</dl>
    <div class="dois"><button class="btn primario" type="button" id="edM">${IC.editar} Editar</button><button class="btn perigo" type="button" id="delM">Excluir</button></div><div id="cfM"></div></div>`, body => {
    if (anivHoje) setTimeout(confete, 250);
    const pr = body.querySelector("[data-promover]"); if (pr) pr.onclick = () => promover(pr.dataset.promover);
    body.querySelector("#edM").onclick = () => formMembro(m);
    body.querySelector("#delM").onclick = () => confirmarEm(body.querySelector("#cfM"), `Excluir ${m.nome}? Prefira marcar como inativo.`, "Excluir", async () => {
      const copia = semId(m), sit = S.situacao.find(x => x.id === m.id);
      if (await lote([{ op: "del", col: "membros", id: m.id }, { op: "del", col: "situacao", id: m.id }])) {
        fecharFolha(); toast("Cadastro excluído.", { rotulo: "Desfazer", fn: () => lote([{ op: "set", col: "membros", id: m.id, doc: copia }, ...(sit ? [{ op: "set", col: "situacao", id: m.id, doc: semId(sit) }] : [])]) });
      }
    });
  });
}
function formMembro(m) {
  const v = m || { tipo: "Coroinha", ativo: true, entrada: hoje() };
  const locais = [...new Set([MATRIZ, ...COMUNIDADES, v.comunidade].filter(Boolean))];
  const inp = (id, lab, type = "text", ph = "") => type === "date" ? `<label class="campo">${lab}${campoData("m_" + id, v[id])}</label>` : `<label class="campo">${lab}<input type="${type}" id="m_${id}" value="${esc(v[id] || "")}" placeholder="${ph}"></label>`;
  abrirFolha(m ? "Editar cadastro" : "Novo cadastro", `<form class="form" id="fm">
    ${inp("nome", "Nome completo *")}
    <div class="dois"><label class="campo">Função<select id="m_tipo">${TIPOS.map(t => `<option ${v.tipo === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>${inp("nascimento", "Data de nascimento", "date")}</div>
    <div class="dois"><label class="campo">Comunidade<select id="m_comunidade">${locais.map(c => `<option ${c === (v.comunidade || MATRIZ) ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>${inp("telefone", "Telefone / WhatsApp", "tel", "(31) 90000-0000")}</div>
    <fieldset><legend>Responsável</legend>
      ${inp("responsavel", "Nome do responsável")}
      <div class="dois"><label class="campo">Parentesco<select id="m_parentesco">${[...new Set([...PARENTESCOS, v.parentesco].filter(Boolean))].map(p => `<option ${p === (v.parentesco || "Mãe") ? "selected" : ""}>${p}</option>`).join("")}</select></label>${inp("telResponsavel", "Telefone do responsável", "tel")}</div></fieldset>
    ${inp("endereco", "Endereço")}
    <div class="dois">${inp("entrada", "Entrou no grupo em", "date")}<label class="campo">Situação<select id="m_ativo"><option value="1" ${v.ativo !== false ? "selected" : ""}>Ativo</option><option value="0" ${v.ativo === false ? "selected" : ""}>Inativo</option></select></label></div>
    <label class="campo">Disponibilidade (dias e horários)<textarea id="m_disponibilidade" placeholder="Ex.: Sábado às 18h; Domingo às 11h">${esc(v.disponibilidade || "")}</textarea><span class="nota">Ajuda o app a sugerir quem chamar para cada missa.</span></label>
    <label class="campo" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" id="m_crisma" ${v.crisma ? "checked" : ""} style="width:22px;height:22px"> Já fez a Crisma</label>
    <label class="campo">Observações<textarea id="m_obs" placeholder="Alergias, sacramentos, tamanho da túnica…">${esc(v.obs || "")}</textarea></label>
    <button class="btn primario" type="submit">Salvar cadastro</button></form>`, body => {
    body.querySelector("#fm").onsubmit = async ev => {
      ev.preventDefault();
      const g = k => body.querySelector("#m_" + k).value.trim();
      const doc = { nome: g("nome"), tipo: g("tipo"), nascimento: g("nascimento"), comunidade: g("comunidade"), telefone: g("telefone"), responsavel: g("responsavel"), parentesco: g("parentesco"),
        telResponsavel: g("telResponsavel"), endereco: g("endereco"), entrada: g("entrada"), ativo: g("ativo") === "1", disponibilidade: g("disponibilidade"), obs: g("obs"), crisma: body.querySelector("#m_crisma").checked };
      if (!doc.nome) { toast("Informe o nome completo."); return; }
      for (const [k, rot] of [["nascimento", "nascimento"], ["entrada", "entrada no grupo"]]) {
        if (!doc[k]) continue; const s = iso(doc[k]);
        if (!s) { toast(`Data de ${rot} inválida. Use dia/mês/ano, ex.: 05/03/2012.`); body.querySelector("#m_" + k).focus(); return; }
        doc[k] = s;
      }
      const antigo = m ? semId(m) : {}; // mantém campos antigos que não estão mais no formulário
      const id = m ? m.id : S.loja.novoId();
      if (await gravar("membros", id, { ...antigo, ...doc })) { await atualizarSituacao(id, {}, doc); fecharFolha(); vibrar(12); toast(m ? "Cadastro atualizado." : "Membro cadastrado."); }
    };
  });
}
async function exportarCSV() {
  const cols = [["nome", "Nome"], ["tipo", "Função"], ["nascimento", "Nascimento"], ["comunidade", "Comunidade"], ["telefone", "Telefone"], ["responsavel", "Responsável"], ["parentesco", "Parentesco"], ["telResponsavel", "Tel. responsável"], ["endereco", "Endereço"], ["entrada", "Entrada"], ["ativo", "Ativo"], ["disponibilidade", "Disponibilidade"], ["obs", "Observações"]];
  const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = "\ufeff" + [cols.map(c => q(c[1])).join(";"), ...S.membros.map(m => cols.map(([k]) => q(k === "ativo" ? (m.ativo === false ? "Não" : "Sim") : (k === "nascimento" || k === "entrada") ? br(m[k]) : m[k])).join(";"))].join("\r\n");
  baixar("membros-acolitos-coroinhas.csv", csv, "text/csv;charset=utf-8");
}

// O resumo público guarda o nível de cada um, para o "Meu caminho" do servidor
async function acertarTipos() {
  if (!podeEditar()) return;
  const ops = S.membros.map(m => { const s = S.situacao.find(x => x.id === m.id); return s && s.tipo !== (m.tipo || "Coroinha") ? { op: "set", col: "situacao", id: m.id, doc: { ...semId(s), tipo: m.tipo || "Coroinha" } } : null; }).filter(Boolean);
  if (ops.length) { try { await S.loja.lote(ops); } catch (e) {} }
}

/* ---------- Reuniões (por enquanto só a coordenação vê) ---------- */
function presencaReunioes(id) {
  const r = { p: 0, f: 0, j: 0 };
  S.reunioes.forEach(x => { const v = (x.presenca || {})[id]; if (r[v] != null) r[v]++; });
  return r;
}
function vReunioes() {
  const lista = [...S.reunioes].sort((a, b) => (b.data + (b.hora || "")).localeCompare(a.data + (a.hora || "")));
  const prox = lista.filter(r => r.data >= hoje()).reverse(), antes = lista.filter(r => r.data < hoje());
  const ativos = S.membros.filter(m => m.ativo !== false).length;
  const card = r => { const pr = Object.values(r.presenca || {}), veio = pr.filter(v => v === "p").length;
    return `<button type="button" class="cartao pessoa" data-reuniao="${r.id}"><span class="ic ${r.data >= hoje() ? "ouro" : "azul"}" style="width:44px;height:44px">${IC.escala}</span>
      <span class="txt"><span class="nm">${esc(r.tema || "Reunião")}</span><span class="meta">${esc(cap(dataLonga(r.data)))}${r.hora ? " às " + esc(H(r.hora)) : ""}${r.local ? " · " + esc(r.local) : ""}</span>
      <br><span class="nota">${(r.pauta || "").split("\n").filter(Boolean).length} itens na pauta${pr.length ? ` · ${veio} de ${ativos} vieram` : r.data < hoje() ? " · falta a chamada" : ""}</span></span>${IC.seta.replace("<svg", '<svg class="seta-d"')}</button>`; };
  return `<div class="vista">
    ${segMembros()}
    <div class="cab"><h2>Reuniões</h2><button class="btn sm primario" type="button" id="novaReu">${IC.mais} Nova reunião</button></div>
    <p class="nota">Por enquanto só a coordenação vê as pautas. Depois liberamos para todos.</p>
    ${prox.length ? `<span class="rotulo">Próximas</span><div class="lista">${prox.map(card).join("")}</div>` : ""}
    ${antes.length ? `<span class="rotulo">Anteriores</span><div class="lista">${antes.map(card).join("")}</div>` : ""}
    ${cartaoFormacao()}
    ${lista.length ? "" : '<div class="vazio"><b>Nenhuma reunião ainda</b>Toque em “Nova reunião” para montar a pauta da primeira.</div>'}</div>`;
}
function ligarReunioes(root) {
  $("#novaReu", root).onclick = () => formReuniao();
  $$("[data-tema]", root).forEach(b => b.onclick = () => { const [tema, , pauta] = TEMAS_FORMACAO[Number(b.dataset.tema)]; formReuniao(null, { tema, pauta: pauta.join(String.fromCharCode(10)) }); });
  $$("[data-reuniao]", root).forEach(b => b.onclick = () => verReuniao(S.reunioes.find(r => r.id === b.dataset.reuniao)));
}
const msgPauta = r => `📋 *Reunião dos Acólitos e Coroinhas*\n${cap(dataLonga(r.data))}${r.hora ? " às " + H(r.hora) : ""}${r.local ? " · " + r.local : ""}\n${r.tema ? "\n*" + r.tema + "*\n" : ""}\n*Pauta*\n${(r.pauta || "").split("\n").filter(Boolean).map((x, i) => `${i + 1}. ${x}`).join("\n")}\n\nContamos com você! 🙏`;
function verReuniao(r) {
  if (!r) return;
  const itens = (r.pauta || "").split("\n").filter(Boolean), pr = r.presenca || {};
  const cont = { p: 0, f: 0, j: 0 }; Object.values(pr).forEach(v => cont[v] != null && cont[v]++);
  abrirFolha(r.tema || "Reunião", `<div class="form">
    <p class="meta">${esc(cap(dataLonga(r.data)))}${r.hora ? " às " + esc(H(r.hora)) : ""}${r.local ? " · " + esc(r.local) : ""}</p>
    <div><span class="rotulo">Pauta</span>${itens.length ? itens.map((x, i) => `<div class="parte"><span class="n">${i + 1}</span><span>${esc(x)}</span></div>`).join("") : '<p class="nota">Sem itens.</p>'}</div>
    ${r.ata ? `<div><span class="rotulo">Anotações</span><p style="white-space:pre-wrap;margin-top:6px">${esc(r.ata)}</p></div>` : ""}
    ${Object.keys(pr).length ? `<p class="meta">Chamada: <b style="color:var(--ok)">${cont.p} vieram</b> · <b style="color:var(--aviso)">${cont.f} faltaram</b> · ${cont.j} justificaram</p>` : ""}
    <button class="btn primario" type="button" id="chReu">${IC.check} ${Object.keys(pr).length ? "Ver ou mudar a chamada" : "Fazer a chamada"}</button>
    <a class="btn" target="_blank" rel="noopener" href="${linkWhats(msgPauta(r))}">${IC.whats} Mandar a pauta no WhatsApp</a>
    <div class="dois"><button class="btn" type="button" id="edReu">${IC.editar} Editar</button><button class="btn perigo" type="button" id="delReu">Excluir</button></div></div>`, c => {
    c.querySelector("#chReu").onclick = () => chamadaReuniao(r);
    c.querySelector("#edReu").onclick = () => formReuniao(r);
    c.querySelector("#delReu").onclick = async () => { const copia = semId(r); if (await apagar("reunioes", r.id)) { fecharFolha(); toast("Reunião excluída.", { rotulo: "Desfazer", fn: () => gravar("reunioes", r.id, copia) }); } };
  });
}
function formReuniao(r, modelo) {
  const v = r || { data: hoje(), hora: "15:00", local: "Matriz", ...(modelo || {}) };
  abrirFolha(r ? "Editar reunião" : "Nova reunião", `<form class="form" id="freu">
    <label class="campo">Tema<input type="text" id="re_tema" value="${esc(v.tema || "")}" placeholder="Ex.: Preparação para o Natal"></label>
    <div class="dois"><label class="campo">Data${campoData("re_data", v.data)}</label><label class="campo">Horário<input type="time" id="re_hora" value="${esc(v.hora || "")}"></label></div>
    <label class="campo">Local<input type="text" id="re_local" value="${esc(v.local || "")}"></label>
    <label class="campo">Pauta<textarea id="re_pauta" style="min-height:140px" placeholder="Um assunto por linha. Ex.:&#10;Oração inicial&#10;Escala do Natal&#10;Túnicas novas">${esc(v.pauta || "")}</textarea><span class="nota">Escreva um assunto por linha. O app numera sozinho.</span></label>
    <label class="campo">Anotações da reunião<textarea id="re_ata" placeholder="O que foi decidido (pode preencher depois)">${esc(v.ata || "")}</textarea></label>
    <button class="btn primario" type="submit">Salvar reunião</button></form>`, c => {
    c.querySelector("#freu").onsubmit = async ev => {
      ev.preventDefault();
      const data = iso(c.querySelector("#re_data").value); if (!data) { toast("Data inválida. Use dia/mês/ano."); return; }
      const doc = { ...(r ? semId(r) : {}), tema: c.querySelector("#re_tema").value.trim(), data, hora: c.querySelector("#re_hora").value, local: c.querySelector("#re_local").value.trim(),
        pauta: c.querySelector("#re_pauta").value.split("\n").map(x => x.trim()).filter(Boolean).join("\n"), ata: c.querySelector("#re_ata").value.trim() };
      if (await gravar("reunioes", r ? r.id : S.loja.novoId(), doc)) { fecharFolha(); vibrar(12); toast(r ? "Reunião atualizada." : "Reunião criada."); }
    };
  });
}
function chamadaReuniao(r) {
  const pres = { ...(r.presenca || {}) }, ativos = S.membros.filter(m => m.ativo !== false).sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  const OP = [["p", "Veio"], ["f", "Faltou"], ["j", "Justif."]];
  abrirFolha("Chamada da reunião", `<div class="form"><p class="meta">${esc(r.tema || "Reunião")} · ${esc(br(r.data))}</p>
    <div class="busca">${IC.busca}<input type="search" id="buscaCh" placeholder="Buscar pelo nome" autocomplete="off"></div>
    <div class="grupo-ajustes" style="padding:0" id="listaCh">${ativos.map(m => `<div class="item-ajuste" style="flex-wrap:wrap" data-nomech="${esc(norm(m.nome))}"><span class="avatar p ${classeTipo(m.tipo)}">${esc(iniciais(m.nome))}</span><div class="txt"><b>${esc(m.nome)}</b></div>
      <div class="seg" role="group" aria-label="Presença de ${esc(m.nome)}">${OP.map(([k, l]) => `<button type="button" data-pr="${m.id}|${k}" aria-pressed="${pres[m.id] === k}">${l}</button>`).join("")}</div></div>`).join("")}</div>
    <div class="dois"><button class="btn" type="button" id="faltaResto">Quem não marquei faltou</button><button class="btn primario" type="button" id="salvaCh">Salvar chamada</button></div></div>`, c => {
    const marca = () => $$("[data-pr]", c).forEach(b => { const [id, k] = b.dataset.pr.split("|"); b.setAttribute("aria-pressed", pres[id] === k); });
    $$("[data-pr]", c).forEach(b => b.onclick = () => { const [id, k] = b.dataset.pr.split("|"); pres[id] = k; vibrar(5); marca(); });
    c.querySelector("#buscaCh").oninput = ev => { const q = norm(ev.target.value); $$("[data-nomech]", c).forEach(d => d.hidden = !d.dataset.nomech.includes(q)); };
    c.querySelector("#faltaResto").onclick = () => { ativos.forEach(m => { if (!pres[m.id]) pres[m.id] = "f"; }); marca(); };
    c.querySelector("#salvaCh").onclick = async () => { if (await gravar("reunioes", r.id, { ...semId(r), presenca: pres })) { fecharFolha(); toast("Chamada da reunião salva."); } };
  });
}

/* ---------- CAIXA (contribuições) ---------- */
async function atualizarSituacao(id, override = {}, membro) {
  const m = membro || membroPorId(id); if (!m) return;
  const meses = {};
  for (const c of Object.values({ ...S.contrib, ...override })) if (c && c.membroId === id && c.mes) meses[c.mes] = { pago: !!c.pago, valor: Number(c.valor) || 0 };
  try { await S.loja.set("situacao", id, { nome: m.nome, ativo: m.ativo !== false, tipo: m.tipo || "Coroinha", meses }); } catch (e) {}
}
async function marcarMes(id, mes, pago, extra = {}) {
  const k = mes + "_" + id, antes = S.contrib[k] ? { ...S.contrib[k] } : null;
  const atual = antes || { membroId: id, mes, valor: valorMensal(), pago: false };
  const novo = { ...semId(atual), ...extra, pago, pagoEm: pago ? (extra.pagoEm || hoje()) : "" };
  if (!(await gravar("contribuicoes", k, novo))) return;
  await atualizarSituacao(id, { [k]: novo });
  vibrar(pago ? 14 : 6);
  const m = membroPorId(id), ano = anoDoMembro(id, mes.slice(0, 4));
  const pagosDepois = ano.pagos + (pago && !(antes && antes.pago) ? 1 : 0) - (!pago && antes && antes.pago ? 1 : 0);
  toast(`${primeiroNome(m ? m.nome : "")}: ${MESES_L[Number(mes.slice(5)) - 1]} ${pago ? "pago" : "em aberto"}.`, { rotulo: "Desfazer", fn: async () => {
    if (antes) await gravar("contribuicoes", k, semId(antes)); else await apagar("contribuicoes", k);
    await atualizarSituacao(id, { [k]: antes || { membroId: id, mes, pago: false, valor: valorMensal() } });
  } });
  if (pago && pagosDepois === 12) setTimeout(confete, 200);
}
VISTAS.caixa = () => {
  const ativos = S.membros.filter(m => m.ativo !== false).sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  const val = valorMensal(), [y, mm] = S.mes.split("-").map(Number);
  let arrec = 0, pago = 0, np = 0;
  const linhas = ativos.map(m => {
    const c = S.contrib[S.mes + "_" + m.id], v = c ? Number(c.valor) : val, ok = !!(c && c.pago); arrec += v; if (ok) { pago += v; np++; }
    return { m, c, v, ok, ano: anoDoMembro(m.id, y) };
  });
  const vis = linhas.filter(l => S.filtroCaixa === "pendentes" ? !l.ok : S.filtroCaixa === "emdia" ? l.ok : true);
  const pct = arrec ? Math.round(pago / arrec * 100) : 0, C = 2 * Math.PI * 52;
  const mesAt = new Date().getMonth() + 1, anoAt = new Date().getFullYear();
  return `<div class="vista">
    <div class="cab"><h2>Caixa</h2><div class="cab-acoes"><button class="btn sm" type="button" id="cfgPix">${IC.chave} ${S.config.pix && S.config.pix.chave ? "Pix" : "Configurar Pix"}</button></div></div>
    <div class="cab" style="align-items:center"><div class="seg" role="group" aria-label="Ano"><button type="button" data-ano="-1" aria-label="Ano anterior">‹</button><button type="button" aria-pressed="true">${y}</button><button type="button" data-ano="1" aria-label="Próximo ano">›</button></div>
      <label class="nota" style="display:flex;gap:8px;align-items:center;font-weight:600">Valor mensal R$ <input type="number" id="valPad" min="0" step="0.5" value="${val}" style="width:84px;min-height:36px"></label></div>
    <div class="chips rola" role="group" aria-label="Mês">${MESES.map((n, i) => { const k = `${y}-${String(i + 1).padStart(2, "0")}`, pagosMes = ativos.filter(m => S.contrib[k + "_" + m.id] && S.contrib[k + "_" + m.id].pago).length; return `<button class="chip" type="button" data-mesc="${k}" aria-pressed="${k === S.mes}">${n}${y === anoAt && i + 1 <= mesAt || y < anoAt ? ` <span class="n">${pagosMes}/${ativos.length}</span>` : ""}</button>`; }).join("")}</div>
    <section class="cartao anel-box" aria-label="Resumo de ${MESES_L[mm - 1]}">
      <div class="anel"><svg viewBox="0 0 120 120"><circle class="base" cx="60" cy="60" r="52" fill="none" stroke-width="12"/><circle class="valor" cx="60" cy="60" r="52" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct / 100)).toFixed(1)}"/></svg><div class="centro"><div><b>${pct}%</b><small>recebido</small></div></div></div>
      <div class="contas"><span class="rotulo">${cap(MESES_L[mm - 1])} de ${y}</span>
        <div class="conta"><span>Arrecadável</span><b>${brl(arrec)}</b></div>
        <div class="conta"><span>Recebido</span><b style="color:var(--ok)">${brl(pago)}</b></div>
        <div class="conta"><span>Falta receber</span><b style="color:var(--aviso)">${brl(arrec - pago)}</b></div>
        <div class="conta"><span>Em dia</span><b>${np} de ${ativos.length}</b></div></div></section>
    <div class="chips" role="group" aria-label="Filtro">${[["todos", "Todos", linhas.length], ["pendentes", "Em aberto", linhas.length - np], ["emdia", "Pagos", np]].map(([k, l, n]) => `<button class="chip" type="button" data-fc="${k}" aria-pressed="${S.filtroCaixa === k}">${l} <span class="n">${n}</span></button>`).join("")}</div>
    <div class="lista">${!S.pronto ? '<div class="vazio"><b>Carregando…</b></div>' : vis.length ? vis.map(({ m, c, v, ok, ano }) => `<div class="cartao contrib">
      <div class="topo-c"><span class="avatar ${classeTipo(m.tipo)}">${esc(iniciais(m.nome))}</span>
        <span class="txt"><span class="nm">${esc(m.nome)}</span><span class="nota">${ok ? (c.anual ? "Pagou o ano" : "Pago") + (c.pagoEm ? " em " + br(c.pagoEm) : "") + (c.forma ? ` · ${esc(c.forma)}` : "") : `Falta ${brl(v)}`} · ${ano.pagos}/12 no ano</span></span>
        <button class="estado ${ok ? "ok" : "pend"}" type="button" data-pg="${m.id}" aria-label="${esc(m.nome)}: ${ok ? "pago, toque para desfazer" : "em aberto, toque para marcar como pago"}">${ok ? IC.check + " Pago" : "Em aberto"}</button></div>
      <div class="meses">${ano.meses.map((p, i) => { const k = `${y}-${String(i + 1).padStart(2, "0")}`; return `<button type="button" class="mes ${p ? "pago" : (y < anoAt || (y === anoAt && i + 1 <= mesAt)) ? "aberto" : "futuro"} ${k === S.mes ? "sel" : ""}" data-mt="${m.id}|${k}" aria-label="${MESES_L[i]}: ${p ? "pago" : "em aberto"}">${MESES[i].slice(0, 1)}</button>`; }).join("")}</div>
      <div class="chips" style="gap:6px"><button class="btn sm" type="button" data-anual="${m.id}" ${ano.pagos === 12 ? "disabled" : ""}>${ano.pagos === 12 ? "Ano pago ✓" : "Pagar o ano"}</button>${ano.falta && (fone(m.telResponsavel) || fone(m.telefone)) ? `<a class="btn sm" target="_blank" rel="noopener" href="${linkWhats(msgCobranca(m, ano.falta), fone(m.telResponsavel) || fone(m.telefone))}">${IC.whats} Lembrar</a>` : ""}<button class="btn sm leve" type="button" data-valor="${m.id}">Valor: ${brl(v)}</button></div>
    </div>`).join("") : `<div class="vazio"><b>${linhas.length ? "Ninguém neste filtro" : "Sem membros ativos"}</b>${linhas.length ? "Troque o filtro acima." : "Cadastre os membros na aba Membros para controlar as contribuições."}</div>`}</div>
    <p class="nota">Toque em “Em aberto” para marcar o mês como pago, ou nas letrinhas dos meses para marcar qualquer mês. Se errar, use “Desfazer”.</p></div>`;
};
const msgCobranca = (m, falta) => `Olá${m.responsavel ? ", " + primeiroNome(m.responsavel) : ""}! Passando para lembrar da contribuição de ${primeiroNome(m.nome)} para os Acólitos e Coroinhas São Tarcísio: falta ${brl(falta)} em ${hoje().slice(0, 4)}.${S.config.pix && S.config.pix.chave ? `\n\nPix copia e cola:\n${codigoPix(falta)}` : ""}\n\nObrigado! 🙏`;
LIGAR.caixa = root => {
  $$("[data-mesc]", root).forEach(b => b.onclick = () => { S.mes = b.dataset.mesc; render(); });
  $$("[data-ano]", root).forEach(b => b.onclick = () => { const y = Number(S.mes.slice(0, 4)) + Number(b.dataset.ano); S.mes = y + S.mes.slice(4); render(); });
  $$("[data-fc]", root).forEach(b => b.onclick = () => { S.filtroCaixa = b.dataset.fc; render(); });
  $("#valPad", root).onchange = async e => { const v = Number(e.target.value) || 0; if (await gravar("config", "geral", { ...S.config, valorMensal: v })) toast("Valor mensal atualizado para " + brl(v) + "."); };
  $$("[data-pg]", root).forEach(b => b.onclick = () => { const k = S.mes + "_" + b.dataset.pg; b.classList.add("pulsa"); marcarMes(b.dataset.pg, S.mes, !(S.contrib[k] && S.contrib[k].pago)); });
  $$("[data-mt]", root).forEach(b => b.onclick = () => { const [id, mes] = b.dataset.mt.split("|"), k = mes + "_" + id; marcarMes(id, mes, !(S.contrib[k] && S.contrib[k].pago)); });
  $$("[data-anual]", root).forEach(b => b.onclick = () => pagamentoAnual(b.dataset.anual, S.mes.slice(0, 4)));
  $$("[data-valor]", root).forEach(b => b.onclick = () => valorDiferente(b.dataset.valor));
  $("#cfgPix", root).onclick = configurarPix;
};
function valorDiferente(id) {
  const m = membroPorId(id), k = S.mes + "_" + id, c = S.contrib[k], v = c ? Number(c.valor) : valorMensal();
  abrirFolha("Valor da contribuição", `<form class="form" id="fv"><p class="meta">${esc(m.nome)} · ${MESES_L[Number(S.mes.slice(5)) - 1]} de ${S.mes.slice(0, 4)}. Use quando a contribuição desta pessoa for diferente de ${brl(valorMensal())}.</p>
    <label class="campo">Valor (R$)<input type="number" id="v_val" min="0" step="0.5" inputmode="decimal" value="${v}"></label><button class="btn primario" type="submit">Salvar</button></form>`, body => {
    body.querySelector("#fv").onsubmit = async ev => {
      ev.preventDefault();
      const novo = { ...(c ? semId(c) : { membroId: id, mes: S.mes, pago: false }), valor: Number(body.querySelector("#v_val").value) || 0 };
      if (await gravar("contribuicoes", k, novo)) { await atualizarSituacao(id, { [k]: novo }); fecharFolha(); toast("Valor atualizado."); }
    };
  });
}
function pagamentoAnual(id, y) {
  const m = membroPorId(id), val = valorMensal();
  const meses = Array.from({ length: 12 }, (_, i) => { const k = `${y}-${String(i + 1).padStart(2, "0")}_${id}`, c = S.contrib[k]; return { i, k, c, pago: !!(c && c.pago), valor: c ? Number(c.valor) : val }; });
  const abertos = meses.filter(x => !x.pago), total = abertos.reduce((s, x) => s + x.valor, 0);
  abrirFolha("Pagamento do ano", `<form class="form" id="fa">
    <div style="display:flex;gap:12px;align-items:center"><span class="avatar ${classeTipo(m.tipo)}">${esc(iniciais(m.nome))}</span><div><b style="font-size:16px">${esc(m.nome)}</b><div class="meta">${brl(val)} por mês · ${brl(val * 12)} o ano</div></div></div>
    <fieldset><legend>Meses de ${y}</legend><div class="meses">${meses.map(x => `<span class="mes ${x.pago ? "pago" : "aberto"}" title="${x.pago && x.c.pagoEm ? "pago em " + br(x.c.pagoEm) : "em aberto"}">${MESES[x.i].slice(0, 1)}</span>`).join("")}</div>
      <div class="nota">${abertos.length ? `${abertos.length} meses em aberto` : "Todos os meses já estão pagos."}</div></fieldset>
    <div class="numero" style="text-align:left"><b>${brl(total)}</b><span>valor a receber agora</span></div>
    <div class="dois"><label class="campo">Data do pagamento${campoData("a_data", hoje())}</label>
      <label class="campo">Forma de pagamento<select id="a_forma"><option>Pix</option><option>Dinheiro</option><option>Outro</option></select></label></div>
    <label class="campo">Observação<input type="text" id="a_obs" placeholder="Ex.: pago pela avó, comprovante no WhatsApp"></label>
    <button class="btn ouro" type="submit" id="a_ok" ${abertos.length ? "" : "disabled"}>Registrar o ano todo</button></form>`, body => {
    body.querySelector("#fa").onsubmit = async ev => {
      ev.preventDefault();
      const data = iso(body.querySelector("#a_data").value); if (!data) { toast("Data inválida. Use dia/mês/ano."); return; }
      const ok = body.querySelector("#a_ok"); ok.disabled = true; ok.textContent = "Registrando…";
      const extra = { pagoEm: data, forma: body.querySelector("#a_forma").value, obsPagamento: body.querySelector("#a_obs").value.trim(), anual: true, pago: true };
      const feitos = {}, ops = abertos.map(x => { const d = { membroId: id, mes: x.k.slice(0, 7), valor: x.valor, ...extra }; feitos[x.k] = d; return { op: "set", col: "contribuicoes", id: x.k, doc: d }; });
      if (await lote(ops)) { await atualizarSituacao(id, feitos); fecharFolha(); confete(); toast(`Ano de ${y} registrado: ${brl(total)} em ${br(data)}.`); }
      else { ok.disabled = false; ok.textContent = "Tentar de novo"; }
    };
  });
}

/* ---------- Pix (BR Code “copia e cola”, padrão do Banco Central) ---------- */
const tlv = (id, v) => id + String(v.length).padStart(2, "0") + v;
function crc16(s) { let c = 0xFFFF; for (let i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (let j = 0; j < 8; j++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; } return c.toString(16).toUpperCase().padStart(4, "0"); }
const semAcento = (s, max) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 ]/g, "").toUpperCase().slice(0, max).trim();
function chavePix(p) {
  const k = String(p.chave || "").trim();
  if (p.tipo === "Telefone") { const d = k.replace(/\D/g, ""); return "+" + (d.startsWith("55") && d.length > 11 ? d : "55" + d); }
  if (p.tipo === "CPF/CNPJ") return k.replace(/\D/g, "");
  if (p.tipo === "E-mail") return k.toLowerCase();
  return k;
}
function codigoPix(valor) {
  const p = S.config.pix || {}; if (!p.chave) return "";
  const conta = tlv("26", tlv("00", "br.gov.bcb.pix") + tlv("01", chavePix(p)));
  const corpo = tlv("00", "01") + conta + tlv("52", "0000") + tlv("53", "986") + (valor ? tlv("54", Number(valor).toFixed(2)) : "") + tlv("58", "BR") +
    tlv("59", semAcento(p.nome, 25) || "PAROQUIA") + tlv("60", semAcento(p.cidade, 15) || "SABARA") + tlv("62", tlv("05", "SAOTARCISIO")) + "6304";
  return corpo + crc16(corpo);
}
function configurarPix() {
  if (!podeEditar()) return;
  const p = S.config.pix || { tipo: "CPF/CNPJ", cidade: "Sabará" };
  abrirFolha("Chave Pix", `<form class="form" id="fp">
    <p class="meta">A chave aparece para todos em “Contribuir”, com o código Pix copia e cola já no valor certo.</p>
    <div class="dois"><label class="campo">Tipo de chave<select id="p_tipo">${["CPF/CNPJ", "Telefone", "E-mail", "Aleatória"].map(t => `<option ${t === p.tipo ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      <label class="campo">Chave Pix<input type="text" id="p_chave" value="${esc(p.chave || "")}" placeholder="Ex.: 31999990000" autocomplete="off"></label></div>
    <label class="campo">Nome de quem recebe (como está no banco)<input type="text" id="p_nome" value="${esc(p.nome || "")}" placeholder="Ex.: Maria da Silva"></label>
    <label class="campo">Cidade<input type="text" id="p_cidade" value="${esc(p.cidade || "")}"></label>
    <button class="btn primario" type="submit">Salvar Pix</button></form>`, body => {
    body.querySelector("#fp").onsubmit = async ev => {
      ev.preventDefault();
      const pix = { tipo: body.querySelector("#p_tipo").value, chave: body.querySelector("#p_chave").value.trim(), nome: body.querySelector("#p_nome").value.trim(), cidade: body.querySelector("#p_cidade").value.trim() };
      if (!pix.chave || !pix.nome) { toast("Preencha a chave e o nome de quem recebe."); return; }
      const { exemplo: _x, ...resto } = S.config;
      if (await gravar("config", "geral", { ...resto, pix })) { fecharFolha(); toast("Pix salvo. Já aparece para todos em Contribuir."); }
    };
  });
}
/* Situação pública de cada servidor: só os meses pagos e os valores. O servidor vê a do nome que escolheu. */
function minhaSituacao() {
  if (!S.eu) return null;
  const s = S.situacao.find(x => norm(x.nome) === norm(S.eu) && x.ativo !== false); if (!s) return null;
  const y = hoje().slice(0, 4), val = valorMensal();
  const meses = Array.from({ length: 12 }, (_, i) => { const k = `${y}-${String(i + 1).padStart(2, "0")}`, c = (s.meses || {})[k]; return { i, pago: !!(c && c.pago), valor: c ? Number(c.valor) : val }; });
  const falta = meses.filter(x => !x.pago).reduce((t, x) => t + x.valor, 0);
  return { nome: s.nome, y, meses, atual: meses[new Date().getMonth()], falta, pagos: meses.filter(x => x.pago).length };
}
function opcoesPix(sit) {
  const val = valorMensal();
  if (!sit) return [["mes", "Um mês", val, "por mês"], ["ano", "Ano inteiro", val * 12, "o ano inteiro"]];
  const o = []; if (!sit.atual.pago) o.push(["mes", "Este mês", sit.atual.valor, `de ${MESES_L[sit.atual.i]}`]);
  if (sit.falta > 0 && (sit.falta !== sit.atual.valor || sit.atual.pago)) o.push(["ano", "Tudo que falta", sit.falta, `que falta de ${sit.y}`]);
  return o;
}
const pixEscolhido = sit => { const o = opcoesPix(sit); return o.find(x => x[0] === S.pixOpcao) || o[0]; };
VISTAS.contribuir = () => {
  const p = S.config.pix, sit = minhaSituacao(), esc0 = p && p.chave ? pixEscolhido(sit) : null, val = valorMensal();
  const C = 2 * Math.PI * 52, pct = sit ? sit.pagos / 12 : 0;
  const resumo = sit ? `<section class="cartao anel-box" aria-label="Minha contribuição">
      <div class="anel"><svg viewBox="0 0 120 120"><circle class="base" cx="60" cy="60" r="52" fill="none" stroke-width="12"/><circle class="valor" cx="60" cy="60" r="52" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct)).toFixed(1)}"/></svg><div class="centro"><div><b>${sit.pagos}/12</b><small>meses</small></div></div></div>
      <div class="contas"><span class="rotulo">${esc(sit.nome)} · ${sit.y}</span>
        <div class="conta"><span>${cap(MESES_L[sit.atual.i])}</span><b style="color:${sit.atual.pago ? "var(--ok)" : "var(--aviso)"}">${sit.atual.pago ? "pago ✓" : "falta " + brl(sit.atual.valor)}</b></div>
        <div class="conta"><span>Falta no ano</span><b>${sit.falta ? brl(sit.falta) : "nada 🙏"}</b></div></div></section>
      <div class="meses">${sit.meses.map(x => `<span class="mes ${x.pago ? "pago" : x.i <= sit.atual.i ? "aberto" : "futuro"}" title="${MESES_L[x.i]}">${MESES[x.i].slice(0, 1)}</span>`).join("")}</div>
      ${!sit.falta ? `<section class="faixa ouro">${IC.check}<div><b>Ano de ${sit.y} quitado. Obrigado!</b> Sua contribuição ajuda a cuidar das túnicas, das velas e dos encontros do grupo.</div></section>` : ""}`
    : `<section class="faixa ouro">${IC.pessoa}<div>${S.eu ? `<b>${esc(S.eu)}</b> ainda não está na lista de contribuições. Fale com a coordenação.` : "<b>Escolha seu nome</b> para ver os meses que você já pagou e quanto falta."}<div class="acoes"><button class="btn sm ouro" type="button" id="escolherEu2">${S.eu ? "Trocar nome" : "Escolher meu nome"}</button></div></div></section>`;
  const pix = esc0 ? `<section class="cartao pix" aria-label="Pagar com Pix"><div class="cab"><span class="rotulo">Pagar com Pix</span>${exemplo() ? '<span class="exemplo-tag">Exemplo · não pague</span>' : ""}</div>
      <div class="chips">${opcoesPix(sit).map(o => `<button class="chip" type="button" data-pix="${o[0]}" aria-pressed="${o[0] === esc0[0]}">${o[1]} · ${brl(o[2])}</button>`).join("")}</div>
      <div class="pix-caixa"><div id="qr" class="qr" aria-label="QR Code do Pix de ${brl(esc0[2])}"></div>
        <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:8px"><div class="nota">Pix copia e cola · ${brl(esc0[2])} ${esc0[3]}</div><code class="codigo">${esc(codigoPix(esc0[2]))}</code>
          <button class="btn primario bloco" type="button" id="copiaPix">${IC.copiar} Copiar código Pix</button>
          <div class="nota">Chave (${esc(p.tipo)}): <b>${esc(p.chave)}</b> · ${esc(p.nome)}</div></div></div>
      <p class="nota">Depois de pagar, mande o comprovante para a coordenação. Quando ela confirmar, o mês fica verde aqui.</p></section>`
    : sit && !sit.falta ? "" : `<section class="vazio"><b>Pix ainda não cadastrado</b>A coordenação vai cadastrar a chave Pix em breve.</section>`;
  return `<div class="vista">
    <div class="cab"><h2>Contribuir</h2></div>
    <p class="meta">A contribuição é de <b>${brl(val)} por mês</b>, ou <b>${brl(val * 12)}</b> pagando o ano inteiro.</p>
    ${resumo}${pix}</div>`;
};
LIGAR.contribuir = root => {
  const q = $("#escolherEu2", root); if (q) q.onclick = escolherEu;
  $$("[data-pix]", root).forEach(b => b.onclick = () => { S.pixOpcao = b.dataset.pix; render(); });
  const cp = $("#copiaPix", root); if (!cp) return;
  const cod = codigoPix(pixEscolhido(minhaSituacao())[2]);
  cp.onclick = async () => {
    try { await navigator.clipboard.writeText(cod); vibrar(12); toast("Código Pix copiado. Abra o app do banco e escolha Pix copia e cola."); }
    catch (e) { const r = document.createRange(); r.selectNodeContents($(".codigo", root)); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast("Selecionei o código: copie e cole no app do banco."); }
  };
  const qr = $("#qr", root);
  if (qr && window.QRCode) { try { new QRCode(qr, { text: cod, width: 136, height: 136, correctLevel: QRCode.CorrectLevel.M }); } catch (e) { qr.remove(); } } else if (qr) qr.remove();
};

/* ---------- AJUSTES ---------- */
let pedidoInstalar = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); pedidoInstalar = e; agendarRender(); });
const instalado = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const ehIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
async function instalar() {
  if (pedidoInstalar) { pedidoInstalar.prompt(); const r = await pedidoInstalar.userChoice.catch(() => ({})); pedidoInstalar = null; if (r.outcome === "accepted") toast("Pronto! Procure o ícone São Tarcísio na tela inicial."); render(); return; }
  abrirFolha("Instalar o app", ehIOS
    ? `<ol class="passos"><li>Abra este endereço no <b>Safari</b>.</li><li>Toque em <b>Compartilhar</b> (o quadrado com a seta para cima).</li><li>Escolha <b>Adicionar à Tela de Início</b> e toque em <b>Adicionar</b>.</li></ol>`
    : `<ol class="passos"><li>Abra o menu do navegador (os três pontinhos ⋮).</li><li>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li><li>Confirme. O ícone São Tarcísio aparece junto dos seus apps.</li></ol>`);
}
function textoStatus() {
  const st = S.sync; if (!st) return "";
  if (st.erro) return st.erro;
  if (st.ocupado) return "Sincronizando…";
  if (!st.ultima) return "Ainda não sincronizou.";
  const min = Math.round((Date.now() - st.ultima) / 60000);
  return min < 1 ? "Sincronizado agora mesmo." : min < 60 ? `Sincronizado há ${min} min.` : `Sincronizado em ${new Date(st.ultima).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}.`;
}
VISTAS.ajustes = () => {
  const item = (ic, t, s, botao) => `<div class="item-ajuste"><span class="ic azul">${ic}</span><div class="txt"><b>${t}</b><span class="meta">${s}</span></div>${botao || ""}</div>`;
  const modoTxt = { firebase: "Conta do grupo.", claude: "Dentro do Claude, com os dados do grupo.", exemplo: "Exemplo com nomes fictícios, só neste aparelho.", nuvem: "Coordenação conectada ao GitHub.", grupo: "Servidor: escala do grupo pelo código." }[S.modo];
  const notif = "Notification" in window && S.modo !== "claude";
  return `<div class="vista">
    <div class="cab"><h2>Ajustes</h2><button class="btn sm" type="button" data-ir="inicio">${IC.voltar} Voltar</button></div>
    <section class="cartao grupo-ajustes" aria-label="Você">
      ${S.eu && !S.admin ? item(IC.pessoa, "Meu perfil", "Foto, presença, caminho e minhas escalas.", '<button class="btn sm" type="button" data-ir="perfil">Abrir</button>') : ""}
      ${item(IC.pessoa, S.eu ? esc(S.eu) : "Quem é você?", S.eu ? "Seu nome neste aparelho." : "Escolha seu nome para ver suas escalas.", `<button class="btn sm" type="button" id="aEu">${S.eu ? "Trocar" : "Escolher"}</button>`)}
      ${notif ? item(IC.sino, "Lembretes das minhas escalas", Notification.permission === "denied" ? "Bloqueado no celular. Libere nas configurações do aparelho." : ls("lembretes") === "1" && Notification.permission === "granted" ? "Ligado: avisa no dia e na véspera quando você abrir o app." : "Avisa no dia e na véspera de cada escala sua.", Notification.permission === "denied" ? "" : `<button class="btn sm" type="button" id="aNotif">${ls("lembretes") === "1" && Notification.permission === "granted" ? "Desligar" : "Ligar"}</button>`) : ""}
      ${S.modo !== "claude" && !instalado() ? item(IC.instalar, "Instalar no celular", "Ganha ícone na tela inicial e abre sem internet.", `<button class="btn sm primario" type="button" id="aInst">Instalar</button>`) : ""}
    </section>
    <section class="cartao grupo-ajustes" aria-label="Dados do app">
      ${S.modo === "firebase" ? item(IC.pessoa, "Minha conta", esc((Fb.auth() && Fb.auth().currentUser && Fb.auth().currentUser.email) || "") + (S.coord ? " · coordenação" : " · servidor"), `<button class="btn sm" type="button" id="aSenha">Trocar senha</button>`) + item(IC.sair, "Sair da conta", "Para entrar com outra conta neste aparelho.", `<button class="btn sm perigo" type="button" id="aSairConta">Sair</button>`) + item(IC.lixo || IC.sair, "Excluir minha conta", "Apaga sua conta e sua ficha de inscrição.", `<button class="btn sm perigo" type="button" id="aExcluirConta">Excluir</button>`) : ""}
      ${item(IC.info, "Privacidade", "Que dados o app guarda e por quê.", '<button class="btn sm" type="button" data-ir="privacidade">Ler</button>')}
      ${S.modo === "exemplo" && typeof Fb !== "undefined" && Fb.ativo() ? item(IC.pessoa, "Entrar com minha conta", "Use seu e-mail e senha para ver o grupo de verdade.", `<button class="btn sm primario" type="button" id="aConta">Entrar</button>`) : ""}
      ${S.modo === "firebase" ? "" : item(IC.nuvem, "Dados do app", esc(modoTxt) + (S.sync ? "<br>" + esc(textoStatus()) : ""), S.sync ? `<button class="btn sm" type="button" id="aSync">Atualizar</button>` : "")}
      ${S.modo === "exemplo" && !(typeof Fb !== "undefined" && Fb.ativo()) ? item(IC.chave, "Tenho o código do grupo", "Para servidores e responsáveis verem a escala de verdade.", `<button class="btn sm primario" type="button" id="aGrupo">Entrar</button>`) + item(IC.chave, "Sou da coordenação", "Conecte ao GitHub para guardar os dados do grupo.", `<button class="btn sm" type="button" id="aNuvem">Conectar</button>`) + item(IC.gerar, "Recomeçar o exemplo", "Volta os dados fictícios ao início.", `<button class="btn sm" type="button" id="aReset">Recomeçar</button>`) : ""}
      ${S.modo === "nuvem" ? item(IC.chave, "Código do grupo", S.grupo && S.grupo.codigo ? "Os servidores usam este código para ver a escala." : "Crie o código para os servidores verem a escala.", `<button class="btn sm primario" type="button" id="aCodigo">${S.grupo && S.grupo.codigo ? "Ver código" : "Criar"}</button>`) : ""}
      ${S.modo === "grupo" ? item(IC.chave, "Código do grupo", "Toque para trocar, se a coordenação mandar um novo.", `<button class="btn sm" type="button" id="aGrupo">Trocar</button>`) : ""}
      ${S.modo === "nuvem" || S.modo === "grupo" ? item(IC.sair, "Sair deste aparelho", "Apaga os dados guardados aqui. Nada some do grupo.", `<button class="btn sm perigo" type="button" id="aSair">Sair</button>`) : ""}
    </section>
    ${S.coord ? `<section class="cartao grupo-ajustes" aria-label="Coordenação">
      ${item(IC.olho, "Ver como servidor", "Mostra o app como os acólitos, coroinhas e responsáveis veem.", `<button class="btn sm" type="button" id="aPrevia">${S.previa ? "Voltar" : "Ver"}</button>`)}
      ${item(IC.whats, "WhatsApp da coordenação", S.config.telCoordenacao ? esc(foneBonito(S.config.telCoordenacao)) + " · recebe os pedidos de troca." : "Para receber os pedidos de troca dos servidores.", `<button class="btn sm" type="button" id="aTel" ${S.previa ? "disabled" : ""}>${S.config.telCoordenacao ? "Mudar" : "Cadastrar"}</button>`)}
      ${item(IC.chave, "Chave Pix", S.config.pix && S.config.pix.chave ? esc(S.config.pix.tipo + " · " + S.config.pix.chave) : "Ainda não cadastrada.", `<button class="btn sm" type="button" id="aPix" ${S.previa ? "disabled" : ""}>Editar</button>`)}
      ${item(IC.escala, "Início da escala", "As missas são geradas a partir de " + esc(br(inicioEscala())) + ".", `<button class="btn sm" type="button" id="aInicio" ${S.previa ? "disabled" : ""}>Mudar</button>`)}
      ${S.modo === "firebase" ? item(IC.nuvem, "Importar dados", "Traz os membros, a escala e o caixa de um arquivo .json.", `<button class="btn sm" type="button" id="aImportar" ${S.previa ? "disabled" : ""}>Importar</button>`) : ""}
      ${S.modo !== "grupo" ? item(IC.baixar, "Cópia de segurança", "Baixa todos os dados num arquivo, para guardar.", `<button class="btn sm" type="button" id="aBackup" ${S.previa ? "disabled" : ""}>Baixar</button>`) : ""}
    </section>` : ""}
    <section class="cartao grupo-ajustes" aria-label="Sobre">
      ${item(IC.cruz, "Servir ao Altar", "Versão " + VERSAO + " · Acólitos e Coroinhas São Tarcísio · Paróquia Nossa Senhora da Conceição, Sabará-MG.", "")}
      ${item(IC.relogio, "Horários da Matriz", "Todas as celebrações fixas da semana.", `<button class="btn sm" type="button" id="aHor">Ver</button>`)}
    </section></div>`;
};
LIGAR.ajustes = root => {
  const on = (id, fn) => { const b = $("#" + id, root); if (b) b.onclick = fn; };
  on("aEu", escolherEu);
  on("aInst", instalar);
  on("aHor", folhaHorarios);
  on("aSync", () => { S.loja.sincronizar && S.loja.sincronizar(); toast("Atualizando…"); });
  on("aNotif", async () => {
    if (ls("lembretes") === "1" && Notification.permission === "granted") { lsSet("lembretes", null); toast("Lembretes desligados."); return render(); }
    let p = Notification.permission; if (p === "default") { try { p = await Notification.requestPermission(); } catch (e) { p = "denied"; } }
    if (p === "granted") { lsSet("lembretes", "1"); toast("Lembretes ligados."); lembretes(); } else toast(ehIOS && !instalado() ? "No iPhone, instale o app primeiro e depois ligue os lembretes." : "O celular não deixou ligar os lembretes.");
    render();
  });
  on("aGrupo", entrarComCodigo);
  on("aNuvem", conectarCoordenacao);
  on("aReset", () => { Dados.gravar("sa_dados_exemplo", null); lsSet("eu_exemplo", null); lsSet("ok_exemplo", null); toast("Exemplo recomeçado."); iniciarLoja(); });
  on("aCodigo", folhaCodigo);
  on("aSair", () => abrirFolha("Sair deste aparelho", `<div class="form"><p class="meta">${S.modo === "nuvem" ? "A chave de acesso e a cópia dos dados guardadas neste aparelho serão apagadas. Os dados do grupo continuam no GitHub." : "O código e a escala guardados neste aparelho serão apagados. Você pode entrar de novo com o código."}</p><button class="btn perigo" type="button" id="simSair">Sair e voltar ao exemplo</button></div>`, c => { c.querySelector("#simSair").onclick = () => { fecharFolha(); sair(); }; }));
  on("aPrevia", () => mudarPrevia(!S.previa));
  on("aPix", configurarPix);
  on("aTel", () => abrirFolha("WhatsApp da coordenação", `<form class="form" id="ftel"><p class="meta">Quando um servidor não puder ir, o pedido de troca chega neste número.</p><label class="campo">Telefone com DDD<input type="tel" id="t_tel" value="${esc(foneBonito(S.config.telCoordenacao || ""))}" placeholder="(31) 99999-9999"></label><button class="btn primario" type="submit">Salvar</button></form>`, c => {
    c.querySelector("#ftel").onsubmit = async ev => { ev.preventDefault(); const d = c.querySelector("#t_tel").value.replace(/\D/g, ""); if (d.length < 10) { toast("Digite o número com DDD."); return; } if (await gravar("config", "geral", { ...S.config, telCoordenacao: d })) { fecharFolha(); toast("WhatsApp da coordenação salvo."); } };
  }));
  on("aInicio", mudarInicio);
  on("aConta", () => { lsSet("modo", null); iniciarFirebase(); });
  on("aSairConta", () => Fb.sair());
  on("aExcluirConta", excluirMinhaConta);
  on("aSenha", async () => { try { await Fb.recuperar(Fb.auth().currentUser.email); toast("Mandamos um link para trocar a senha no seu e-mail."); } catch (e) { toast("Não foi possível agora."); } });
  on("aImportar", () => importarDados());
  on("aBackup", () => { const st = S.loja.estado ? S.loja.estado() : { v: 1, t: Date.now(), cols: Object.fromEntries([["membros", S.membros], ["escala", S.escala], ["situacao", S.situacao], ["contribuicoes", Object.values(S.contrib)], ["reunioes", S.reunioes], ["avisos", S.avisos], ["eventos", S.eventos], ["videos", S.videos]].map(([c, l]) => [c, Object.fromEntries(l.map(d => [d.id, semId(d)]))])) }; if (!st) { toast("A cópia de segurança fica disponível no app instalado."); return; } baixar(`servir-ao-altar-${hoje()}.json`, JSON.stringify(st, null, 1), "application/json"); });
};
function mudarInicio() {
  abrirFolha("Início da escala", `<form class="form" id="fi"><p class="meta">O botão “Gerar mês” e a lista de datas da nova missa começam nesta data.</p><label class="campo">Data${campoData("i_data", inicioEscala())}</label><button class="btn primario" type="submit">Salvar</button></form>`, c => {
    c.querySelector("#fi").onsubmit = async ev => { ev.preventDefault(); const s = iso(c.querySelector("#i_data").value); if (!s) { toast("Data inválida. Use dia/mês/ano."); return; } if (await gravar("config", "geral", { ...S.config, inicioEscala: s })) { fecharFolha(); toast("Início da escala: " + br(s) + "."); } };
  });
}
function entrarComCodigo() {
  abrirFolha("Código do grupo", `<form class="form" id="fc">
    <p class="meta">A coordenação manda o código no grupo do WhatsApp. Ele abre a escala e a situação das contribuições. Os dados pessoais ficam só com a coordenação.</p>
    <label class="campo">Código<input type="text" id="c_cod" placeholder="XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" spellcheck="false" style="font-family:ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase"></label>
    <button class="btn primario" type="submit" id="c_ok">Entrar</button><p class="nota" id="c_msg"></p></form>`, c => {
    c.querySelector("#fc").onsubmit = async ev => {
      ev.preventDefault();
      const cod = Dados.limparCodigo(c.querySelector("#c_cod").value), msg = c.querySelector("#c_msg"), ok = c.querySelector("#c_ok");
      if (cod.length !== 12) { msg.textContent = "O código tem 12 letras e números."; return; }
      ok.disabled = true; ok.textContent = "Abrindo a escala…"; msg.textContent = "";
      try { const st = await Dados.abrirGrupo(cod); Dados.gravar("sa_dados_grupo", st); lsSet("codigo", cod); lsSet("modo", "grupo"); fecharFolha(); toast("Pronto! Esta é a escala do grupo."); await iniciarLoja(); if (!S.eu) setTimeout(escolherEu, 400); }
      catch (e) { msg.textContent = e.message || "Não foi possível abrir. Tente de novo."; ok.disabled = false; ok.textContent = "Entrar"; }
    };
  });
}
function conectarCoordenacao() {
  abrirFolha("Conectar a coordenação", `<div class="form">
    <p class="meta">Os dados do grupo ficam num repositório <b>privado</b> do GitHub (servir-altar-dados), igual ao Cavern Board. Cada celular da coordenação precisa de uma chave de acesso.</p>
    <ol class="passos">
      <li>Abra o GitHub logado na conta <b>${esc(Dados.GH.dono)}</b>.</li>
      <li>Em <b>Repository access</b>, escolha <b>Only select repositories</b> e marque <b>servir-altar</b> e <b>servir-altar-dados</b>.</li>
      <li>Em <b>Permissions → Repository permissions</b>, ponha <b>Contents</b> em <b>Read and write</b>.</li>
      <li>Toque em <b>Generate token</b>, copie a chave e cole aqui embaixo.</li></ol>
    <a class="btn bloco" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">${IC.chave} Abrir o GitHub para criar a chave</a>
    <form class="form" id="fn"><label class="campo">Chave de acesso<input type="password" id="n_tok" autocomplete="off" placeholder="github_pat_…"></label>
      <button class="btn primario" type="submit" id="n_ok">Conectar</button><p class="nota" id="n_msg"></p></form>
    <p class="nota">A chave fica guardada só neste aparelho. Ela nunca vai para o grupo nem para a cópia de segurança.</p></div>`, c => {
    c.querySelector("#fn").onsubmit = async ev => {
      ev.preventDefault();
      const tok = c.querySelector("#n_tok").value.trim(), msg = c.querySelector("#n_msg"), ok = c.querySelector("#n_ok");
      if (!/^(github_pat_|ghp_)/.test(tok)) { msg.textContent = "Cole a chave que começa com github_pat_."; return; }
      ok.disabled = true; ok.textContent = "Conectando…"; msg.textContent = "";
      try {
        const { cfg, remoto } = await Dados.conectarNuvem(tok);
        Dados.gravar("sa_nuvem", cfg);
        if (remoto) Dados.gravar("sa_dados_nuvem", remoto); else Dados.gravar("sa_dados_nuvem", { v: 1, t: Date.now(), cols: { config: { geral: { valorMensal: 5, inicioEscala: INICIO_PADRAO, _t: Date.now() } } } });
        lsSet("modo", "nuvem"); fecharFolha();
        toast(remoto ? "Conectado. Os dados do grupo foram carregados." : "Conectado. O app começou vazio para o grupo.");
        await iniciarLoja();
      } catch (e) { msg.textContent = e.message || "Não foi possível conectar."; ok.disabled = false; ok.textContent = "Conectar"; }
    };
  });
}
function folhaCodigo() {
  const cod = S.grupo && S.grupo.codigo;
  if (!cod) {
    abrirFolha("Código do grupo", `<div class="form"><p class="meta">O código deixa os servidores verem a escala, a situação das contribuições e o Pix. Os cadastros e telefones continuam só com a coordenação. A escala vai criptografada: sem o código, ninguém consegue ler.</p><button class="btn primario" type="button" id="cria">Criar o código</button></div>`, c => {
      c.querySelector("#cria").onclick = async () => { if (await gravar("config", "grupo", { codigo: Dados.gerarCodigo(), criado: hoje() })) { fecharFolha(); setTimeout(folhaCodigo, 300); } };
    });
    return;
  }
  const link = location.origin + location.pathname;
  const msg = `✝️ *App dos Acólitos e Coroinhas São Tarcísio*\n\n1. Abra: ${link}\n2. Toque em ⚙️ Ajustes → “Tenho o código do grupo”\n3. Digite o código: *${cod}*\n4. Escolha o seu nome\n\nNo celular, instale o app para receber os lembretes. 🙏`;
  abrirFolha("Código do grupo", `<div class="form"><div class="codigo-grupo">${esc(cod)}</div>
    <p class="meta">Mande no grupo do WhatsApp dos servidores e responsáveis. Se o código vazar para quem não deve, crie um novo: o antigo para de funcionar.</p>
    <button class="btn primario" type="button" id="envia">${IC.whats} Mandar o convite no WhatsApp</button>
    <button class="btn" type="button" id="copia">${IC.copiar} Copiar o convite</button>
    <button class="btn perigo" type="button" id="novo">Criar um código novo</button><div id="cfN"></div></div>`, c => {
    c.querySelector("#envia").onclick = () => window.open(linkWhats(msg), "_blank", "noopener");
    c.querySelector("#copia").onclick = () => copiar(msg, "Convite copiado.");
    c.querySelector("#novo").onclick = () => confirmarEm(c.querySelector("#cfN"), "O código antigo para de funcionar. Criar outro?", "Criar novo", async () => { if (await gravar("config", "grupo", { codigo: Dados.gerarCodigo(), criado: hoje() })) { fecharFolha(); setTimeout(folhaCodigo, 300); } });
  });
}
function sair() {
  ["sa_nuvem", "sa_dados_nuvem", "sa_dados_grupo", "sa_grupo_publicado", "sa_nuvem_ultima", "sa_grupo_ultima"].forEach(k => Dados.gravar(k, null));
  lsSet("codigo", null); lsSet("modo", "exemplo");
  toast("Você saiu. Voltamos ao exemplo."); iniciarLoja();
}

/* ---------- Lembretes no celular ---------- */
async function lembretes() {
  if (S.modo === "claude" || !("Notification" in window) || Notification.permission !== "granted" || ls("lembretes") !== "1" || !S.eu) return;
  const h = hoje(), am = addDays(h, 1), minhas = proximas().filter(e => (e.data === h || e.data === am) && (e.funcoes || []).some(souEu));
  let avisadas = []; try { avisadas = JSON.parse(ls("avisadas") || "[]"); } catch (e) {}
  const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration().catch(() => null);
  for (const e of minhas) {
    const k = e.id + e.data + e.hora + (e.data === h ? "h" : "v"); if (avisadas.includes(k)) continue;
    const f = e.funcoes.find(souEu), titulo = `${e.data === h ? "Você serve hoje" : "Você serve amanhã"} às ${H(e.hora)}`;
    const corpo = `${e.celebracao || "Santa Missa"} · ${f.funcao} · ${ondeTexto(e)}. ${e.obs || OBS_PADRAO}`;
    try { if (reg) await reg.showNotification(titulo, { body: corpo, icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: k }); else new Notification(titulo, { body: corpo }); } catch (err) {}
    avisadas.push(k);
  }
  lsSet("avisadas", JSON.stringify(avisadas.slice(-60)));
  try { if (navigator.setAppBadge) minhas.length ? navigator.setAppBadge(minhas.length) : navigator.clearAppBadge(); } catch (e) {}
}
setInterval(() => { const el = $("[data-contagem]"); if (!el) return; const e = S.escala.find(x => x.id === el.dataset.contagem); if (!e) return; const c = contagem(e); el.innerHTML = `<b>${esc(c.b)}</b><span>${esc(c.s)}</span>`; }, 30000);

/* ---------- Exemplo com nomes fictícios ---------- */
function semearExemplo() {
  let semente = 20261208; const rnd = () => { semente |= 0; semente = semente + 0x6D2B79F5 | 0; let t = Math.imul(semente ^ semente >>> 15, 1 | semente); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pega = a => a[Math.floor(rnd() * a.length)], t = Date.now(), cols = { membros: {}, escala: {}, contribuicoes: {}, situacao: {}, config: {} };
  const h = hoje(), y = Number(h.slice(0, 4)), mesAt = Number(h.slice(5, 7));
  const pessoas = [["Lucas Andrade","Acólito"],["Maria Clara Souza","Cerimoniário"],["Pedro Henrique Lima","Coroinha"],["Ana Beatriz Rocha","Acólito"],["João Miguel Costa","Coroinha"],["Laura Mendes","Coroinha"],["Gabriel Pereira","Cerimoniário"],["Sofia Almeida","Coroinha"],["Davi Ribeiro","Acólito"],["Helena Martins","Coroinha"],["Rafael Gomes","Coroinha"],["Isabela Carvalho","Acólito"],["Arthur Fernandes","Coroinha"],["Valentina Dias","Coroinha"],["Bernardo Teixeira","Acólito"],["Lívia Moreira","Coroinha"],["Miguel Barbosa","Cerimoniário"],["Alice Cardoso","Coroinha"],["Heitor Nunes","Coroinha"],["Manuela Ramos","Acólito"]];
  const resp = ["Cláudia","Fernanda","Patrícia","Juliana","Adriana","Renata","Simone","Luciana","Marcos","Paulo","Roberto","Tatiana"];
  const disp = ["Sábado e Domingo · Sábado às 18h; Domingo às 11h","Domingo · Domingo às 7h e 19h","Domingo e Quarta-feira · Domingo às 11h; Quarta-feira às 19h","Terça-feira e Quinta-feira · Terça-feira às 15h; Quinta-feira às 15h","Sábado · Sábado às 18h","Domingo · Domingo às 11h","Sexta-feira e Domingo · Sexta-feira às 19h; Domingo às 19h","Segunda-feira e Sábado · Segunda-feira às 19h; Sábado às 18h","Domingo · Domingo às 7h"];
  const ids = pessoas.map(([nome, tipo], i) => {
    const id = "ex" + String(i + 1).padStart(2, "0"), anos = 9 + Math.floor(rnd() * 9), mesN = i % 5 === 0 ? mesAt : 1 + Math.floor(rnd() * 12), dia = 1 + Math.floor(rnd() * 27);
    const sobrenome = nome.split(" ").slice(-1)[0];
    cols.membros[id] = { nome, tipo, nascimento: `${y - anos}-${String(mesN).padStart(2, "0")}-${String(i === 3 ? Number(h.slice(8)) : dia).padStart(2, "0")}`, comunidade: i % 3 === 0 ? MATRIZ : pega([MATRIZ, ...COMUNIDADES]),
      telefone: anos >= 14 ? `3190000${String(1000 + i)}` : "", responsavel: `${pega(resp)} ${sobrenome}`, parentesco: pega(["Mãe", "Mãe", "Pai", "Avó", "Tia"]), telResponsavel: `3190000${String(2000 + i)}`,
      endereco: "", entrada: `${y - 1 - Math.floor(rnd() * 4)}-0${1 + Math.floor(rnd() * 8)}-1${Math.floor(rnd() * 9)}`, ativo: i !== 19, disponibilidade: pega(disp), obs: i === 4 ? "Irmão da Laura. Escalar junto quando der." : "", _t: t };
    if (i === 3) cols.membros[id].nascimento = `${y - 13}-${h.slice(5)}`; // uma aniversariante hoje
    return id;
  });
  // Escala das próximas 5 semanas, com a maioria das vagas já preenchidas
  // Escala: a semana passada (com chamada) e as próximas 5 semanas, com a maioria das vagas preenchidas
  let n = 0, solene = false;
  for (let d = -6; d < 35; d++) {
    const s = addDays(h, d);
    horariosDoDia(s).forEach(hr => {
      const id = "esc" + s.replace(/-/g, "") + hr.hora.replace(":", "");
      const ehSol = !solene && d >= 2 && parse(s).getDay() === 0 && hr.hora === "11:00"; if (ehSol) solene = true;
      const usados = new Set(n === 1 || n === 12 ? ["ex01"] : []);
      const funcoes = (ehSol ? FUNCOES_SOLENE.map(f => ({ funcao: f })) : funcoesPadrao()).map(f => {
        if (d > 16 && rnd() < .7) return f;
        if (d >= 0 && d <= 16 && rnd() < .14) return f;
        const livres = ids.slice(0, 19).filter(x => !usados.has(x)), mid = pega(livres); usados.add(mid);
        return { ...f, membroId: mid, nome: cols.membros[mid].nome };
      });
      if (d >= 0) {
        if (n === 1) funcoes[1] = { funcao: "Credência", membroId: "ex01", nome: "Lucas Andrade" };
        if (n === 12) funcoes[0] = { funcao: funcoes[0].funcao, membroId: "ex01", nome: "Lucas Andrade" };
        n++;
      }
      const doc = { data: s, hora: hr.hora, celebracao: hr.celebracao, comunidade: MATRIZ, obs: OBS_PADRAO, funcoes, _t: t };
      if (d <= -3) { doc.presenca = {}; funcoes.forEach((f, i) => { const r = rnd(); doc.presenca[i] = f.membroId === "ex05" ? "f" : r < .86 ? "p" : r < .94 ? "j" : "f"; }); }
      cols.escala[id] = doc;
    });
  }
  const linhas = (...x) => x.join(String.fromCharCode(10));
  cols.reunioes = {
    re1: { tema: "Preparação para o Natal", data: addDays(h, 5), hora: "15:00", local: "Matriz", pauta: linhas("Oração inicial", "Escala das missas de Natal e Ano-Novo", "Ensaio da missa solene", "Túnicas e cuidados com a sacristia", "Avisos e oração final"), ata: "", _t: t },
    re2: { tema: "Reunião de novembro", data: addDays(h, -9), hora: "15:00", local: "Matriz", pauta: linhas("Oração inicial", "Balanço do mês", "Novos coroinhas"), ata: "Decidido fazer ensaio antes das missas solenes.", presenca: Object.fromEntries(ids.slice(0, 19).map((id, i) => [id, i % 6 === 0 ? "f" : i % 9 === 0 ? "j" : "p"])), _t: t }
  };
  cols.eventos = {
    ev1: { titulo: "Retiro dos coroinhas", tipo: "Retiro", data: addDays(h, 12), hora: "08:00", local: "Casa paroquial", descricao: "Levar Bíblia, caderno e lanche. Volta às 17h.", _t: t },
    ev2: { titulo: "Ensaio da missa solene", tipo: "Ensaio", data: addDays(h, 3), hora: "16:00", local: "Matriz", descricao: "Turíbulo, naveta, sineteiro e cerimoniários.", _t: t }
  };
  cols.avisos = {}; const _semAvisos = {
    av1: { titulo: "Ensaio para as missas do Natal", texto: "Sábado, às 15h, na Matriz. Todos os escalados para o Natal devem vir. Tragam a túnica para conferir o tamanho.", criado: h, ate: addDays(h, 10), fixado: true, _t: t },
    av2: { titulo: "Túnicas lavadas", texto: "As túnicas foram lavadas e estão no armário da sacristia. Devolva sempre dobrada no cabide.", criado: addDays(h, -2), ate: addDays(h, 5), fixado: false, _t: t }
  };
  // Contribuições do ano
  ids.forEach((id, i) => {
    const meses = {}, anual = i % 7 === 2;
    for (let mm = 1; mm <= 12; mm++) {
      const k = `${y}-${String(mm).padStart(2, "0")}`, pago = anual || (mm <= mesAt && rnd() < (mm === mesAt ? .55 : .82));
      if (pago || mm <= mesAt) {
        const pagoEm = pago ? `${k}-${String(1 + Math.floor(rnd() * 20)).padStart(2, "0")}` : "";
        cols.contribuicoes[k + "_" + id] = { membroId: id, mes: k, valor: 5, pago, pagoEm: anual ? `${y}-01-15` : pagoEm, ...(pago ? { forma: anual ? "Pix" : pega(["Pix", "Pix", "Dinheiro"]) } : {}), ...(anual ? { anual: true } : {}), _t: t };
        meses[k] = { pago, valor: 5 };
      }
    }
    cols.situacao[id] = { nome: cols.membros[id].nome, ativo: cols.membros[id].ativo, meses, _t: t };
  });
  cols.config.geral = { valorMensal: 5, inicioEscala: h, exemplo: true, versao: 5, pix: { tipo: "Aleatória", chave: "00000000-0000-0000-0000-000000000000", nome: "Exemplo Paroquia", cidade: "Sabará" }, _t: t };
  return { v: 1, t, cols };
}

/* ---------- Ligação com os dados ---------- */
let desligar = [];
function conectarListas() {
  desligar.forEach(f => { try { typeof f === "function" && f(); } catch (e) {} }); desligar = [];
  const L = S.loja; if (!L) return;
  let prontos = 0; const meta = 7 + (S.admin ? 3 : 0);
  const ouvir = (col, fn) => desligar.push(L.on(col, docs => { if (docs) fn(docs); if (++prontos >= meta) S.pronto = true; agendarRender(); if (col === "escala") { lembretes(); setTimeout(abrirTrocaPendente, 300); } }));
  ouvir("escala", d => S.escala = d);
  ouvir("avisos", d => S.avisos = d);
  ouvir("fotos", d => S.fotos = d.sort((a, b) => (b.data || "").localeCompare(a.data || "")));
  ouvir("eventos", d => S.eventos = d);
  ouvir("videos", d => S.videos = d.sort((a, b) => (b.data || "").localeCompare(a.data || "")));
  ouvir("situacao", d => S.situacao = d);
  ouvir("config", d => { const g = d.find(x => x.id === "geral"); S.config = { valorMensal: 5, ...(g ? semId(g) : {}) }; const gr = d.find(x => x.id === "grupo"); S.grupo = gr ? semId(gr) : null; });
  if (S.admin && S.modo === "firebase") ouvir("fichas", d => S.fichas = d);
  if (S.admin) { ouvir("reunioes", d => S.reunioes = d); ouvir("membros", d => { S.membros = d; clearTimeout(S._tipos); S._tipos = setTimeout(acertarTipos, 3000); }); ouvir("contribuicoes", d => { S.contrib = {}; d.forEach(c => S.contrib[c.id] = c); }); }
  else { S.membros = []; S.contrib = {}; }
  setTimeout(() => { if (!S.pronto) { S.pronto = true; render(); } }, 8000);
}
async function iniciarLoja() {
  if (S.loja && S.loja.parar) S.loja.parar();
  S.pronto = false; S.sync = null; S.previa = false;
  const modo = ls("modo") || "exemplo";
  if (modo === "nuvem" && Dados.ler("sa_nuvem")) {
    S.modo = "nuvem"; S.coord = true;
    S.loja = Dados.lojaNuvem(Dados.ler("sa_nuvem"), st => { S.sync = st; atualizarTopo(); if (S.tab === "ajustes") agendarRender(); });
    S.sync = S.loja.status();
  } else if (modo === "grupo" && ls("codigo")) {
    S.modo = "grupo"; S.coord = false;
    S.loja = Dados.lojaGrupo(ls("codigo"), st => { S.sync = st; atualizarTopo(); if (S.tab === "ajustes") agendarRender(); });
    S.sync = S.loja.status();
  } else {
    S.modo = "exemplo"; S.coord = true;
    // o exemplo acompanha a data de hoje: depois de uma semana ele é refeito
    const velho = Dados.ler("sa_dados_exemplo"), semeado = velho && velho.cols && velho.cols.config && velho.cols.config.geral && velho.cols.config.geral.inicioEscala;
    if (semeado && (semeado < addDays(hoje(), -7) || velho.cols.config.geral.versao !== 5)) Dados.gravar("sa_dados_exemplo", null);
    S.loja = Dados.lojaLocal("sa_dados_exemplo", semearExemplo);
  }
  S.admin = S.coord;
  S.eu = ls(chaveEu()) || "";
  conectarListas(); S.animar = true; render();
}
async function iniciar() {
  const h = (location.hash || "").slice(1); if (["inicio", "escala", "membros", "caixa", "contribuir", "ajustes", "aprender"].includes(h)) S.tab = h;
  if (h.startsWith("troca=")) { S.trocaPendente = decodeURIComponent(h.slice(6)); S.tab = "escala"; }
  S.local = ls("local") || "todos"; S.vistaEscala = ls("vista") || "lista";
  if (window.claude && window.claude.use) {
    S.modo = "claude";
    const [db, user, dl, assets] = await Promise.all([claude.use("db"), claude.use("user"), claude.use("downloads"), claude.use("assets")].map(p => Promise.resolve(p).catch(() => null)));
    S.dl = dl; S.assets = assets;
    if (!db) { S.pronto = true; render(); return; }
    S.loja = Dados.lojaClaude(db); S.coord = user ? await user.canEdit().catch(() => false) : false; S.admin = S.coord;
    S.eu = ls(chaveEu()) || ls("eu") || "";
    conectarListas(); render();
    return;
  }
  if (typeof Fb !== "undefined" && Fb.ativo() && ls("modo") !== "exemplo") { await iniciarFirebase(); registrarSW(); return; }
  await iniciarLoja();
  if (!ls("visto")) { lsSet("visto", "1"); setTimeout(boasVindas, 700); }
  registrarSW();
}
function registrarSW() {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    // sempre procura a versão nova do app; quando ela chega, recarrega uma vez
    const tinha = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => { r.update().catch(() => {}); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") r.update().catch(() => {}); }); }).catch(() => {});
    let recarregou = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (tinha && !recarregou) { recarregou = true; location.reload(); } });
  }
}
function boasVindas() {
  abrirFolha("Bem-vindo!", `<div class="form">
    <div style="display:flex;justify-content:center"><span class="medalha" style="width:86px;height:86px"><img src="${esc(imgEmblema())}" alt=""></span></div>
    <p style="text-align:center;font-family:var(--f-verso);font-size:22px;line-height:1.25">O app dos Acólitos e Coroinhas São Tarcísio</p>
    <p class="meta" style="text-align:center">Escala das missas, cor litúrgica do dia, Palavra do dia e contribuições, tudo num lugar só.</p>
    <button class="btn primario" type="button" id="bvCoord">${IC.olho} Ver como coordenação (exemplo)</button>
    <button class="btn" type="button" id="bvServ">${IC.pessoa} Ver como servidor (exemplo)</button>
    <button class="btn leve" type="button" id="bvCod">${IC.chave} Tenho o código do grupo</button>
    <p class="nota" style="text-align:center">O exemplo usa nomes fictícios e fica só neste aparelho.</p></div>`, c => {
    c.querySelector("#bvCoord").onclick = () => { fecharFolha(); };
    c.querySelector("#bvServ").onclick = () => { fecharFolha(); mudarPrevia(true); };
    c.querySelector("#bvCod").onclick = () => { fecharFolha(); setTimeout(entrarComCodigo, 250); };
  });
}
$("#btnAjustes").onclick = () => { vibrar(6); irPara(S.tab === "ajustes" ? "inicio" : "ajustes"); };
$("#btnPastoral").onclick = () => { vibrar(6); irPara(S.tab === "pastoral" ? "inicio" : "pastoral"); };
window.addEventListener("hashchange", () => {
  const h = location.hash.slice(1);
  if (h.startsWith("troca=")) { S.trocaPendente = decodeURIComponent(h.slice(6)); irPara("escala"); abrirTrocaPendente(); return; }
  if (h && h !== S.tab && VISTAS[h]) irPara(h);
});
iniciar();


/* ---------- MEU PERFIL (coroinha) ---------- */
function presencaNome(nome) {
  const r = { p: 0, f: 0, j: 0 };
  S.escala.forEach(e => { if (!terminou(e)) return; (e.funcoes || []).forEach((f, i) => { const v = (e.presenca || {})[i]; if (f.nome && norm(f.nome) === norm(nome) && r[v] != null) r[v]++; }); });
  return r;
}
VISTAS.perfil = () => {
  if (!S.eu) return `<div class="vista"><div class="cab"><h2>Meu perfil</h2><button class="btn sm" type="button" data-ir="inicio">${IC.voltar} Voltar</button></div>
    <section class="faixa ouro">${IC.pessoa}<div><b>Escolha seu nome</b> para ver seu perfil.<div class="acoes"><button class="btn sm ouro" type="button" id="pfEu">Escolher meu nome</button></div></div></section></div>`;
  const foto = ls("minha_foto"), sit = S.situacao.find(x => norm(x.nome) === norm(S.eu)), tipo = (sit && sit.tipo) || "Coroinha";
  const pr = presencaNome(S.eu), tot = pr.p + pr.f + pr.j, pct = tot ? Math.round(pr.p / tot * 100) : null;
  const minhas = proximas().filter(e => (e.funcoes || []).some(souEu)).slice(0, 5);
  const funcao = e => (e.funcoes.find(souEu) || {}).funcao || "";
  return `<div class="vista">
    <div class="cab"><h2>Meu perfil</h2><button class="btn sm" type="button" data-ir="inicio">${IC.voltar} Voltar</button></div>
    <section class="cartao perfil-topo">
      <button type="button" class="avatar-eu grande" id="pfFoto" aria-label="Trocar minha foto">${foto ? `<img src="${foto}" alt="">` : esc(iniciais(S.eu))}<span class="lapis">📷</span></button>
      <div style="min-width:0"><h3 style="font-family:var(--f-verso);font-size:24px;line-height:1.1">${esc(S.eu)}</h3><span class="pilula voce">${esc(tipo)}</span></div>
      <input type="file" id="pfArq" accept="image/*" hidden></section>
    <section class="cartao"><span class="rotulo">Minha presença</span>
      ${tot ? `<div class="tres-num"><div><b class="num">${pr.p}</b><span>vim</span></div><div><b class="num">${pr.j}</b><span>justifiquei</span></div><div><b class="num">${pr.f}</b><span>faltei</span></div></div>
      <p class="nota" style="margin-top:8px">Presença: <b>${pct}%</b> das missas com chamada.</p>` : '<p class="meta" style="margin-top:6px">Ainda não há chamada registrada com o seu nome.</p>'}</section>
    ${cartaoMeuCaminho()}
    <section class="lista" aria-label="Minhas próximas escalas"><div class="cab"><h2>Minhas próximas missas</h2></div>
      ${minhas.length ? minhas.map(e => `<div class="cartao" style="display:flex;justify-content:space-between;gap:10px;align-items:center"><span><b>${esc(cap(rotuloDia(e.data)))}</b> às ${esc(H(e.hora))}<br><span class="meta">${esc(e.celebracao || "Santa Missa")}</span></span><span class="pilula voce">${esc(funcao(e))}</span></div>`).join("")
        : '<div class="vazio"><b>Nenhuma escala marcada</b>Quando a coordenação publicar, aparece aqui.</div>'}</section>
    <section class="cartao"><span class="rotulo">Neste celular</span><div class="chips" style="margin-top:10px">
      <button class="chip" type="button" id="pfTroca">Trocar meu nome</button>${foto ? '<button class="chip" type="button" id="pfTiraFoto">Tirar minha foto</button>' : ""}</div>
      <p class="nota" style="margin-top:8px">Sua foto fica só neste celular. Ninguém mais vê.</p></section></div>`;
};
LIGAR.perfil = root => {
  const e1 = $("#pfEu", root); if (e1) e1.onclick = escolherEu;
  const t = $("#pfTroca", root); if (t) t.onclick = escolherEu;
  const tf = $("#pfTiraFoto", root); if (tf) tf.onclick = () => { lsSet("minha_foto", null); render(); };
  const arq = $("#pfArq", root), bf = $("#pfFoto", root);
  if (bf) bf.onclick = () => arq.click();
  if (arq) arq.onchange = () => {
    const f = arq.files[0]; if (!f) return;
    const img = new Image(); img.onload = () => {
      const lado = 240, c = document.createElement("canvas"); c.width = c.height = lado;
      const m = Math.min(img.width, img.height), cx = c.getContext("2d");
      cx.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, lado, lado);
      try { lsSet("minha_foto", c.toDataURL("image/jpeg", 0.8)); toast("Foto salva."); } catch (e) { toast("Não deu para salvar a foto."); }
      URL.revokeObjectURL(img.src); render();
    };
    img.src = URL.createObjectURL(f);
  };
};


/* ---------- Privacidade e exclusão de conta ---------- */
VISTAS.privacidade = () => `<div class="vista">
  <div class="cab"><h2>Privacidade</h2><button class="btn sm" type="button" data-ir="ajustes">${IC.voltar} Voltar</button></div>
  <section class="cartao texto-legal">
    <p><b>Quem cuida dos dados:</b> a coordenação dos Acólitos e Coroinhas São Tarcísio, da Paróquia Nossa Senhora da Conceição (Sabará-MG).</p>
    <p><b>O que guardamos:</b> nome, data de nascimento, telefone, comunidade, nome e telefone do responsável, escalas, presença nas missas e reuniões, contribuições ao caixa do grupo e o e-mail da conta.</p>
    <p><b>Para quê:</b> só para organizar as escalas, a formação e o caixa do grupo. Não vendemos nem passamos os dados para ninguém, e o app não tem propaganda.</p>
    <p><b>Quem vê:</b> telefone, responsável, endereço e data de nascimento só a coordenação vê. Os servidores aprovados pela coordenação têm acesso às escalas com os nomes e as presenças, aos meses pagos do caixa, aos avisos, às fotos e à agenda.</p>
    <p><b>Menores de idade:</b> a inscrição de quem tem menos de 18 anos deve ser feita com o conhecimento do responsável, cujo nome e telefone ficam na ficha.</p>
    <p><b>Onde ficam:</b> no Google Firebase. O banco de dados fica em São Paulo; o e-mail e a senha das contas ficam no serviço de login do Google, que pode usar servidores fora do Brasil. O acesso é protegido por senha e por regras.</p>
    <p><b>Cookies:</b> o app não usa cookies de propaganda nem de rastreamento e não tem estatísticas de uso. Ele guarda neste celular apenas o login e as suas preferências (nome escolhido, foto do perfil, checklist do dia) e uma cópia dos dados que você pode ver, para abrir sem internet.</p>
    <p><b>Outros serviços:</b> as letras do app vêm do Google Fonts e as fotos dos objetos vêm do Wikimedia Commons. Ao carregar, esses sites recebem o endereço de internet do celular, como em qualquer página.</p>
    <p><b>Seus direitos (LGPD):</b> você pode pedir para ver, corrigir ou apagar seus dados. Ajustes → Excluir minha conta apaga o login e a ficha de inscrição. O cadastro no grupo, as escalas e as presenças ficam com a coordenação: peça a ela para apagar.</p>
    <p class="nota">Atualizado em dezembro de 2026.</p>
  </section></div>`;
async function excluirMinhaConta() {
  const u = Fb.auth() && Fb.auth().currentUser; if (!u) return;
  if (S.coord) { toast("A conta da coordenação não pode ser excluída por aqui. Passe a coordenação para outra pessoa antes."); return; }
  if (!confirm("Excluir sua conta para sempre? Sua conta e sua ficha de inscrição serão apagadas e não dá para desfazer. O cadastro no grupo, as escalas e as presenças continuam com a coordenação.")) return;
  // O Firebase só apaga contas com login recente: confere antes, para não apagar a ficha e deixar a conta
  if (Date.now() - new Date(u.metadata.lastSignInTime).getTime() > 4 * 60000) { toast("Por segurança, saia, entre de novo na conta e toque em Excluir outra vez."); return; }
  try {
    const db = Fb.db();
    await db.collection("fichas").doc(u.uid).delete();
    Fb.desligar(); // senão o app recria o registro da conta assim que ele é apagado
    await db.collection("usuarios").doc(u.uid).delete();
    await u.delete();
    ["minha_foto", "papel_check"].forEach(k => lsSet(k, null));
    toast("Sua conta foi excluída.");
  } catch (e) {
    toast(e && e.code === "permission-denied" ? "Ainda não dá para excluir por aqui. Peça à coordenação." : "Não deu para terminar a exclusão. Fale com a coordenação.");
  }
}
