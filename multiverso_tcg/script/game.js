const DADOS_FALLBACK = {
  personagens: [
    { id: "dbz_goku", nome: "Goku", franquia: "DBZ", tags: ["Saiyajin"], energia: 60, atributos: { forca: 65, energia_espiritual: 75, velocidade: 65, disciplina: 60 }, imagem: "images/cards/personagens/goku.jpeg" },
    { id: "dbz_vegeta", nome: "Vegeta", franquia: "DBZ", tags: ["Saiyajin"], energia: 55, atributos: { forca: 70, energia_espiritual: 75, velocidade: 65, disciplina: 55 }, imagem: "images/cards/personagens/vegeta.jpeg" },
    { id: "dbz_gohan", nome: "Gohan", franquia: "DBZ", tags: ["Saiyajin"], energia: 58, atributos: { forca: 64, energia_espiritual: 76, velocidade: 66, disciplina: 68 }, imagem: "images/cards/personagens/gohan.jpeg" },
    { id: "dbz_piccolo", nome: "Piccolo", franquia: "DBZ", tags: ["Namekuseijin"], energia: 62, atributos: { forca: 62, energia_espiritual: 70, velocidade: 62, disciplina: 76 }, imagem: "images/cards/personagens/piccolo.jpeg" },
    { id: "dbz_trunks", nome: "Trunks do Futuro", franquia: "DBZ", tags: ["Saiyajin"], energia: 56, atributos: { forca: 67, energia_espiritual: 70, velocidade: 72, disciplina: 64 }, imagem: "images/cards/personagens/trunks.jpeg" },
    { id: "dbz_freeza", nome: "Freeza", franquia: "DBZ", tags: ["Vilão"], energia: 60, atributos: { forca: 64, energia_espiritual: 78, velocidade: 70, disciplina: 66 }, imagem: "images/cards/personagens/freeza.jpeg" },
    { id: "dbz_cell", nome: "Cell", franquia: "DBZ", tags: ["Androide"], energia: 65, atributos: { forca: 68, energia_espiritual: 72, velocidade: 60, disciplina: 65 }, imagem: "images/cards/personagens/cell.jpeg" },

    { id: "ss_seiya", nome: "Seiya de Pégaso", franquia: "SS", tags: ["Bronze"], energia: 55, atributos: { forca: 58, energia_espiritual: 68, velocidade: 78, disciplina: 62 }, imagem: "images/cards/personagens/seiya.jpeg" },
    { id: "ss_shiryu", nome: "Shiryu de Dragão", franquia: "SS", tags: ["Bronze"], energia: 60, atributos: { forca: 66, energia_espiritual: 68, velocidade: 68, disciplina: 74 }, imagem: "images/cards/personagens/shiryu.jpeg" },
    { id: "ss_hyoga", nome: "Hyoga de Cisne", franquia: "SS", tags: ["Bronze"], energia: 56, atributos: { forca: 56, energia_espiritual: 72, velocidade: 72, disciplina: 70 }, imagem: "images/cards/personagens/hyoga.jpeg" },
    { id: "ss_shun", nome: "Shun de Andrômeda", franquia: "SS", tags: ["Bronze"], energia: 58, atributos: { forca: 52, energia_espiritual: 74, velocidade: 66, disciplina: 76 }, imagem: "images/cards/personagens/shun.jpeg" },
    { id: "ss_ikki", nome: "Ikki de Fênix", franquia: "SS", tags: ["Bronze"], energia: 62, atributos: { forca: 68, energia_espiritual: 74, velocidade: 70, disciplina: 65 }, imagem: "images/cards/personagens/ikki.jpeg" },
    { id: "ss_saga", nome: "Saga de Gêmeos", franquia: "SS", tags: ["Ouro"], energia: 65, atributos: { forca: 66, energia_espiritual: 80, velocidade: 75, disciplina: 70 }, imagem: "images/cards/personagens/saga.jpeg" },
    { id: "ss_shaka", nome: "Shaka de Virgem", franquia: "SS", tags: ["Ouro"], energia: 64, atributos: { forca: 58, energia_espiritual: 82, velocidade: 74, disciplina: 82 }, imagem: "images/cards/personagens/shaka.jpeg" }
  ],
  cartas_deck: [
    { id: "atk_dbz_01", nome: "Kamehameha", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dono: "dbz_goku", dano_base: 15, bonus: { atributo: "energia_espiritual", minimo: 70, dano_extra: 12 }, descricao: "Distância (sem contra-ataque): 15 dano (+12 se Ki >= 70).", imagem: "images/cards/skills/atk_dbz_01.jpeg" },
    { id: "atk_dbz_02", nome: "Final Flash", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dono: "dbz_vegeta", dano_base: 18, bonus: { atributo: "forca", minimo: 68, dano_extra: 10 }, descricao: "Distância: 18 dano (+10 se FOR >= 68).", imagem: "images/cards/skills/atk_dbz_02.jpeg" },
    { id: "atk_dbz_03", nome: "Kamehameha Solar", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dono: "dbz_cell", dano_base: 16, bonus: { atributo: "disciplina", minimo: 62, dano_extra: 11 }, descricao: "Distância: 16 dano (+11 se DISC >= 62).", imagem: "images/cards/skills/atk_dbz_03.jpeg" },
    { id: "atk_dbz_04", nome: "Masenko", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dono: "dbz_gohan", dano_base: 14, bonus: { atributo: "energia_espiritual", minimo: 68, dano_extra: 12 }, descricao: "Distância: 14 dano (+12 se Ki >= 68).", imagem: "images/cards/skills/atk_dbz_04.jpeg" },
    { id: "atk_dbz_05", nome: "Makankosappo", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dono: "dbz_piccolo", dano_base: 16, bonus: { atributo: "disciplina", minimo: 70, dano_extra: 14 }, descricao: "Distância: 16 dano (+14 se DISC >= 70).", imagem: "images/cards/skills/atk_dbz_05.jpeg" },
    { id: "atk_dbz_06", nome: "Burning Attack", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dono: "dbz_trunks", dano_base: 15, bonus: { atributo: "velocidade", minimo: 68, dano_extra: 11 }, descricao: "Distância: 15 dano (+11 se VEL >= 68).", imagem: "images/cards/skills/atk_dbz_06.jpeg" },
    { id: "atk_dbz_07", nome: "Supernova", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dono: "dbz_freeza", dano_base: 19, bonus: { atributo: "energia_espiritual", minimo: 74, dano_extra: 12 }, descricao: "Distância: 19 dano (+12 se Ki >= 74).", imagem: "images/cards/skills/atk_dbz_07.jpeg" },
    { id: "hab_dbz_01", nome: "Teletransporte", franquia: "DBZ", tipo: "transformacao", dono: "dbz_goku", modificadores: { forca: 0, energia_espiritual: 5, velocidade: 20, disciplina: 10 }, descricao: "VEL +20, DISC +10, KI +5.", imagem: "images/cards/skills/hab_dbz_01.jpeg" },
    { id: "hab_dbz_02", nome: "Super Saiyajin", franquia: "DBZ", tipo: "transformacao", dono: "dbz_vegeta", modificadores: { forca: 15, energia_espiritual: 15, velocidade: 10, disciplina: 5 }, descricao: "FOR/KI +15, VEL +10, DISC +5.", imagem: "images/cards/skills/hab_dbz_02.jpeg" },
    { id: "hab_dbz_03", nome: "Forma Dourada", franquia: "DBZ", tipo: "transformacao", dono: "dbz_freeza", modificadores: { forca: 18, energia_espiritual: 18, velocidade: 12, disciplina: 8 }, descricao: "FOR/KI +18, VEL +12, DISC +8.", imagem: "images/cards/skills/hab_dbz_03.jpeg" },
    { id: "hab_dbz_04", nome: "Regeneração Namek", franquia: "DBZ", tipo: "item", dono: "dbz_piccolo", efeito: { acao: "curar_valor", valor: 20 }, descricao: "Restaura +20 HP.", imagem: "images/cards/skills/hab_dbz_04.jpeg" },
    { id: "hab_dbz_05", nome: "Kaioken", franquia: "DBZ", tipo: "transformacao", dono: "dbz_gohan", modificadores: { forca: 12, energia_espiritual: 12, velocidade: 15, disciplina: 0 }, descricao: "VEL +15, FOR/KI +12.", imagem: "images/cards/skills/hab_dbz_05.jpeg" },
    { id: "item_dbz_01", nome: "Semente dos Deuses", franquia: "DBZ", tipo: "item", efeito: { acao: "curar_total" }, descricao: "Restaura toda a Energia.", imagem: "images/cards/Itens/item_dbz_01.jpeg" },
    { id: "item_dbz_02", nome: "Bastão Mágico", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "FOR +15.", imagem: "images/cards/Itens/item_dbz_02.jpeg" },
    { id: "item_dbz_03", nome: "Rastreador", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 15 }, descricao: "DISC +15.", imagem: "images/cards/Itens/item_dbz_03.jpeg" },

    { id: "atk_ss_01", nome: "Meteoro de Pégaso", franquia: "SS", tipo: "ataque", alcance: "corpo", dono: "ss_seiya", dano_base: 14, bonus: { atributo: "velocidade", minimo: 70, dano_extra: 12 }, descricao: "Físico (adjacente): 14 dano (+12 se VEL >= 70).", imagem: "images/cards/skills/atk_ss_01.jpeg" },
    { id: "atk_ss_02", nome: "Ave Fênix", franquia: "SS", tipo: "ataque", alcance: "distancia", dono: "ss_ikki", dano_base: 17, bonus: { atributo: "energia_espiritual", minimo: 72, dano_extra: 11 }, descricao: "Distância: 17 dano (+11 se Cosmo >= 72).", imagem: "images/cards/skills/atk_ss_02.jpeg" },
    { id: "atk_ss_03", nome: "Explosão Galáctica", franquia: "SS", tipo: "ataque", alcance: "distancia", dono: "ss_saga", dano_base: 19, bonus: { atributo: "energia_espiritual", minimo: 75, dano_extra: 12 }, descricao: "Distância: 19 dano (+12 se Cosmo >= 75).", imagem: "images/cards/skills/atk_ss_03.jpeg" },
    { id: "atk_ss_04", nome: "Cólera do Dragão", franquia: "SS", tipo: "ataque", alcance: "corpo", dono: "ss_shiryu", dano_base: 16, bonus: { atributo: "forca", minimo: 64, dano_extra: 11 }, descricao: "Físico (adjacente): 16 dano (+11 se FOR >= 64).", imagem: "images/cards/skills/atk_ss_04.jpeg" },
    { id: "atk_ss_05", nome: "Execução Aurora", franquia: "SS", tipo: "ataque", alcance: "distancia", dono: "ss_hyoga", dano_base: 16, bonus: { atributo: "disciplina", minimo: 68, dano_extra: 12 }, descricao: "Distância: 16 dano (+12 se DISC >= 68).", imagem: "images/cards/skills/atk_ss_05.jpeg" },
    { id: "atk_ss_06", nome: "Corrente de Andrômeda", franquia: "SS", tipo: "ataque", alcance: "distancia", dono: "ss_shun", dano_base: 14, bonus: { atributo: "disciplina", minimo: 70, dano_extra: 13 }, descricao: "Distância: 14 dano (+13 se DISC >= 70).", imagem: "images/cards/skills/atk_ss_06.jpeg" },
    { id: "atk_ss_07", nome: "Tesouro do Céu", franquia: "SS", tipo: "ataque", alcance: "distancia", dono: "ss_shaka", dano_base: 18, bonus: { atributo: "energia_espiritual", minimo: 76, dano_extra: 13 }, descricao: "Distância: 18 dano (+13 se Cosmo >= 76).", imagem: "images/cards/skills/atk_ss_07.jpeg" },
    { id: "hab_ss_01", nome: "Despertar do Cosmo", franquia: "SS", tipo: "transformacao", dono: "ss_seiya", modificadores: { forca: 10, energia_espiritual: 20, velocidade: 15, disciplina: 10 }, descricao: "Cosmo +20, VEL +15, FOR/DISC +10.", imagem: "images/cards/skills/hab_ss_01.jpeg" },
    { id: "hab_ss_02", nome: "Outra Dimensão", franquia: "SS", tipo: "transformacao", dono: "ss_saga", modificadores: { forca: 5, energia_espiritual: 15, velocidade: 10, disciplina: 20 }, descricao: "DISC +20, Cosmo +15, VEL +10.", imagem: "images/cards/skills/hab_ss_02.jpeg" },
    { id: "hab_ss_03", nome: "Armadura Divina", franquia: "SS", tipo: "transformacao", dono: "ss_ikki", modificadores: { forca: 15, energia_espiritual: 18, velocidade: 15, disciplina: 15 }, descricao: "Cosmo +18, outros +15.", imagem: "images/cards/skills/hab_ss_03.jpeg" },
    { id: "hab_ss_04", nome: "Sétimo Sentido", franquia: "SS", tipo: "transformacao", dono: "ss_shiryu", modificadores: { forca: 12, energia_espiritual: 16, velocidade: 18, disciplina: 12 }, descricao: "VEL +18, Cosmo +16.", imagem: "images/cards/skills/hab_ss_04.jpeg" },
    { id: "hab_ss_05", nome: "Oitavo Sentido", franquia: "SS", tipo: "transformacao", dono: "ss_shaka", modificadores: { forca: 14, energia_espiritual: 22, velocidade: 16, disciplina: 18 }, descricao: "Cosmo +22, DISC +18.", imagem: "images/cards/skills/hab_ss_05.jpeg" },
    { id: "item_ss_01", nome: "Armadura de Sagitário", franquia: "SS", tipo: "item", efeito: { acao: "curar_valor", valor: 25 }, descricao: "Restaura +25 HP.", imagem: "images/cards/Itens/item_ss_01.jpeg" },
    { id: "item_ss_02", nome: "Báculo de Atena", franquia: "SS", tipo: "item", efeito: { acao: "curar_total" }, descricao: "Restaura toda a Energia.", imagem: "images/cards/Itens/item_ss_02.jpeg" },
    { id: "item_ss_03", nome: "Espada de Libra", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "FOR +15.", imagem: "images/cards/Itens/item_ss_03.jpeg" }
  ]
};

