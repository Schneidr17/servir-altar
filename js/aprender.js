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
    ["Círio Pascal", "Vela grande acesa no Tempo Pascal, nos batizados e nas exéquias. É sinal de Cristo ressuscitado."]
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
const ABAS_APRENDER = [["checklist", "Checklist"], ["objetos", "Objetos"], ["missa", "Partes da missa"], ["funcoes", "Funções"], ["cores", "Cores e gestos"], ["quiz", "Quiz"]];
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
