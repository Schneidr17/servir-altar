/* Aba Aprender: objetos, partes da missa, funções, cores e gestos, e um quiz para os coroinhas. */
const APRENDER = {
  objetos: [
    ["Cálice", "Taça onde o vinho é consagrado e se torna o Sangue de Cristo.", "Segure sempre pela haste, nunca pela borda."],
    ["Patena", "Pratinho onde fica a hóstia grande do padre."],
    ["Âmbula (cibório)", "Vaso com tampa onde ficam as hóstias para a comunhão do povo."],
    ["Galhetas", "Duas jarrinhas, uma com vinho e outra com água, levadas ao altar na preparação das oferendas."],
    ["Lavabo", "Jarra com água e bacia para o padre lavar as mãos depois de preparar as oferendas."],
    ["Manustérgio", "Toalhinha para o padre enxugar as mãos no lavabo."],
    ["Corporal", "Pano branco quadrado estendido sobre o altar, onde ficam o cálice e a patena."],
    ["Purificatório", "Pano usado para enxugar e limpar o cálice."],
    ["Pala", "Cartão quadrado forrado de pano que cobre o cálice."],
    ["Missal", "Livro com as orações da Missa, usado pelo padre no altar.", "Quem segura o missal para o padre é o cerimoniário."],
    ["Lecionário", "Livro com as leituras da Missa, proclamadas no ambão."],
    ["Turíbulo", "Recipiente de metal com brasas, onde se queima o incenso. É balançado pelas correntes."],
    ["Naveta", "Recipiente em forma de barquinho que guarda o incenso, com uma colherzinha."],
    ["Sineta", "Campainha tocada pouco antes da consagração e quando o padre eleva a hóstia e o cálice."],
    ["Credência", "Mesinha ao lado do altar onde ficam os objetos usados na Missa."],
    ["Ambão", "Lugar de onde se proclamam as leituras e o Evangelho."],
    ["Sacrário", "Onde fica guardada a Eucaristia. A lâmpada acesa ao lado mostra que Jesus está presente."],
    ["Círio Pascal", "Vela grande acesa no Tempo Pascal, nos batizados e nas exéquias. É sinal de Cristo ressuscitado."],
    ["Sanguíneo", "Paninho usado pelo padre para enxugar o cálice e os lábios, também chamado de purificatório em muitos lugares."],
    ["Hóstia", "Pão sem fermento que, na consagração, se torna o Corpo de Cristo.", "Depois da consagração, trate a hóstia sempre com fé: Jesus está presente."],
    ["Teca", "Pequeno estojo redondo para levar a Comunhão aos doentes."],
    ["Ostensório", "Peça dourada onde se expõe a hóstia consagrada para a adoração e a bênção do Santíssimo."],
    ["Evangeliário", "Livro só com os Evangelhos, levado na procissão de entrada das missas solenes."],
    ["Cruz processional", "Cruz com haste longa que vai à frente nas procissões.", "Segure firme e reta; ela guia todos atrás de você."],
    ["Castiçal", "Suporte da vela que acompanha a cruz e o Evangelho nas procissões.", "Ande devagar e mantenha a chama longe da roupa."],
    ["Toalha do altar", "Toalha branca que cobre o altar durante a celebração."],
    ["Jarra e bacia do lavabo", "A jarra derrama a água sobre as mãos do padre e a bacia recolhe a água."],
    ["Incenso", "Resina perfumada que, queimada no turíbulo, lembra a oração que sobe a Deus."],
    ["Túnica", "Veste que o coroinha usa para servir no altar.", "Use sempre limpa e bem arrumada, e guarde dobrada no cabide."],
    ["Alva", "Veste branca e longa usada por padres, diáconos e acólitos. Lembra o batismo."],
    ["Cíngulo", "Cordão amarrado na cintura sobre a alva ou a túnica."],
    ["Casula", "Veste do padre por cima de tudo, na cor litúrgica do dia."],
    ["Presbitério", "Parte da igreja onde ficam o altar, o ambão e a cadeira do padre.", "Só entre nele quando for servir, com calma e reverência."],
    ["Nave", "Parte da igreja onde fica o povo."],
    ["Sacristia", "Sala onde se preparam o padre, os servidores e os objetos da Missa. Lá também se fala baixo."],
    ["Capela do Santíssimo", "Lugar do sacrário, para a oração e a adoração."],
    ["Batistério e pia batismal", "Lugar e pia onde se faz o batismo."],
    ["Cadeira do padre", "Lugar de onde o padre preside a celebração.", "Ninguém mais se senta nela."]
  ],
  partes: [
    ["Ritos iniciais", ["Procissão de entrada", "Sinal da cruz e saudação", "Ato penitencial", "Glória (domingos e festas, fora do Advento e da Quaresma)", "Oração do dia"],
      "Na procissão, o turíbulo vai à frente quando houver incenso. Na oração do dia, o cerimoniário segura o missal."],
    ["Liturgia da Palavra", ["Primeira leitura", "Salmo", "Segunda leitura (domingos e solenidades)", "Aclamação ao Evangelho", "Evangelho", "Homilia", "Creio", "Oração dos fiéis"],
      "Fique sentado com atenção e de pé no Evangelho. Nas missas solenes o livro do Evangelho é incensado."],
    ["Liturgia Eucarística", ["Preparação das oferendas", "Oração eucarística e consagração", "Pai-Nosso", "Abraço da paz", "Cordeiro de Deus", "Comunhão"],
      "A credência leva as galhetas e o lavabo. O sineteiro toca a sineta na consagração. Nas missas solenes, o turíbulo incensa as oferendas, o altar, o padre e o povo."],
    ["Ritos finais", ["Avisos", "Bênção final", "Despedida", "Procissão de saída"],
      "Depois da missa, recolha os objetos com cuidado e deixe a credência em ordem."]
  ],
  funcoes: [
    ["Cerimoniário", "Organiza os servidores durante a missa, segura o missal para o padre e orienta os movimentos. Nas missas solenes há o Cerimoniário 1 e o Cerimoniário 2, que dividem as tarefas combinadas antes."],
    ["Credência", "Prepara a credência antes da missa, leva as galhetas e o lavabo ao altar e recolhe tudo no fim."],
    ["Turíbulo", "Leva o turíbulo, cuida das brasas e acompanha o padre nas incensações."],
    ["Naveta", "Leva a naveta junto do turíbulo e oferece o incenso ao padre."],
    ["Sineteiro", "Toca a sineta pouco antes da consagração e nas elevações da hóstia e do cálice."],
    ["Acólito", "Ajuda o padre no altar, principalmente na preparação das oferendas."]
  ],
  cores: [
    ["Verde", "#2f7d4f", "Tempo Comum. Lembra a esperança."],
    ["Roxo", "#6b3fa0", "Advento, Quaresma e Finados. Tempo de preparação e penitência."],
    ["Branco", "#f3ead0", "Natal, Páscoa e festas do Senhor, de Nossa Senhora e dos santos que não são mártires. Alegria."],
    ["Vermelho", "#b3261e", "Domingo de Ramos, Sexta-feira da Paixão, Pentecostes, apóstolos e mártires."],
    ["Rosa", "#d47a9e", "3º Domingo do Advento e 4º Domingo da Quaresma. Alegria no meio da espera."]
  ],
  gestos: [
    ["Genuflexão", "Dobrar o joelho direito até o chão diante do Santíssimo no sacrário."],
    ["Inclinação", "Curvar a cabeça e o corpo diante do altar."],
    ["Mãos postas", "Mãos juntas diante do peito quando não estão carregando nada."],
    ["Andar no altar", "Devagar, com calma e sem correr. Quem serve no altar ajuda o povo a rezar."]
  ]
};
const ABAS_APRENDER = [["checklist", "Checklist"], ["tempos", "Tempo litúrgico"], ["oracoes", "Orações"], ["preparo", "Preparo"], ["objetos", "Objetos"], ["missal", "Missal"], ["missa", "Partes da missa"], ["funcoes", "Funções"], ["cores", "Cores e gestos"], ["quiz", "Quiz"]];
let secaoAprender = "checklist", Q = null;
const embaralha = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
function opcoes(certa, todas) { return embaralha([certa, ...embaralha(todas.filter(x => x !== certa)).slice(0, 3)]); }
function montarQuiz() {
  const A = APRENDER, qs = [];
  embaralha(A.objetos).slice(0, 4).forEach(([n, d]) => qs.push({ p: `Qual é este objeto? “${d}”`, certa: n, ops: opcoes(n, A.objetos.map(o => o[0])) }));
  embaralha(A.funcoes).slice(0, 2).forEach(([n, d]) => qs.push({ p: `Que função é esta? “${d.split(". ")[0]}.”`, certa: n, ops: opcoes(n, A.funcoes.map(o => o[0])) }));
  embaralha(A.cores).slice(0, 2).forEach(([n, , d]) => qs.push({ p: `Qual é a cor litúrgica de: ${d.split(". ")[0]}?`, certa: n, ops: opcoes(n, A.cores.map(o => o[0])) }));
  const passos = A.partes.flatMap(([parte, itens]) => itens.map(i => [i, parte]));
  embaralha(passos).slice(0, 2).forEach(([i, parte]) => qs.push({ p: `Em que parte da missa acontece: ${i}?`, certa: parte, ops: embaralha(A.partes.map(x => x[0])) }));
  return { qs: embaralha(qs), i: 0, acertos: 0, respondeu: null };
}
function vAprender() {
  const A = APRENDER;
  let corpo = "";
  if (secaoAprender === "preparo") corpo = vPreparo();
  if (secaoAprender === "oracoes") corpo = vOracoes2();
  if (secaoAprender === "tempos") corpo = vTempos();
  if (secaoAprender === "missal") corpo = vMissal();
  if (secaoAprender === "checklist") corpo = vCheckPapel() + `<details class="cartao"><summary class="rotulo" style="cursor:pointer">Ver o checklist de cada função na sacristia</summary>${vChecklistAprender()}</details>`;
  if (secaoAprender === "checklist-velho") corpo = `<p class="nota">O que cada função confere na sacristia antes da missa. Na sua escala, toque em “Checklist” para ir marcando.</p>${vChecklistAprender()}`;
  if (secaoAprender === "objetos") corpo = `<section class="cartao" style="padding-block:4px">${A.objetos.map(([n, d, dica]) => `<div class="verbete">${FOTOS_OBJ[n] ? `<button type="button" class="zoom-img foto-obj" data-zoom="${FOTO_BASE}${FOTOS_OBJ[n].split("/").pop()}?width=1200"><img src="${FOTO_BASE}${FOTOS_OBJ[n].split("/").pop()}?width=500" alt="${esc(n)}" loading="lazy"></button>` : ""}<b>${esc(n)}</b><span class="meta">${esc(d)}</span>${dica ? `<span class="nota">💡 ${esc(dica)}</span>` : ""}</div>`).join("")}<p class="nota" style="padding:10px 0">Fotos: Wikimedia Commons (domínio público e licenças livres CC). Toque na foto para ampliar.</p></section>`;
  if (secaoAprender === "missa") corpo = A.partes.map(([t, itens, servidor], k) => `<section class="cartao"><span class="rotulo">${k + 1}. ${esc(t)}</span>${itens.map((x, i) => `<div class="parte"><span class="n">${i + 1}</span><span>${esc(x)}</span></div>`).join("")}<span class="parte servidor" style="display:block;border:0">${IC.cruz.replace("<svg", '<svg style="width:14px;height:14px;vertical-align:-2px"')} ${esc(servidor)}</span></section>`).join("");
  if (secaoAprender === "funcoes") corpo = `<section class="cartao" style="padding-block:4px">${A.funcoes.map(([n, d]) => `<div class="verbete"><b>${esc(n)}</b><span class="meta">${esc(d)}</span></div>`).join("")}</section>`;
  if (secaoAprender === "cores") {
    const L = Liturgia.dia(hoje());
    corpo = `<section class="cartao" style="padding-block:4px">${A.cores.map(([n, hex, d]) => `<div class="verbete" style="flex-direction:row;gap:12px;align-items:flex-start"><span class="pinta ${n === "Branco" ? "branco" : ""}" style="--lit:${hex};width:22px;height:22px;margin-top:2px"></span><span><b>${esc(n)}${L.corNome === n ? ' <span class="pilula voce">Hoje</span>' : ""}</b><br><span class="meta">${esc(d)}</span></span></div>`).join("")}</section>
      <section class="cartao" style="padding-block:4px"><div class="verbete"><span class="rotulo">Gestos</span></div>${A.gestos.map(([n, d]) => `<div class="verbete"><b>${esc(n)}</b><span class="meta">${esc(d)}</span></div>`).join("")}</section>`;
  }
  if (secaoAprender === "quiz") {
    const rec = Number(ls("quiz_recorde") || 0);
    if (!Q) corpo = `<section class="cartao" style="text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center"><span class="rotulo">Quiz do coroinha</span><p style="font-family:var(--f-verso);font-size:24px;line-height:1.2">10 perguntas sobre objetos, funções, cores e partes da missa</p>${rec ? `<p class="meta">Seu recorde: <b>${rec}/10</b></p>` : ""}<button class="btn ouro" type="button" id="qComeca">Começar</button></section>`;
    else if (Q.i >= Q.qs.length) {
      const n = Q.acertos, msg = n === 10 ? "Perfeito! Você está pronto para o altar." : n >= 7 ? "Muito bem! Falta pouco para gabaritar." : n >= 4 ? "Bom começo. Releia as abas e tente de novo." : "Leia as outras abas e tente de novo. Você consegue!";
      corpo = `<section class="cartao" style="text-align:center;display:flex;flex-direction:column;gap:12px"><span class="rotulo">Resultado</span><div class="placar">${n}/10</div><p class="meta">${msg}</p><p class="nota">Recorde: ${rec}/10</p><button class="btn ouro" type="button" id="qComeca">Jogar de novo</button></section>`;
    } else {
      const q = Q.qs[Q.i];
      corpo = `<section class="cartao" style="display:flex;flex-direction:column;gap:12px"><div class="cab"><span class="rotulo">Pergunta ${Q.i + 1} de ${Q.qs.length}</span><span class="nota">${Q.acertos} acertos</span></div>
        <div class="quiz-barra"><i style="width:${Q.i / Q.qs.length * 100}%"></i></div>
        <p style="font-size:17px;font-weight:600;line-height:1.35">${esc(q.p)}</p>
        <div style="display:flex;flex-direction:column;gap:8px">${q.ops.map(o => `<button type="button" class="quiz-op ${Q.respondeu ? (o === q.certa ? "certa" : o === Q.respondeu ? "errada" : "") : ""}" data-op="${esc(o)}" ${Q.respondeu ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
        ${Q.respondeu ? `<button class="btn primario" type="button" id="qProx">${Q.i + 1 < Q.qs.length ? "Próxima" : "Ver resultado"}</button>` : ""}</section>`;
    }
  }
  return `<div class="vista"><div class="cab"><h2>Aprender</h2></div>
    <p class="meta">Para servir bem ao altar: o nome de cada coisa, o que acontece em cada parte da missa e o que cada função faz.</p>
    <div class="chips" role="group" aria-label="Assunto">${ABAS_APRENDER.map(([k, l]) => `<button class="chip" type="button" data-ap="${k}" aria-pressed="${secaoAprender === k}">${l}</button>`).join("")}</div>
    ${S.admin ? "" : cartaoMeuCaminho()}
    ${corpo}</div>`;
}
function ligarAprender(root) {
  $$("[data-zoom]", root).forEach(b => b.onclick = () => abrirZoom(b.dataset.zoom, b.querySelector("img")?.alt || ""));
  if (secaoAprender === "checklist") ligarCheckPapel(root);
  $$("[data-ap]", root).forEach(b => b.onclick = () => { secaoAprender = b.dataset.ap; S.animar = true; render(); });
  const c = $("#qComeca", root); if (c) c.onclick = () => { Q = montarQuiz(); render(); };
  $$("[data-op]", root).forEach(b => b.onclick = () => {
    const q = Q.qs[Q.i]; Q.respondeu = b.dataset.op;
    if (Q.respondeu === q.certa) { Q.acertos++; vibrar(12); } else vibrar([30, 40, 30]);
    render();
  });
  const p = $("#qProx", root); if (p) p.onclick = () => {
    Q.i++; Q.respondeu = null;
    if (Q.i >= Q.qs.length) { if (Q.acertos > Number(ls("quiz_recorde") || 0)) lsSet("quiz_recorde", String(Q.acertos)); if (Q.acertos >= 9) setTimeout(confete, 150); }
    render();
  };
}


/* ---------- Mais conteúdo do Aprender: orações, preparo do coroinha e como marcar o missal ---------- */
// Orações tradicionais da Igreja (domínio público) e orações curtas do serviço no altar
const ORACOES = [
  ["Pai-Nosso", "Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso Reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém."],
  ["Ave-Maria", "Ave, Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém."],
  ["Glória ao Pai", "Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém."],
  ["Santo Anjo", "Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Amém."],
  ["Vinde, Espírito Santo", "Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor. Enviai o vosso Espírito e tudo será criado, e renovareis a face da terra. Oremos: Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, concedei-nos que, no mesmo Espírito, saibamos o que é reto e gozemos sempre da sua consolação. Por Cristo, Senhor nosso. Amém."],
  ["Antes de servir", "Senhor Jesus, vou servir agora no teu altar. Dá-me um coração atento, mãos cuidadosas e silêncio para rezar. Que eu sirva por amor a Ti. Amém."],
  ["Depois de servir", "Obrigado, Senhor, por me deixar servir no teu altar. Perdoa minhas distrações e ajuda-me a ser melhor na próxima Missa. Amém."],
  ["A São Tarcísio", "São Tarcísio, que amaste tanto Jesus na Eucaristia, ensina-me a servir com respeito, coragem e fé. Rogai por nós. Amém."]
];
const JACULATORIAS = ["Jesus, eu confio em Vós.", "Senhor, aumentai a minha fé.", "Jesus Eucarístico, eu vos adoro.", "Maria, minha Mãe, ajudai-me a dizer sim a Deus.", "São Tarcísio, rogai por nós.", "Senhor, fazei de mim um bom coroinha."];
// O preparo do coroinha, em quatro momentos (resumo do checklist completo do coroinha)
const PREPARO = [
  ["Antes de chegar à igreja", ["Chegar no horário combinado", "Roupa adequada, limpo e bem apresentado", "Deixar a brincadeira para depois", "Lembrar que a igreja é casa de oração", "Preparar o coração para participar da Missa"]],
  ["Na sacristia", ["Cumprimentar com educação e falar baixo", "Perguntar qual será a sua função", "Vestir a túnica com cuidado", "Ouvir as orientações do coordenador", "Não brincar com objetos, vestes ou materiais da celebração", "Estar pronto antes do início da Missa"]],
  ["No altar", ["Silêncio durante a celebração", "Mãos juntas ou bem posicionadas", "Não conversar nem rir com os outros", "Caminhar com calma; sentar e levantar nos momentos certos", "Fazer reverência com respeito", "Prestar atenção ao padre e ao coordenador"]],
  ["Depois da Missa", ["Sair com calma e voltar à sacristia sem bagunça", "Tirar e guardar a túnica no lugar certo", "Ajudar a organizar o que foi usado", "Agradecer ao padre ou ao coordenador", "Agradecer a Deus por ter servido"]]
];
// Páginas do Missal Romano (Brasil, 3ª edição típica, 2023). Confira sempre no livro: a numeração é da edição usada pela paróquia.
const TRECHO = n => `https://github.com/Schneidr17/servir-altar-dados/blob/main/formacao/missal/${n}.pdf`;
const TRECHOS_MISSAL = {"Sempre": [["Ordinário da Missa", "ordinario"], ["Oração Eucarística I", "oe1"], ["II", "oe2"], ["III", "oe3"], ["IV", "oe4"], ["Aspersão", "aspersao"]],
  "Natal do Senhor (25/12)": [["Missas do Natal", "natal"], ["Prefácios do Natal", "prefacios-natal"]], "Sagrada Família": [["Missa", "sagrada-familia"]],
  "Santa Maria, Mãe de Deus (1º/1)": [["Missa", "mae-de-deus"]], "Imaculada Conceição (8/12) · padroeira": [["Missa", "imaculada"]],
  "Missas de Nossa Senhora": [["Comum de Nossa Senhora", "comum-maria"], ["Prefácios", "prefacios-maria"]], "Cristo Rei do Universo": [["Missa", "cristo-rei"]], "Advento": [["Prefácios", "prefacios-advento"]]};
const MISSAL = [
  ["Sempre", [["Ordinário da Missa", "429"], ["Oração Eucarística I (Cânon Romano)", "523"], ["Oração Eucarística II", "536"], ["Oração Eucarística III", "545"], ["Oração Eucarística IV", "554"], ["Prefácios dos domingos do Tempo Comum", "474"], ["Bênção e aspersão da água", "1224"]]],
  ["Natal do Senhor (25/12)", [["Missa da Vigília (24 à tarde)", "126"], ["Missa da Noite", "128"], ["Missa da Aurora", "130"], ["Missa do Dia", "132"], ["Prefácios do Natal I, II e III", "455-457"], ["Bênção solene: no fim de cada Missa", "127, 129, 131, 133"], ["Na Oração Eucarística I, o “Em comunhão” próprio do Natal", "525"]]],
  ["Sagrada Família", [["Próprio da Missa", "134"], ["Prefácio do Natal", "455-457"]]],
  ["Santa Maria, Mãe de Deus (1º/1)", [["Próprio da Missa", "138"], ["Prefácio da Virgem Maria I", "493"], ["Bênção solene", "139"]]],
  ["Imaculada Conceição (8/12) · padroeira", [["Próprio da Missa", "871"], ["Prefácio próprio da Imaculada", "873"], ["Depois da comunhão", "874"]]],
  ["Missas de Nossa Senhora", [["Comum da Bem-aventurada Virgem Maria", "892"], ["Prefácios da Virgem Maria I a V", "493-497"]]],
  ["Cristo Rei do Universo", [["Próprio da Missa", "425"], ["Prefácio próprio de Cristo Rei", "426"]]],
  ["Advento", [["Prefácios do Advento I, IA, II e IIA", "451-454"], ["24 de dezembro, Missa da manhã", "124"]]]
];
function vOracoes() {
  return `<section class="cartao" style="padding-block:4px">${ORACOES.map(([t, o]) => `<div class="verbete"><b>${esc(t)}</b><span class="meta" style="font-family:var(--f-verso);font-size:17px;line-height:1.4">${esc(o)}</span></div>`).join("")}</section>
    <section class="cartao"><span class="rotulo">Pequenas orações para o dia</span><div class="chips" style="margin-top:10px">${JACULATORIAS.map(j => `<span class="pilula voce" style="font-size:13px;padding:6px 12px">${esc(j)}</span>`).join("")}</div></section>`;
}
function vPreparo() {
  return PREPARO.map(([t, itens], k) => `<section class="cartao"><span class="rotulo">${k + 1}. ${esc(t)}</span>${itens.map(x => `<div class="parte" style="grid-template-columns:22px 1fr"><span style="color:var(--talha)">✓</span><span>${esc(x)}</span></div>`).join("")}</section>`).join("")
    + `<section class="faixa ouro">${IC.cruz}<div><b>Compromisso do coroinha</b> Servir no altar com amor, respeito e atenção, lembrando que estou diante de Deus.</div></section>`;
}
function vMissal() {
  return `<section class="faixa">${IC.info}<div><b>Para o cerimoniário marcar o missal.</b> Páginas do Missal Romano (Brasil, 2023). Confira sempre no livro antes da Missa. Em dúvida sobre uma celebração, pergunte à coordenação.</div></section>`
    + MISSAL.map(([t, itens]) => `<section class="cartao"><span class="rotulo">${esc(t)}</span>${itens.map(([n, p]) => `<div class="conta" style="margin-top:8px"><span>${esc(n)}</span><b class="num">p. ${esc(p)}</b></div>`).join("")}${TRECHOS_MISSAL[t] ? `<div class="chips" style="margin-top:12px">${TRECHOS_MISSAL[t].map(([r, f]) => `<a class="chip" href="${TRECHO(f)}" target="_blank" rel="noopener">📖 ${esc(r)}</a>`).join("")}</div>` : ""}</section>`).join("")
    + `<section class="cartao"><span class="rotulo">Missal completo</span><p class="meta" style="margin-top:6px">O livro inteiro é pesado (cerca de 100 MB). Prefira os trechos acima, que abrem rápido.</p><div class="chips" style="margin-top:10px"><a class="chip" href="https://github.com/Schneidr17/servir-altar-dados/blob/main/formacao/missal-romano-2023.pdf" target="_blank" rel="noopener">📕 Abrir o Missal completo</a></div></section>`;
}


/* ---------- Checklist para marcar, por função (fica salvo neste aparelho) ---------- */
const CHECK_PAPEIS = {
  "Coroinha": [
    ["Antes", ["Chegar no horário combinado", "Rezar um pouco e preparar o coração", "Vestir a túnica limpa e arrumada", "Perguntar ao cerimoniário qual é a minha função"]],
    ["Na Missa", ["Silêncio e mãos postas", "Sentar, levantar e ajoelhar junto com todos", "Prestar atenção ao cerimoniário", "Fazer minha função com calma"]],
    ["Depois", ["Voltar à sacristia sem bagunça", "Guardar a túnica dobrada no lugar", "Agradecer a Deus por ter servido"]]
  ],
  "Acólito": [
    ["Antes", ["Rezar e preparar o coração", "Conferir a credência: cálice, patena, pala, corporal e sanguíneo", "Âmbula com hóstias suficientes", "Galhetas com vinho e água", "Jarra, bacia e manustérgio do lavabo", "Velas do altar acesas", "Se for missa solene: carvão aceso e naveta com incenso"]],
    ["Na Missa", ["Ajudar na preparação das oferendas", "Lavabo com calma", "Recolher os objetos depois da comunhão"]],
    ["Depois", ["Guardar os objetos com cuidado", "Apagar as velas", "Deixar a credência em ordem"]]
  ],
  "Cerimoniário": [
    ["Oração", ["Rezar e preparar o coração antes de organizar"]],
    ["Preparar o missal", ["Oração do dia (coleta)", "Ritos iniciais", "Prefácio", "Oração eucarística", "Rito da comunhão", "Bênção solene, se houver", "Outro rito além da Missa, se houver (bênção, procissão, batizado…)", "Conferir todas as páginas marcadas"]],
    ["Combinar com a equipe", ["Avisar o coral qual será a oração eucarística", "Avisar a equipe de liturgia qual será a oração eucarística", "Combinar com o padre o que muda nesta celebração"]],
    ["Organizar os servidores", ["Definir a função de cada um", "Quem fica na credência", "Quem toca a sineta", "Turíbulo e naveta, se for missa solene", "Conferir se todos chegaram e estão bem vestidos"]]
  ]
};
let papelCheck = null;
function vCheckPapel() {
  const papel = papelCheck || ls("papel_check") || "Coroinha", chave = "ck_" + papel + "_" + hoje();
  let feito = []; try { feito = JSON.parse(ls(chave) || "[]"); } catch (e) {}
  const grupos = CHECK_PAPEIS[papel], total = grupos.reduce((s, g) => s + g[1].length, 0);
  let n = 0;
  return `<div class="chips" role="group" aria-label="Função">${Object.keys(CHECK_PAPEIS).map(p => `<button class="chip" type="button" data-papel="${p}" aria-pressed="${p === papel}">${p}</button>`).join("")}</div>
    <section class="cartao"><div class="cab"><span class="rotulo">Checklist de hoje · ${esc(papel)}</span><button class="btn sm leve" type="button" id="ckZera">Recomeçar</button></div>
      <div class="quiz-barra" style="margin:10px 0"><i style="width:${Math.round(feito.length / total * 100)}%"></i></div>
      ${grupos.map(([g, itens]) => `<span class="rotulo" style="margin-top:10px">${esc(g)}</span><div class="checklist" style="margin-top:6px">${itens.map(x => { const i = n++; return `<button type="button" class="item-check ${feito.includes(i) ? "ok" : ""}" data-ckp="${i}"><span class="caixa-ck">${feito.includes(i) ? IC.check : ""}</span>${esc(x)}</button>`; }).join("")}</div>`).join("")}
      <p class="nota" style="margin-top:10px">${feito.length === total ? "Tudo pronto. Bom serviço! 🙏" : `${feito.length} de ${total} conferidos. Fica salvo neste celular até amanhã.`}</p></section>`;
}
function ligarCheckPapel(root) {
  const papel = papelCheck || ls("papel_check") || "Coroinha", chave = "ck_" + papel + "_" + hoje();
  $$("[data-papel]", root).forEach(b => b.onclick = () => { papelCheck = b.dataset.papel; lsSet("papel_check", papelCheck); render(); });
  $$("[data-ckp]", root).forEach(b => b.onclick = () => {
    let feito = []; try { feito = JSON.parse(ls(chave) || "[]"); } catch (e) {}
    const i = Number(b.dataset.ckp); feito = feito.includes(i) ? feito.filter(x => x !== i) : [...feito, i];
    lsSet(chave, JSON.stringify(feito)); vibrar(6);
    const total = CHECK_PAPEIS[papel].reduce((s, g) => s + g[1].length, 0); if (feito.length === total) confete();
    render();
  });
  const z = $("#ckZera", root); if (z) z.onclick = () => { lsSet(chave, null); render(); };
}

/* ---------- Tempo litúrgico: a roda do ano ---------- */
const TEMPOS_ANO = [
  ["Advento", "roxo", 4, "Quatro domingos de espera e preparação para o Natal. No 3º domingo (Gaudete) pode-se usar rosa."],
  ["Natal", "branco", 3, "Do Natal ao Batismo do Senhor: Sagrada Família, Santa Maria Mãe de Deus e Epifania."],
  ["Tempo Comum", "verde", 7, "Primeira parte: Jesus começa a pregar e a chamar os discípulos."],
  ["Quaresma", "roxo", 6, "Da Quarta-feira de Cinzas à Semana Santa: conversão, oração, jejum e caridade. No 4º domingo (Laetare) pode-se usar rosa."],
  ["Tríduo Pascal", "vermelho", 1, "Quinta-feira Santa (branco), Sexta-feira da Paixão (vermelho) e Vigília Pascal (branco): o centro de todo o ano."],
  ["Páscoa", "branco", 7, "Cinquenta dias de alegria pela Ressurreição, com a Ascensão, até Pentecostes (vermelho)."],
  ["Tempo Comum", "verde", 26, "Segunda parte: revivemos tudo o que Jesus disse e fez, até Cristo Rei."]
];
const HEX_COR = { roxo: "#6b3fa0", branco: "#e8dcb4", verde: "#2f7d4f", vermelho: "#b3261e" };
function vTempos() {
  const L = Liturgia.dia(hoje()), total = TEMPOS_ANO.reduce((s, t) => s + t[2], 0);
  let ac = 0;
  const fatias = TEMPOS_ANO.map(t => { const a = ac / total * 360; ac += t[2]; return `${HEX_COR[t[1]]} ${a}deg ${ac / total * 360}deg`; }).join(",");
  const atual = L.tempo === "Tempo do Natal" ? "Natal" : L.tempo === "Tempo Pascal" ? "Páscoa" : L.tempo === "Semana Santa" ? "Quaresma" : L.tempo;
  return `<section class="cartao" style="display:flex;flex-direction:column;align-items:center;gap:12px">
      <span class="rotulo">O ano litúrgico</span>
      <button type="button" class="zoom-img" data-zoom="img/ano-liturgico.jpg" aria-label="Ampliar a roda do ano litúrgico"><img src="img/ano-liturgico.jpg" alt="Roda do ano litúrgico: ciclo do Natal, ciclo da Páscoa e Tempo Comum" loading="lazy"></button>
      <span class="nota">Toque na imagem para ampliar. Hoje: <b>${esc(L.tempo)}</b> · ${esc(L.corNome)}</span>
      <p class="nota" style="text-align:center">O ano da Igreja começa no 1º Domingo do Advento. Ele tem dois grandes ciclos, o do <b>Natal</b> e o da <b>Páscoa</b>, e o <b>Tempo Comum</b> entre eles. No centro de tudo está o Mistério Pascal de Jesus, que celebramos em cada Eucaristia.</p></section>
    <section class="cartao" style="padding-block:4px">${TEMPOS_ANO.map(([n, c, , d]) => `<div class="verbete" style="flex-direction:row;gap:12px;align-items:flex-start"><span class="pinta ${c === "branco" ? "branco" : ""}" style="--lit:${HEX_COR[c]};width:22px;height:22px;margin-top:2px"></span><span><b>${esc(n)}${n === atual ? ' <span class="pilula voce">Agora</span>' : ""}</b><br><span class="meta">${esc(d)}</span></span></div>`).join("")}</section>`;
}

/* ---------- Orações organizadas ---------- */
const GRUPOS_ORACOES = [
  ["Orações básicas", ["Pai-Nosso", "Ave-Maria", "Glória ao Pai", "Santo Anjo", "Vinde, Espírito Santo"]],
  ["No serviço do altar", ["Antes de servir", "Depois de servir"]],
  ["Nosso padroeiro", ["A São Tarcísio"]]
];
function vOracoes2() {
  const por = Object.fromEntries(ORACOES);
  return GRUPOS_ORACOES.map(([g, nomes]) => `<section class="cartao" style="padding-block:4px"><div class="verbete"><span class="rotulo">${esc(g)}</span></div>${nomes.map(n => `<details class="verbete oracao"><summary><b>${esc(n)}</b></summary><p style="font-family:var(--f-verso);font-size:18px;line-height:1.45;margin-top:6px">${esc(por[n])}</p></details>`).join("")}</section>`).join("")
    + `<section class="cartao"><span class="rotulo">Pequenas orações para o dia</span><div class="chips" style="margin-top:10px">${JACULATORIAS.map(j => `<span class="pilula voce" style="font-size:13px;padding:6px 12px">${esc(j)}</span>`).join("")}</div></section>`;
}


/* ---------- Fotos dos objetos (Wikimedia Commons) e visualizador com zoom ---------- */
const FOTO_BASE = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const FOTOS_OBJ = {
  "Cálice": "6/6a/Liturgical_vessel_Chalice_%2CPaten_%2CCiborium_Cruets_and_Bible.jpg",
  "Patena": "8/80/Paten_MET_sf1987-442-1s3.jpg",
  "Âmbula (cibório)": "a/ae/Ciborium_MET_DP168800-01.jpg",
  "Galhetas": "0/02/Holy_water_and_wine_for_Mass.jpg",
  "Lavabo": "1/11/Ewer%2C_or_lavabo.JPG",
  "Corporal": "e/eb/Korporale_in_cruce_salus_%281%29.jpg",
  "Missal": "b/b9/Missale_Romanum_-_Nat%C3%A9rcia_-_MG_-_1904_-_01.jpg",
  "Lecionário": "0/03/Lectionary_Cover.JPG",
  "Turíbulo": "9/9d/Incense_censer_2.jpg",
  "Naveta": "c/c4/French_-_Incense_Boat_-_Walters_44701_-_Three_Quarter.jpg",
  "Sineta": "7/71/Catholic_Picture_Dictionary_%28Pfeiffer%29_-_Altar_bell.jpg",
  "Credência": "9/97/Credence_table.jpg",
  "Círio Pascal": "2/2f/Paschal_candle01.JPG",
  "Teca": "a/aa/Pyx_MET_sf32-100-283s2.jpg",
  "Ostensório": "a/a6/Ostens%C3%B3rio_do_IV_Congresso_Eucar%C3%ADstico_Nacional_%281942%29%2C_Museu_de_Arte_Sacra_de_S%C3%A3o_Paulo.jpg",
  "Cruz processional": "3/39/Processional_cross_from_Lye_Church%2C_Sweden%2C_now_in_the_Swedish_History_Museum.jpg"
};
function abrirZoom(src, alt) {
  const v = document.createElement("div"); v.className = "zoom-tela"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", alt || "Imagem ampliada");
  v.innerHTML = `<button type="button" class="zoom-fecha" aria-label="Fechar">✕</button><div class="zoom-area"><img src="${src}" alt="${esc(alt)}"></div><span class="zoom-dica">Toque duas vezes ou use dois dedos para aproximar</span>`;
  const img = v.querySelector("img"), area = v.querySelector(".zoom-area"); let z = 1;
  img.ondblclick = img.onclick = e => { if (e.type === "click" && e.detail < 2) return; z = z === 1 ? 2.5 : 1; img.style.width = z * 100 + "%"; area.classList.toggle("ampliada", z > 1); };
  const fecha = () => { v.remove(); document.removeEventListener("keydown", esc_); };
  const esc_ = e => { if (e.key === "Escape") fecha(); };
  v.querySelector(".zoom-fecha").onclick = fecha; document.addEventListener("keydown", esc_);
  document.body.appendChild(v);
}