const ROWS = 4;
const COLS = 3;

const state = {
  db: DADOS_FALLBACK,
  rodada: 1,
  turno: 1,
  modo: 3, // 1, 3 ou 5
  filtroFranquia: "TODAS",
  selecionadosIds: [],
  placar: { jogador: 0, ia: 0 },
  historico: [],
  unidades: [], // { uid, lado: 'jogador'|'ia', row, col, energiaMax, energiaAtual, atributos, buffs, moveu, ... }
  baralhoJogador: [],
  baralhoIA: [],
  maoJogador: [],
  maoIA: [],
  selAtacanteUid: null,
  selAlvoUid: null,
  cartaAtaqueIdx: null,
  turnoJogador: true,
  animando: false,
  finalizado: false
};

function tentarOutraExtensao(img) {
  const tentativas = [".jpg", ".jpeg", ".png", ".JPG", ".JPEG"];
  const atual = Number(img.dataset.tentativa || 0);
  if (atual >= tentativas.length) return;
  img.dataset.tentativa = atual + 1;
  img.src = img.src.replace(/\.(jpg|jpeg|png)$/i, tentativas[atual]);
}

async function carregarDados() {
  try {
    const resp = await fetch("dados/multiverso_tcg_dados.txt");
    if (resp.ok) {
      const json = await resp.json();
      if (json.personagens && json.cartas_deck) {
        state.db = {
          personagens: json.personagens,
          cartas_deck: json.cartas_deck.map(c => ({
            ...c,
            alcance: c.alcance || (c.tipo === "ataque" ? inferirAlcance(c) : undefined),
            dono: c.dono || inferirDono(c)
          }))
        };
      }
    }
  } catch {
    console.warn("Usando fallback interno.");
  }
}

