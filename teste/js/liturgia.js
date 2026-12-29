/* Calendário litúrgico do Rito Romano, como é celebrado no Brasil.
   Para cada dia devolve o tempo litúrgico, a cor dos paramentos e a celebração (quando houver).
   Inclui as datas móveis (Páscoa, Cinzas, Pentecostes, Corpus Christi, Advento...) e as festas
   fixas cuja data não muda no Brasil. Festas que a CNBB transfere para o domingo ficam de fora. */
const Liturgia = (() => {
  const D = (y, m, d) => new Date(y, m - 1, d);
  const mais = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const dias = (a, b) => Math.round((b - a) / 864e5);
  const igual = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const ord = n => n + "º";

  const CORES = {
    verde:    { nome: "Verde",    hex: "#2f7d4f" },
    roxo:     { nome: "Roxo",     hex: "#6b3fa0" },
    branco:   { nome: "Branco",   hex: "#f3ead0" },
    vermelho: { nome: "Vermelho", hex: "#b3261e" },
    rosa:     { nome: "Rosa",     hex: "#d47a9e" }
  };

  // Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher, calendário gregoriano)
  function pascoa(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return D(y, mes, dia);
  }
  // 1º Domingo do Advento: o quarto domingo antes do Natal
  function advento(y) { const n = D(y, 12, 25), w = n.getDay(); return mais(n, -(w === 0 ? 28 : w + 21)); }
  // No Brasil a Epifania é no domingo entre 2 e 8 de janeiro
  function epifania(y) { for (let d = 2; d <= 8; d++) { const x = D(y, 1, d); if (x.getDay() === 0) return x; } }
  // Batismo do Senhor: domingo depois da Epifania, ou segunda-feira se a Epifania cair em 7 ou 8
  function batismo(y) { const e = epifania(y); return e.getDate() >= 7 ? mais(e, 1) : mais(e, 7); }
  // Sagrada Família: domingo na oitava do Natal, ou 30/12 quando o Natal cai no domingo
  function sagradaFamilia(y) { for (let d = 26; d <= 31; d++) { const x = D(y, 12, d); if (x.getDay() === 0) return x; } return D(y, 12, 30); }

  function dia(s) {
    const [Y, M, Dd] = s.split("-").map(Number);
    const d = D(Y, M, Dd), domingo = d.getDay() === 0;
    const P = pascoa(Y), cinzas = mais(P, -46), ramos = mais(P, -7), quinta = mais(P, -3);
    const pentecostes = mais(P, 49), A = advento(Y), natal = D(Y, 12, 25), bat = batismo(Y);

    let tempo, cor, celebracao = "", extra = "";

    // 1. Tempo litúrgico
    if (d <= bat) { tempo = "Tempo do Natal"; cor = "branco"; }
    else if (d < cinzas) { tempo = "Tempo Comum"; cor = "verde"; }
    else if (d < ramos) { tempo = "Quaresma"; cor = "roxo"; }
    else if (d < quinta) { tempo = "Semana Santa"; cor = "roxo"; }
    else if (d < P) { tempo = "Tríduo Pascal"; cor = "branco"; }
    else if (d <= pentecostes) { tempo = "Tempo Pascal"; cor = "branco"; }
    else if (d < A) { tempo = "Tempo Comum"; cor = "verde"; }
    else if (d < natal) { tempo = "Advento"; cor = "roxo"; }
    else { tempo = "Tempo do Natal"; cor = "branco"; }

    // 2. Nome dos domingos
    if (domingo) {
      if (tempo === "Advento") {
        const n = 1 + dias(A, d) / 7; celebracao = ord(n) + " Domingo do Advento";
        if (n === 3) { celebracao += " (Gaudete)"; cor = "rosa"; extra = "Pode-se usar roxo ou rosa."; }
      } else if (tempo === "Quaresma") {
        const n = 1 + dias(mais(cinzas, 4), d) / 7; celebracao = ord(n) + " Domingo da Quaresma";
        if (n === 4) { celebracao += " (Laetare)"; cor = "rosa"; extra = "Pode-se usar roxo ou rosa."; }
      } else if (tempo === "Tempo Pascal" && !igual(d, P) && !igual(d, pentecostes)) {
        celebracao = ord(1 + dias(P, d) / 7) + " Domingo da Páscoa";
      } else if (tempo === "Tempo Comum") {
        if (d > pentecostes) celebracao = ord(34 - dias(d, mais(A, -7)) / 7) + " Domingo do Tempo Comum";
        else { const prim = mais(bat, bat.getDay() === 0 ? 7 : 6); celebracao = ord(2 + Math.floor(dias(prim, d) / 7)) + " Domingo do Tempo Comum"; }
      }
    }

    // 3. Festas fixas que valem no Brasil (só onde têm precedência)
    const fixa = (m, dd) => M === m && Dd === dd;
    const protegido = tempo === "Semana Santa" || tempo === "Tríduo Pascal" || (d >= P && d <= mais(P, 7));
    if (!protegido) {
      if (fixa(2, 2)) { celebracao = "Apresentação do Senhor"; cor = "branco"; }
      if (fixa(8, 6)) { celebracao = "Transfiguração do Senhor"; cor = "branco"; }
      if (fixa(9, 14)) { celebracao = "Exaltação da Santa Cruz"; cor = "vermelho"; }
      if (fixa(10, 12)) { celebracao = "Nossa Senhora Aparecida, Padroeira do Brasil"; cor = "branco"; }
      if (fixa(11, 2)) { celebracao = "Comemoração dos Fiéis Defuntos"; cor = "roxo"; extra = "Também se usa preto."; }
      // Imaculada Conceição: se cair num domingo do Advento, passa para a segunda-feira
      const imac = D(Y, 12, 8), imacDia = imac.getDay() === 0 ? mais(imac, 1) : imac;
      if (igual(d, imacDia)) { celebracao = "Imaculada Conceição de Nossa Senhora"; cor = "branco"; extra = "Padroeira da nossa paróquia."; }
      else if (fixa(12, 8)) extra = "A Imaculada Conceição passa para amanhã, segunda-feira.";
    }
    if (fixa(8, 15)) extra = "Dia de São Tarcísio, padroeiro dos coroinhas.";
    if (fixa(12, 24)) extra = "A Missa da noite (Vigília do Natal) já usa branco.";

    // 4. Datas móveis e grandes solenidades (têm a maior precedência)
    const movel = [
      [cinzas, "Quarta-feira de Cinzas", "roxo"],
      [ramos, "Domingo de Ramos e da Paixão", "vermelho"],
      [quinta, "Quinta-feira Santa · Ceia do Senhor", "branco"],
      [mais(P, -2), "Sexta-feira da Paixão do Senhor", "vermelho"],
      [mais(P, -1), "Sábado Santo · Vigília Pascal", "branco"],
      [P, "Domingo de Páscoa", "branco"],
      [mais(P, 42), "Ascensão do Senhor", "branco"],
      [pentecostes, "Domingo de Pentecostes", "vermelho"],
      [mais(P, 56), "Santíssima Trindade", "branco"],
      [mais(P, 60), "Corpus Christi", "branco"],
      [mais(A, -7), "Nosso Senhor Jesus Cristo, Rei do Universo", "branco"],
      [natal, "Natal do Senhor", "branco"],
      [sagradaFamilia(Y), "Sagrada Família", "branco"],
      [D(Y, 1, 1), "Santa Maria, Mãe de Deus", "branco"],
      [epifania(Y), "Epifania do Senhor", "branco"],
      [bat, "Batismo do Senhor", "branco"]
    ];
    for (const [data, nome, c] of movel) if (igual(d, data)) { celebracao = nome; cor = c; extra = ""; }
    if (d > P && d < mais(P, 7)) { celebracao = "Oitava da Páscoa"; cor = "branco"; }
    if (tempo === "Advento" && M === 12 && Dd >= 17 && Dd <= 23 && !domingo && !celebracao) extra = "Semana da preparação próxima para o Natal.";

    return { data: s, tempo, cor, corNome: CORES[cor].nome, hex: CORES[cor].hex, celebracao, extra, domingo };
  }

  // Missa de sábado à tarde/noite já é a do domingo (missa vespertina), com a cor do domingo
  function missa(s, hora) {
    const [Y, M, Dd] = s.split("-").map(Number), d = D(Y, M, Dd);
    if (d.getDay() === 6 && hora && hora >= "17:00") {
      const dom = mais(d, 1), k = dom.getFullYear() + "-" + String(dom.getMonth() + 1).padStart(2, "0") + "-" + String(dom.getDate()).padStart(2, "0");
      return { ...dia(k), vespertina: true };
    }
    if (M === 12 && Dd === 24 && hora && hora >= "17:00") return { ...dia(s), cor: "branco", corNome: "Branco", hex: CORES.branco.hex, celebracao: "Vigília do Natal", extra: "" };
    return dia(s);
  }

  return { dia, missa, pascoa, advento, CORES };
})();
if (typeof module !== "undefined") module.exports = Liturgia;
