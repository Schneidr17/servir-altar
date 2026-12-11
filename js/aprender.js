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
const ABAS_APRENDER = [["preparo", "Preparo"], ["checklist", "Checklist"], ["oracoes", "Orações"], ["objetos", "Objetos"], ["missal", "Missal"], ["missa", "Partes da missa"], ["funcoes", "Funções"], ["cores", "Cores e gestos"], ["quiz", "Quiz"]];
let secaoAprender = "objetos", Q = null;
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
  if (secaoAprender === "oracoes") corpo = vOracoes();
  if (secaoAprender === "missal") corpo = vMissal();
  if (secaoAprender === "checklist") corpo = `<p class="nota">O que cada função confere na sacristia antes da missa. Na sua escala, toque em “Checklist” para ir marcando.</p>${vChecklistAprender()}`;
  if (secaoAprender === "objetos") corpo = `<section class="cartao" style="padding-block:4px">${A.objetos.map(([n, d, dica]) => `<div class="verbete"><b>${esc(n)}</b><span class="meta">${esc(d)}</span>${dica ? `<span class="nota">💡 ${esc(dica)}</span>` : ""}</div>`).join("")}</section>`;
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
    <div class="chips rola" role="group" aria-label="Assunto">${ABAS_APRENDER.map(([k, l]) => `<button class="chip" type="button" data-ap="${k}" aria-pressed="${secaoAprender === k}">${l}</button>`).join("")}</div>
    ${S.admin ? "" : cartaoMeuCaminho()}
    ${corpo}</div>`;
}
function ligarAprender(root) {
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
    + MISSAL.map(([t, itens]) => `<section class="cartao"><span class="rotulo">${esc(t)}</span>${itens.map(([n, p]) => `<div class="conta" style="margin-top:8px"><span>${esc(n)}</span><b class="num">p. ${esc(p)}</b></div>`).join("")}</section>`).join("");
}