function inferirAlcance(carta) {
  const corpo = ["atk_ss_01", "atk_ss_04"];
  return corpo.includes(carta.id) ? "corpo" : "distancia";
}

function inferirDono(carta) {
  const mapa = {
    atk_dbz_01: "dbz_goku", hab_dbz_01: "dbz_goku",
    atk_dbz_02: "dbz_vegeta", hab_dbz_02: "dbz_vegeta",
    atk_dbz_03: "dbz_cell",
    atk_dbz_04: "dbz_gohan", hab_dbz_05: "dbz_gohan",
    atk_dbz_05: "dbz_piccolo", hab_dbz_04: "dbz_piccolo",
    atk_dbz_06: "dbz_trunks",
    atk_dbz_07: "dbz_freeza", hab_dbz_03: "dbz_freeza",
    atk_ss_01: "ss_seiya", hab_ss_01: "ss_seiya",
    atk_ss_02: "ss_ikki", hab_ss_03: "ss_ikki",
    atk_ss_03: "ss_saga", hab_ss_02: "ss_saga",
    atk_ss_04: "ss_shiryu", hab_ss_04: "ss_shiryu",
    atk_ss_05: "ss_hyoga",
    atk_ss_06: "ss_shun",
    atk_ss_07: "ss_shaka", hab_ss_05: "ss_shaka"
  };
  return mapa[carta.id];
}

function embaralhar(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

// Monta o deck com as cartas de ataque e habilidades correspondentes aos personagens selecionados
function montarDeckPorTime(personagensIds) {
  const setIds = new Set(personagensIds);
  const franquias = new Set(
    state.db.personagens.filter(p => setIds.has(p.id)).map(p => p.franquia)
  );
  const cartasEspecificas = state.db.cartas_deck.filter(c => c.dono && setIds.has(c.dono));
  const itensFranquia = state.db.cartas_deck.filter(c => !c.dono && c.tipo === "item" && franquias.has(c.franquia));

  const deck = [];
  const pool = [...cartasEspecificas, ...itensFranquia];
  pool.forEach(carta => {
    const copias = carta.tipo === "ataque" ? 3 : 2;
    for (let i = 0; i < copias && deck.length < 30; i++) {
      deck.push({ ...carta, uid: `${carta.id}_${i}_${Math.random().toString(36).slice(2, 6)}` });
    }
  });
  return embaralhar(deck);
}

// Posições iniciais no tabuleiro 3x4
function posicoesIniciais(lado, qtd) {
  if (lado === "ia") {
    if (qtd === 1) return [[1, 1]];
    if (qtd === 3) return [[1, 0], [1, 1], [1, 2]];
    return [[1, 0], [1, 1], [1, 2], [0, 0], [0, 2]]; // 5×5
  } else {
    if (qtd === 1) return [[2, 1]];
    if (qtd === 3) return [[2, 0], [2, 1], [2, 2]];
    return [[2, 0], [2, 1], [2, 2], [3, 0], [3, 2]]; // 5×5
  }
}

function saoAdjacentes(a, b) {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col) === 1;
}

function getUnidadeNaCasa(row, col) {
  return state.unidades.find(u => u.energiaAtual > 0 && u.row === row && u.col === col);
}

function getUnidadePorUid(uid) {
  return state.unidades.find(u => u.uid === uid && u.energiaAtual > 0);
}

// ===== TELA 1: SELEÇÃO =====
function renderRoster() {
  const grid = document.getElementById("roster-grid");
  grid.innerHTML = "";
  const lista = state.db.personagens.filter(p => state.filtroFranquia === "TODAS" || p.franquia === state.filtroFranquia);

  lista.forEach(p => {
    const sel = state.selecionadosIds.includes(p.id);
    const card = document.createElement("div");
    card.className = `roster-card ${sel ? "selected" : ""}`;
    card.innerHTML = `
      <span class="roster-badge">${p.franquia}</span>
      <img src="${p.imagem}" alt="${p.nome}" onerror="tentarOutraExtensao(this)" />
      <div class="roster-info">
        <h5>${p.nome}</h5>
        <div>HP ${p.energia} • VEL ${p.atributos.velocidade}</div>
        <div>FOR ${p.atributos.forca} • KI ${p.atributos.energia_espiritual}</div>
      </div>
    `;
    card.onclick = () => {
      const idx = state.selecionadosIds.indexOf(p.id);
      if (idx !== -1) state.selecionadosIds.splice(idx, 1);
      else if (state.selecionadosIds.length < state.modo) state.selecionadosIds.push(p.id);
      atualizarStatusSelecao();
      renderRoster();
    };
    grid.appendChild(card);
  });
  atualizarStatusSelecao();
}

function atualizarStatusSelecao() {
  document.getElementById("qtd-necessaria").textContent = state.modo;
  document.getElementById("qtd-total").textContent = state.modo;
  document.getElementById("qtd-selecionada").textContent = state.selecionadosIds.length;
  document.getElementById("btn-iniciar-batalha").disabled = state.selecionadosIds.length !== state.modo;
}

function iniciarBatalha() {
  const jogIds = [...state.selecionadosIds];
  const disponiveisIA = state.db.personagens.filter(p => !jogIds.includes(p.id));
  const iaPool = disponiveisIA.length >= state.modo ? disponiveisIA : state.db.personagens;
  const iaIds = embaralhar(iaPool).slice(0, state.modo).map(p => p.id);

  const posJog = posicoesIniciais("jogador", state.modo);
  const posIA = posicoesIniciais("ia", state.modo);

  state.unidades = [];
  jogIds.forEach((id, i) => {
    const p = state.db.personagens.find(x => x.id === id);
    state.unidades.push({
      ...p,
      uid: `j_${i}_${id}`,
      lado: "jogador",
      row: posJog[i][0],
      col: posJog[i][1],
      energiaMax: p.energia,
      energiaAtual: p.energia,
      atributos: { ...p.atributos },
      buffs: [],
      moveu: false
    });
  });
  iaIds.forEach((id, i) => {
    const p = state.db.personagens.find(x => x.id === id);
    state.unidades.push({
      ...p,
      uid: `ia_${i}_${id}`,
      lado: "ia",
      row: posIA[i][0],
      col: posIA[i][1],
      energiaMax: p.energia,
      energiaAtual: p.energia,
      atributos: { ...p.atributos },
      buffs: [],
      moveu: false
    });
  });

  state.baralhoJogador = montarDeckPorTime(jogIds);
  state.baralhoIA = montarDeckPorTime(iaIds);
  state.maoJogador = [];
  state.maoIA = [];
  for (let i = 0; i < 4; i++) {
    comprarCarta("jogador");
    comprarCarta("ia");
  }

  state.turno = 1;
  state.selAtacanteUid = state.unidades.find(u => u.lado === "jogador")?.uid || null;
  state.selAlvoUid = null;
  state.cartaAtaqueIdx = null;
  state.turnoJogador = true;
  state.animando = false;
  state.finalizado = false;

  document.getElementById("tela-selecao").classList.add("hidden");
  document.getElementById("tela-batalha").classList.remove("hidden");
  document.getElementById("modal-fim").classList.add("hidden");
  document.getElementById("status-rodada").textContent = `Rodada ${state.rodada} • ${state.modo}×${state.modo} (3×4)`;
  document.getElementById("log-batalha").innerHTML = "";

  addLog(`Batalha ${state.modo}×${state.modo} iniciada! Seu deck tem ${state.baralhoJogador.length + 4} cartas dos seus personagens.`);
  iniciarTurnoJogador();
}

function comprarCarta(lado) {
  const baralho = lado === "jogador" ? state.baralhoJogador : state.baralhoIA;
  const mao = lado === "jogador" ? state.maoJogador : state.maoIA;
  if (baralho.length === 0) return null;
  const c = baralho.pop();
  mao.push(c);
  return c;
}

function iniciarTurnoJogador() {
  state.turnoJogador = true;
  state.cartaAtaqueIdx = null;
  state.unidades.filter(u => u.lado === "jogador").forEach(u => (u.moveu = false));
  const c = comprarCarta("jogador");
  if (c) addLog(`Turno ${state.turno}: Você comprou "${c.nome}".`);
  ajustarSelecoes();
  renderTudo();
}

function ajustarSelecoes() {
  if (!getUnidadePorUid(state.selAtacanteUid)) {
    state.selAtacanteUid = state.unidades.find(u => u.lado === "jogador" && u.energiaAtual > 0)?.uid || null;
  }
  const alvo = getUnidadePorUid(state.selAlvoUid);
  if (!alvo) state.selAlvoUid = null;
}

function addLog(msg) {
  const box = document.getElementById("log-batalha");
  const d = document.createElement("div");
  d.className = "log-item";
  d.textContent = msg;
  box.prepend(d);
}

function mostrarFlutuante(uid, texto, classe = "") {
  const card = document.getElementById(`card-${uid}`);
  if (!card) return;
  const s = document.createElement("span");
  s.className = `float-dmg ${classe}`;
  s.textContent = texto;
  card.appendChild(s);
  setTimeout(() => s.remove(), 950);
}

// ===== RENDER TABULEIRO 3×4 =====
function renderTabuleiro() {
  const grid = document.getElementById("tabuleiro-3x4");
  grid.innerHTML = "";
  const atacante = getUnidadePorUid(state.selAtacanteUid);
  const cartaAtk = state.cartaAtaqueIdx !== null ? state.maoJogador[state.cartaAtaqueIdx] : null;
  const isDistancia = cartaAtk && cartaAtk.alcance === "distancia";

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement("div");
      cell.className = `cell ${r < 2 ? "zona-ia" : "zona-jogador"}`;
      const u = getUnidadeNaCasa(r, c);

      const podeMover = !u && state.turnoJogador && !state.animando && atacante && !atacante.moveu &&
        Math.abs(atacante.row - r) + Math.abs(atacante.col - c) === 1;

      if (podeMover) {
        cell.classList.add("movimento-valido");
        cell.onclick = () => {
          atacante.row = r;
          atacante.col = c;
          atacante.moveu = true;
          addLog(`${atacante.nome} moveu-se para (${r + 1}, ${c + 1}).`);
          renderTudo();
        };
      }

      const coord = document.createElement("span");
      coord.className = "coord-tag";
      coord.textContent = `${r + 1},${c + 1}`;
      cell.appendChild(coord);

      if (u) {
        const pct = Math.max(0, (u.energiaAtual / u.energiaMax) * 100);
        const sel = u.uid === state.selAtacanteUid;
        const alvo = u.uid === state.selAlvoUid;
        const alvoValido = u.lado === "ia" && atacante && (isDistancia || saoAdjacentes(atacante, u));

        const card = document.createElement("div");
        card.id = `card-${u.uid}`;
        card.className = `char-card ${u.lado === "ia" ? "lado-ia" : ""} ${sel ? "selecionado" : ""} ${alvo ? "alvo" : ""} ${alvoValido && !alvo ? "alvo-valido" : ""}`;
        card.innerHTML = `
          <div class="char-img-wrap">
            <img class="char-img" src="${u.imagem}" alt="${u.nome}" onerror="tentarOutraExtensao(this)" />
          </div>
          <div class="char-info">
            <div>
              <h4>${u.nome}</h4>
              <div class="hp-bar">
                <div class="hp-fill ${pct <= 35 ? "low" : ""}" style="width:${pct}%"></div>
                <span class="hp-text">${u.energiaAtual}/${u.energiaMax}</span>
              </div>
              <div class="stats-grid">
                <span>FOR <strong>${u.atributos.forca}</strong></span>
                <span>KI <strong>${u.atributos.energia_espiritual}</strong></span>
                <span>VEL <strong>${u.atributos.velocidade}</strong></span>
                <span>DISC <strong>${u.atributos.disciplina}</strong></span>
              </div>
            </div>
            <div class="buffs-wrap">${u.buffs.map(b => `<span class="buff-tag">${b}</span>`).join("")}</div>
          </div>
        `;
        card.onclick = e => {
          e.stopPropagation();
          if (!state.turnoJogador || state.animando || state.finalizado) return;
          if (u.lado === "jogador") {
            state.selAtacanteUid = u.uid;
            renderTudo();
          } else if (alvoValido) {
            state.selAlvoUid = u.uid;
            renderTudo();
          } else {
            addLog(`${u.nome} não está adjacente! Mova seu personagem ou use um ataque à distância.`);
          }
        };
        cell.appendChild(card);
      }

      grid.appendChild(cell);
    }
  }
}

function renderMao() {
  const el = document.getElementById("mao-jogador");
  el.innerHTML = "";
  state.maoJogador.forEach((carta, idx) => {
    const sel = state.cartaAtaqueIdx === idx;
    const div = document.createElement("div");
    div.className = `deck-item-card ${sel ? "selecionada-ataque" : ""}`;
    div.innerHTML = `
      <img class="deck-item-img" src="${carta.imagem}" alt="${carta.nome}" onerror="tentarOutraExtensao(this)" />
      <div class="deck-item-body">
        <span class="tipo-tag">${carta.tipo}${carta.alcance ? ` • ${carta.alcance}` : ""}</span>
        <h5>${carta.nome}</h5>
        <p>${carta.descricao}</p>
      </div>
    `;
    div.onclick = () => clicarCartaMao(idx);
    el.appendChild(div);
  });
}

function renderTudo() {
  renderTabuleiro();
  renderMao();

  document.getElementById("vivos-jogador").textContent = state.unidades.filter(u => u.lado === "jogador" && u.energiaAtual > 0).length;
  document.getElementById("vivos-ia").textContent = state.unidades.filter(u => u.lado === "ia" && u.energiaAtual > 0).length;
  document.getElementById("deck-count-jogador").textContent = state.baralhoJogador.length;
  document.getElementById("mao-count-jogador").textContent = state.maoJogador.length;
  document.getElementById("deck-count-ia").textContent = state.baralhoIA.length;
  document.getElementById("mao-count-ia").textContent = state.maoIA.length;

  const btn = document.getElementById("btn-iniciar-combate");
  const atacante = getUnidadePorUid(state.selAtacanteUid);
  const alvo = getUnidadePorUid(state.selAlvoUid);
  const cartaAtk = state.cartaAtaqueIdx !== null ? state.maoJogador[state.cartaAtaqueIdx] : null;
  const valido = atacante && alvo && ((cartaAtk && cartaAtk.alcance === "distancia") || saoAdjacentes(atacante, alvo));
  btn.disabled = !state.turnoJogador || state.animando || state.finalizado || !valido;

  document.getElementById("fase-banner").textContent = state.animando
    ? `Turno ${state.turno} • Combate!`
    : state.turnoJogador
      ? `Turno ${state.turno} • Sua Fase`
      : `Turno ${state.turno} • Turno da IA...`;

  const resumo = document.getElementById("resumo-combate");
  if (valido) {
    const tipo = cartaAtk ? `<strong>${cartaAtk.nome} (${cartaAtk.alcance})</strong>` : "<strong>Ataque Físico Básico</strong>";
    const aviso = cartaAtk && cartaAtk.alcance === "distancia" ? " • Sem contra-ataque" : " • Alvo pode contra-atacar";
    resumo.innerHTML = `${atacante.nome} ⚔️ ${alvo.nome} usando ${tipo}${aviso}.`;
  } else if (atacante) {
    resumo.innerHTML = `Atacante: <strong>${atacante.nome}</strong>${atacante.moveu ? "" : " (pode mover)"} • Selecione um alvo válido ou equipe um ataque à distância.`;
  }
}

function clicarCartaMao(idx) {
  if (!state.turnoJogador || state.animando || state.finalizado) return;
  const carta = state.maoJogador[idx];
  const aliado = getUnidadePorUid(state.selAtacanteUid);
  if (!aliado) return;

  if (carta.tipo === "ataque") {
    state.cartaAtaqueIdx = state.cartaAtaqueIdx === idx ? null : idx;
    renderTudo();
    return;
  }

  aplicarSuporte(carta, aliado, "Você");
  state.maoJogador.splice(idx, 1);
  if (state.cartaAtaqueIdx !== null && state.cartaAtaqueIdx > idx) state.cartaAtaqueIdx--;
  renderTudo();
}

function aplicarSuporte(carta, alvo, quem) {
  if (carta.tipo === "transformacao") {
    Object.entries(carta.modificadores).forEach(([k, v]) => (alvo.atributos[k] += v));
    alvo.buffs.push(carta.nome);
    mostrarFlutuante(alvo.uid, "BUFF!", "buff");
    addLog(`${quem}: ${alvo.nome} ativou ${carta.nome}.`);
  } else if (carta.tipo === "item") {
    if (carta.efeito.acao === "curar_total") {
      alvo.energiaAtual = alvo.energiaMax;
      mostrarFlutuante(alvo.uid, "FULL HP", "heal");
    } else if (carta.efeito.acao === "curar_valor") {
      alvo.energiaAtual = Math.min(alvo.energiaMax, alvo.energiaAtual + carta.efeito.valor);
      mostrarFlutuante(alvo.uid, `+${carta.efeito.valor}`, "heal");
    } else if (carta.efeito.acao === "buff_atributo") {
      alvo.atributos[carta.efeito.atributo] += carta.efeito.valor;
      alvo.buffs.push(carta.nome);
      mostrarFlutuante(alvo.uid, `+${carta.efeito.valor}`, "buff");
    }
    addLog(`${quem}: ${alvo.nome} usou ${carta.nome}.`);
  }
}

function calcBasico(u) {
  return Math.max(8, Math.round(u.atributos.forca / 6));
}

function calcCarta(c, u) {
  let d = c.dano_base;
  if (c.bonus && u.atributos[c.bonus.atributo] >= c.bonus.minimo) d += c.bonus.dano_extra;
  return d;
}

const esperar = ms => new Promise(r => setTimeout(r, ms));

function mostrarOverlayVS(atk, def, label, isDistancia) {
  const ov = document.createElement("div");
  ov.className = "vs-overlay";
  ov.innerHTML = `
    <div class="vs-card-preview">
      <img src="${atk.imagem}" alt="${atk.nome}" onerror="tentarOutraExtensao(this)" />
      <span>${atk.nome}</span>
    </div>
    <div class="vs-badge">
      <strong>VS</strong>
      <small>${label} ${isDistancia ? "⚡ DISTÂNCIA" : "⚔️ FÍSICO"}</small>
    </div>
    <div class="vs-card-preview">
      <img src="${def.imagem}" alt="${def.nome}" onerror="tentarOutraExtensao(this)" />
      <span>${def.nome}</span>
    </div>
  `;
  document.body.appendChild(ov);
  setTimeout(() => ov.remove(), 1860); // +1 segundo em evidência
}

async function dispararProjetil(atkId, defId) {
  const elAtk = document.getElementById(atkId);
  const elDef = document.getElementById(defId);
  if (!elAtk || !elDef) return;
  const r1 = elAtk.getBoundingClientRect();
  const r2 = elDef.getBoundingClientRect();
  const x1 = r1.left + r1.width / 2;
  const y1 = r1.top + r1.height / 2;
  const x2 = r2.left + r2.width / 2;
  const y2 = r2.top + r2.height / 2;

  const bolt = document.createElement("div");
  bolt.className = "energy-bolt";
  bolt.style.left = `${x1 - 11}px`;
  bolt.style.top = `${y1 - 11}px`;
  document.body.appendChild(bolt);

  requestAnimationFrame(() => {
    bolt.style.transform = `translate(${x2 - x1}px, ${y2 - y1}px) scale(1.4)`;
  });
  await esperar(360);
  bolt.style.opacity = "0";
  setTimeout(() => bolt.remove(), 200);
}

async function executarGolpe(atk, def, dano, label) {
  const isDistancia = label.includes("[distância]");
  mostrarOverlayVS(atk, def, label.replace(" [distância]", ""), isDistancia);
  await esperar(1550); // +1 segundo aguardando o overlay antes do impacto

  const elAtk = document.getElementById(`card-${atk.uid}`);
  if (elAtk) elAtk.classList.add("anim-atacando");

  if (isDistancia) {
    await dispararProjetil(`card-${atk.uid}`, `card-${def.uid}`);
  } else {
    await esperar(220);
  }

  def.energiaAtual = Math.max(0, def.energiaAtual - dano);
  renderTudo();

  const elDef = document.getElementById(`card-${def.uid}`);
  if (elDef) elDef.classList.add("anim-dano");
  mostrarFlutuante(def.uid, def.energiaAtual <= 0 ? `-${dano} KO!` : `-${dano}`);
  addLog(`${atk.nome} usou ${label} em ${def.nome} (-${dano} HP).`);

  await esperar(480);
  if (elAtk) elAtk.classList.remove("anim-atacando");
  if (elDef) elDef.classList.remove("anim-dano");
}

async function iniciarCombate(atacante, defensor, cartaAtk, isJogador) {
  state.animando = true;
  renderTudo();

  const isDistancia = cartaAtk && cartaAtk.alcance === "distancia";
  const danoAtk = cartaAtk ? calcCarta(cartaAtk, atacante) : calcBasico(atacante);
  const labelAtk = cartaAtk ? cartaAtk.nome : "Ataque Físico Básico";

  if (isDistancia) {
    // Ataque à distância: alvo não contra-ataca
    await executarGolpe(atacante, defensor, danoAtk, `${labelAtk} [distância]`);
  } else {
    const danoDef = calcBasico(defensor);
    if (defensor.atributos.velocidade > atacante.atributos.velocidade) {
      await executarGolpe(defensor, atacante, danoDef, "Contra-ataque Físico");
      if (atacante.energiaAtual > 0) await executarGolpe(atacante, defensor, danoAtk, labelAtk);
    } else {
      await executarGolpe(atacante, defensor, danoAtk, labelAtk);
      if (defensor.energiaAtual > 0) await executarGolpe(defensor, atacante, danoDef, "Contra-ataque Físico");
    }
  }

  state.animando = false;
  ajustarSelecoes();
  renderTudo();
  if (checarFim()) return;

  if (isJogador) await turnoIA();
  else {
    state.turno++;
    iniciarTurnoJogador();
  }
}

async function turnoIA() {
  state.turnoJogador = false;
  renderTudo();
  await esperar(500);
  comprarCarta("ia");

  const iaVivos = state.unidades.filter(u => u.lado === "ia" && u.energiaAtual > 0);
  const jogVivos = state.unidades.filter(u => u.lado === "jogador" && u.energiaAtual > 0);
  if (!iaVivos.length || !jogVivos.length) return;

  const atk = iaVivos[Math.floor(Math.random() * iaVivos.length)];

  // IA move em direção ao inimigo mais próximo se não tiver alvo adjacente
  let adj = jogVivos.filter(j => saoAdjacentes(atk, j));
  if (adj.length === 0) {
    const alvoProx = jogVivos.sort((a, b) =>
      (Math.abs(a.row - atk.row) + Math.abs(a.col - atk.col)) -
      (Math.abs(b.row - atk.row) + Math.abs(b.col - atk.col))
    )[0];
    const direcoes = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let melhorCasa = null;
    let melhorDist = Math.abs(alvoProx.row - atk.row) + Math.abs(alvoProx.col - atk.col);
    direcoes.forEach(([dr, dc]) => {
      const nr = atk.row + dr, nc = atk.col + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !getUnidadeNaCasa(nr, nc)) {
        const d = Math.abs(alvoProx.row - nr) + Math.abs(alvoProx.col - nc);
        if (d < melhorDist) {
          melhorDist = d;
          melhorCasa = [nr, nc];
        }
      }
    });
    if (melhorCasa) {
      atk.row = melhorCasa[0];
      atk.col = melhorCasa[1];
      addLog(`IA: ${atk.nome} moveu-se para (${atk.row + 1}, ${atk.col + 1}).`);
      renderTudo();
      await esperar(400);
    }
    adj = jogVivos.filter(j => saoAdjacentes(atk, j));
  }

  // IA usa suporte antes do combate se tiver
  const supIdx = state.maoIA.findIndex(c => c.tipo === "transformacao" || c.tipo === "item");
  if (supIdx !== -1 && Math.random() < 0.7) {
    aplicarSuporte(state.maoIA.splice(supIdx, 1)[0], atk, "IA");
    renderTudo();
    await esperar(400);
  }

  const distIdx = state.maoIA.findIndex(c => c.tipo === "ataque" && c.alcance === "distancia");
  const corpoIdx = state.maoIA.findIndex(c => c.tipo === "ataque" && c.alcance === "corpo");

  if (adj.length > 0) {
    const alvo = adj[0];
    const cAtk = corpoIdx !== -1 ? state.maoIA.splice(corpoIdx, 1)[0] : (distIdx !== -1 ? state.maoIA.splice(distIdx, 1)[0] : null);
    await iniciarCombate(atk, alvo, cAtk, false);
  } else if (distIdx !== -1) {
    const cAtk = state.maoIA.splice(distIdx, 1)[0];
    await iniciarCombate(atk, jogVivos[0], cAtk, false);
  } else {
    addLog(`IA: ${atk.nome} aguardou posição.`);
    state.turno++;
    iniciarTurnoJogador();
  }
}

function checarFim() {
  const jVivos = state.unidades.some(u => u.lado === "jogador" && u.energiaAtual > 0);
  const iaVivos = state.unidades.some(u => u.lado === "ia" && u.energiaAtual > 0);
  if (!jVivos || !iaVivos) {
    state.finalizado = true;
    const venceu = jVivos;
    if (venceu) state.placar.jogador++;
    else state.placar.ia++;
    state.historico.push({ rodada: state.rodada, modo: state.modo, vencedor: venceu ? "Jogador" : "IA" });
    document.getElementById("modal-titulo").textContent = venceu ? "Vitória!" : "Derrota!";
    document.getElementById("modal-texto").textContent = `Fim da Rodada ${state.rodada} (${state.modo}×${state.modo}).`;
    document.getElementById("modal-fim").classList.remove("hidden");
    return true;
  }
  return false;
}

function voltarParaSelecao(proxima = false) {
  if (proxima) state.rodada++;
  document.getElementById("num-rodada-select").textContent = state.rodada;
  document.getElementById("placar-jogador").textContent = state.placar.jogador;
  document.getElementById("placar-ia").textContent = state.placar.ia;
  document.getElementById("status-rodada").textContent = `Rodada ${state.rodada} • Monte seu Time`;
  document.getElementById("tela-batalha").classList.add("hidden");
  document.getElementById("modal-fim").classList.add("hidden");
  document.getElementById("tela-selecao").classList.remove("hidden");
  renderRoster();
}

function exportarSave() {
  const payload = { rodada: state.rodada, placar: state.placar, historico: state.historico, dados: state.db };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "multiverso_tcg_save.txt";
  a.click();
}

function importarSave(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const json = JSON.parse(ev.target.result);
      if (json.placar) state.placar = json.placar;
      if (json.rodada) state.rodada = json.rodada;
      if (json.historico) state.historico = json.historico;
      if (json.dados?.personagens) state.db = json.dados;
      voltarParaSelecao(false);
      alert("Save carregado com sucesso!");
    } catch {
      alert("Arquivo inválido.");
    }
  };
  reader.readAsText(file);
}

document.addEventListener("DOMContentLoaded", async () => {
  await carregarDados();
  renderRoster();

  document.querySelectorAll("#grupo-modo .btn-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#grupo-modo .btn-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.modo = Number(btn.dataset.modo);
      state.selecionadosIds = state.selecionadosIds.slice(0, state.modo);
      renderRoster();
    });
  });

  document.querySelectorAll("#grupo-franquia .btn-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#grupo-franquia .btn-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filtroFranquia = btn.dataset.franquia;
      renderRoster();
    });
  });

  document.getElementById("btn-auto-selecionar").addEventListener("click", () => {
    const lista = state.db.personagens.filter(p => state.filtroFranquia === "TODAS" || p.franquia === state.filtroFranquia);
    state.selecionadosIds = embaralhar(lista).slice(0, state.modo).map(p => p.id);
    renderRoster();
  });

  document.getElementById("btn-iniciar-batalha").addEventListener("click", iniciarBatalha);
  document.getElementById("btn-iniciar-combate").addEventListener("click", () => {
    const atk = getUnidadePorUid(state.selAtacanteUid);
    const def = getUnidadePorUid(state.selAlvoUid);
    if (!atk || !def || !state.turnoJogador || state.animando || state.finalizado) return;
    let cAtk = null;
    if (state.cartaAtaqueIdx !== null) {
      cAtk = state.maoJogador.splice(state.cartaAtaqueIdx, 1)[0];
      state.cartaAtaqueIdx = null;
    }
    iniciarCombate(atk, def, cAtk, true);
  });

  document.getElementById("btn-limpar-ataque").addEventListener("click", () => {
    state.cartaAtaqueIdx = null;
    renderTudo();
  });
  document.getElementById("btn-trocar-deck").addEventListener("click", () => voltarParaSelecao(false));
  document.getElementById("btn-proxima-rodada").addEventListener("click", () => voltarParaSelecao(true));
  document.getElementById("btn-exportar").addEventListener("click", exportarSave);
  document.getElementById("input-importar").addEventListener("change", importarSave);
});