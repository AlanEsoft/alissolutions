(() => {
  const DADOS = window.DADOS_MULTIVERSO;

  // =========================================================
  // ESTADO GLOBAL
  // =========================================================
  const estado = {
    dificuldade: "medio", // facil | medio | dificil
    modoJogo: "JxIA",     // JxIA | JxJ
    formato: 3,           // 1 | 3 | 5
    deckMax: 40,          // 20 | 40 | 60

    // Seleção de Personagens
    franquiaAtiva: "DBZ",
    selecionandoPara: "p1",
    personagensP1: [],
    personagensP2: [],

    // Localização & Deck
    localizacao: null,
    deckPara: "p1",
    filtroTipoCarta: "todas",
    deckP1: [],
    deckP2: [],

    // Combate
    turno: 1,
    jogadorAtivo: "p1",
    maoVisivelDe: "p1",
    unidades: [],
    deckP1Inst: [],
    deckP2Inst: [],
    maoP1: [],
    maoP2: [],
    unidadeSelecionadaUid: null,
    cartaMaoSelecionadaUid: null,
    alvoSelecionadoUid: null,
    animando: false,
	descarteUsadoNoTurno: false,
    modoDescarte: false,
ataqueUsadoNoTurno: false,
  };

  let uidCounter = 1;
  const gerarUid = (prefix = "u") => `${prefix}_${uidCounter++}`;
  const DECK_TAMANHO_POR_FORMATO = { 1: 20, 3: 40, 5: 60 };

  // =========================================================
  // UTILITÁRIOS
  // =========================================================
  const $ = (id) => document.getElementById(id);

  function mostrarTela(idTela) {
    ["tela-inicial", "tela-personagens", "tela-deck", "tela-combate"].forEach((id) => {
      $(id).classList.toggle("hidden", id !== idTela);
    });
  }

  function embaralhar(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getPersonagemById(id) {
    return DADOS.personagens.find((p) => p.id === id);
  }

  function getCartaById(id) {
    const c = DADOS.cartas_deck.find((x) => x.id === id);
    if (c) return c;
    if (estado.localizacao) {
      return estado.localizacao.cartas_efeito.find((x) => x.id === id) || null;
    }
    for (const loc of DADOS.localizacoes) {
      const ef = loc.cartas_efeito.find((x) => x.id === id);
      if (ef) return ef;
    }
    return null;
  }

  function esperar(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function addLog(texto) {
    const box = $("log-batalha");
    if (!box) return;
    const item = document.createElement("div");
    item.textContent = `[T${estado.turno}] ${texto}`;
    box.prepend(item);
  }

  function getTimeSelecionado(lado = estado.selecionandoPara) {
    return lado === "p1" ? estado.personagensP1 : estado.personagensP2;
  }

  function getDeckAtual(lado = estado.deckPara) {
    return lado === "p1" ? estado.deckP1 : estado.deckP2;
  }

  function fallbackImagem(imgEl) {
    if (imgEl.dataset.fallbackDone) return;
    imgEl.dataset.fallbackDone = "1";
    imgEl.src = imgEl.src.replace(/\.jpg$/i, ".jpeg");
  }
  window.fallbackImagem = fallbackImagem;

  // =========================================================
  // HELPERS DE STATUS E PASSIVAS
  // =========================================================
  function temStatus(u, tipo) {
    return u.status.some((s) => s.tipo === tipo && s.turnos > 0);
  }
	function cartaVinculadaAoPersonagem(carta, unidade) {
    if (!carta || !unidade) return false;
    // Itens e efeitos de localização podem ser usados por qualquer personagem
    if (carta.tipo === "item" || carta.tipo === "efeito_local") return true;
    // Ataques especiais e habilidades só podem ser usados pelo personagem vinculado
    return !carta.personagem_id || carta.personagem_id === unidade.id;
  }

  function estaBanida(u) {
    return u.banidaTurnos > 0;
  }

  function aplicarDebuffAtributo(alvo, atributo, valorNegativo) {
    // Soujiro: imune a reduções de Disciplina ou Velocidade
    if (alvo.id === "sx_soujiro" && (atributo === "disciplina" || atributo === "velocidade")) {
      addLog(`${alvo.nome} (Sem Emoções) é imune à redução de ${atributo}!`);
      return false;
    }
    alvo.atributos[atributo] = Math.max(0, alvo.atributos[atributo] + valorNegativo);
    return true;
  }

  function adicionarStatus(alvo, statusObj, atacante = null) {
    if (!statusObj || !statusObj.tipo) return;

    // Checa condição (ex: disciplina maior_que_alvo)
    if (statusObj.condicao && atacante) {
      const attr = statusObj.condicao.atributo;
      if (statusObj.condicao.operador === "maior_que_alvo") {
        if ((atacante.atributos[attr] || 0) <= (alvo.atributos[attr] || 0)) {
          addLog(`${alvo.nome} resistiu ao status ${statusObj.tipo} (${attr} suficiente).`);
          return;
        }
      }
    }

    const tipo = statusObj.tipo;
    const turnos = statusObj.duracao_turnos || 1;
    const reg = {
      tipo,
      turnos,
      danoTurno: 0,
      reverter: null
    };

    if (tipo === "queimadura") {
      reg.danoTurno = statusObj.dano_turno || (statusObj.efeito && statusObj.efeito.includes("5 de dano") ? 5 : 4);
    } else if (tipo === "sangramento") {
      reg.danoTurno = statusObj.dano_turno || (statusObj.efeito && statusObj.efeito.includes("4 de dano") ? 4 : 3);
    } else if (tipo === "lentidao") {
      if (aplicarDebuffAtributo(alvo, "velocidade", -6)) reg.reverter = { velocidade: 6 };
    } else if (tipo === "paralisia") {
      const rev = {};
      if (aplicarDebuffAtributo(alvo, "velocidade", -6)) rev.velocidade = 6;
      if (statusObj.efeito && statusObj.efeito.includes("Disc") && aplicarDebuffAtributo(alvo, "disciplina", -6)) {
        rev.disciplina = 6;
      }
      reg.reverter = rev;
    } else if (tipo === "cegueira") {
      const rev = {};
      if (aplicarDebuffAtributo(alvo, "velocidade", -6)) rev.velocidade = 6;
      if (aplicarDebuffAtributo(alvo, "disciplina", -6)) rev.disciplina = 6;
      reg.reverter = rev;
    } else if (tipo === "confusao") {
      const delta = statusObj.efeito && statusObj.efeito.includes("-8") ? -8 : -6;
      if (aplicarDebuffAtributo(alvo, "disciplina", delta)) reg.reverter = { disciplina: -delta };
    } else if (tipo === "privacao_sentidos") {
      const rev = {};
      ["forca", "energia_espiritual", "velocidade", "disciplina"].forEach((attr) => {
        if (aplicarDebuffAtributo(alvo, attr, -6)) rev[attr] = 6;
      });
      reg.reverter = rev;
    }

    alvo.status.push(reg);
    addLog(`${alvo.nome} recebeu o status ${tipo.toUpperCase()} (${turnos} turno(s)).`);
  }

  function checarInatasEntradaEmCampo() {
    estado.unidades.forEach((u) => {
      if (u.id === "ss_saga") {
        u.atributos.energia_espiritual += 5;
        u.atributos.disciplina += 5;
        addLog(`${u.nome} ativou Dualidade (+5 Cosmo e +5 Disciplina)!`);
      }
      if (u.id === "sx_hiko") {
        ["forca", "energia_espiritual", "velocidade", "disciplina"].forEach((a) => (u.atributos[a] += 4));
        addLog(`${u.nome} ativou Mestre Supremo (+4 em todos os atributos)!`);
      }
      if (u.id === "op_shanks") {
        estado.unidades
          .filter((ini) => ini.lado !== u.lado && ini.hp > 0)
          .forEach((ini) => aplicarDebuffAtributo(ini, "disciplina", -5));
        addLog(`${u.nome} ativou Haki do Rei Supremo (-5 Disciplina nos inimigos)!`);
      }
    });
  }

  function checarInataHpBaixo(u) {
    if (u.hp <= 0 || u.hpBaixoAtivado) return;
    if (u.id === "dbz_goku" && u.hp <= 20) {
      ["forca", "energia_espiritual", "velocidade", "disciplina"].forEach((a) => (u.atributos[a] += 10));
      u.hpBaixoAtivado = true;
      addLog(`${u.nome} ativou Zenkai (+10 em todos os atributos)!`);
    } else if (u.id === "ss_seiya" && u.hp <= 20) {
      u.atributos.energia_espiritual += 14;
      u.atributos.velocidade += 14;
      u.hpBaixoAtivado = true;
      addLog(`${u.nome} despertou o Sétimo Sentido (+14 Cosmo e Vel)!`);
    } else if (u.id === "op_zoro" && u.hp <= 25) {
      u.atributos.forca += 5;
      u.hpBaixoAtivado = true;
      addLog(`${u.nome} ativou Determinação de Aço (+5 Força)!`);
    } else if (u.id === "naruto_naruto" && u.hp <= 20) {
      u.hp = Math.min(u.hpMax, u.hp + 8);
      u.atributos.energia_espiritual += 8;
      u.hpBaixoAtivado = true;
      addLog(`${u.nome} ativou Vontade do Fogo (+8 HP e +8 Chakra)!`);
    } else if (u.id === "sx_kenshin" && u.hp <= 20) {
      u.atributos.velocidade += 12;
      u.atributos.disciplina += 12;
      u.hpBaixoAtivado = true;
      addLog(`${u.nome} ativou Vontade de Proteger (+12 Vel e Disc)!`);
    }
  }

  function checarMorteERevive(defensor, atacante = null) {
    if (defensor.hp > 0) return;

    // Ikki: Cinzas da Fênix
    if (defensor.id === "ss_ikki" && !defensor.jaReviveu) {
      defensor.hp = 20;
      defensor.jaReviveu = true;
      addLog(`${defensor.nome} renasceu com Cinzas da Fênix (20 HP)!`);
      return;
    }

    addLog(`${defensor.nome} foi derrotado!`);

    // Cell: Células Perfeitas
    if (atacante && atacante.id === "dbz_cell" && atacante.hp > 0) {
      atacante.hp = Math.min(atacante.hpMax, atacante.hp + 10);
      addLog(`${atacante.nome} ativou Células Perfeitas (+10 HP)!`);
    }

    // Gohan: Potencial Oculto quando um aliado cai
    estado.unidades
      .filter((u) => u.lado === defensor.lado && u.hp > 0 && u.id === "dbz_gohan")
      .forEach((gohan) => {
        gohan.atributos.energia_espiritual += 12;
        gohan.atributos.forca += 12;
        addLog(`${gohan.nome} despertou Potencial Oculto (+12 Ki e Força)!`);
      });
  }

  // =========================================================
  // TELA 1: INICIAL
  // =========================================================
  $("btn-iniciar-jogo").addEventListener("click", () => {
    estado.dificuldade = $("select-dificuldade").value;
    estado.modoJogo = $("select-modo-jogo").value;
    estado.formato = parseInt($("select-formato").value, 10);
    estado.deckMax = DECK_TAMANHO_POR_FORMATO[estado.formato] || 40;

    estado.personagensP1 = [];
    estado.personagensP2 = [];
    estado.deckP1 = [];
    estado.deckP2 = [];
    estado.franquiaAtiva = "DBZ";
    estado.selecionandoPara = "p1";

    atualizarChipsFranquia();
    renderTelaPersonagens();
    mostrarTela("tela-personagens");
  });

  // =========================================================
  // TELA 2: SELEÇÃO DE PERSONAGENS
  // =========================================================
  function atualizarChipsFranquia() {
    document.querySelectorAll("#filtros-franquia .chip").forEach((btn) => {
      btn.classList.toggle("ativo", btn.dataset.franquia === estado.franquiaAtiva);
    });
  }

  document.querySelectorAll("#filtros-franquia .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      estado.franquiaAtiva = btn.dataset.franquia;
      atualizarChipsFranquia();
      renderTelaPersonagens();
    });
  });

  $("btn-voltar-inicio").addEventListener("click", () => mostrarTela("tela-inicial"));

  $("btn-limpar-personagens").addEventListener("click", () => {
    if (estado.selecionandoPara === "p1") estado.personagensP1 = [];
    else estado.personagensP2 = [];
    renderTelaPersonagens();
  });

  $("btn-selecao-aleatoria").addEventListener("click", () => {
    const ids = embaralhar(DADOS.personagens.map((p) => p.id)).slice(0, estado.formato);
    if (estado.selecionandoPara === "p1") estado.personagensP1 = ids;
    else estado.personagensP2 = ids;
    renderTelaPersonagens();
  });

  $("btn-selecionar-ia").addEventListener("click", () => {
    estado.selecionandoPara = estado.selecionandoPara === "p1" ? "p2" : "p1";
    renderTelaPersonagens();
  });

  $("btn-avancar-deck").addEventListener("click", () => {
    if (estado.personagensP2.length < estado.formato) {
      const disponiveis = DADOS.personagens
        .map((p) => p.id)
        .filter((id) => !estado.personagensP1.includes(id));
      estado.personagensP2 = embaralhar(
        disponiveis.length >= estado.formato ? disponiveis : DADOS.personagens.map((p) => p.id)
      ).slice(0, estado.formato);
    }

    estado.localizacao =
      DADOS.localizacoes[Math.floor(Math.random() * DADOS.localizacoes.length)];

    estado.deckPara = "p1";
    estado.deckP1 = [];
    estado.deckP2 = [];
    estado.filtroTipoCarta = "todas";

    renderTelaDeck();
    mostrarTela("tela-deck");
  });

  function renderTelaPersonagens() {
    const timeAtual = getTimeSelecionado();
    const isP1 = estado.selecionandoPara === "p1";
    const nomeLado = isP1
      ? "Jogador 1"
      : estado.modoJogo === "JxIA"
      ? "IA (Adversário)"
      : "Jogador 2";

    $("info-vez-personagem").textContent = `Selecionando: ${nomeLado}`;
    $("contagem-personagens").textContent = timeAtual.length;
    $("max-personagens").textContent = estado.formato;
    $("btn-selecionar-ia").textContent = isP1
      ? estado.modoJogo === "JxIA"
        ? "Configurar Time da IA"
        : "Configurar Time do P2"
      : "Voltar ao Jogador 1";

    $("btn-avancar-deck").disabled = estado.personagensP1.length !== estado.formato;

    const strip = $("lista-time-selecionado");
    strip.innerHTML = "";
    timeAtual.forEach((id) => {
      const p = getPersonagemById(id);
      if (!p) return;
      const chip = document.createElement("span");
      chip.className = "chip-personagem-escolhido";
      chip.textContent = `${p.nome} (${p.franquia}) ✕`;
      chip.addEventListener("click", () => {
        const arr = getTimeSelecionado();
        const idx = arr.indexOf(id);
        if (idx >= 0) arr.splice(idx, 1);
        renderTelaPersonagens();
      });
      strip.appendChild(chip);
    });

    const grid = $("grid-personagens");
    grid.innerHTML = "";
    DADOS.personagens
      .filter((p) => p.franquia === estado.franquiaAtiva)
      .forEach((p) => {
        const selecionado = timeAtual.includes(p.id);
        const card = document.createElement("div");
        card.className = `card-personagem${selecionado ? " selecionado" : ""}`;
        card.innerHTML = `
          <img src="${p.imagem}" alt="${p.nome}" onerror="fallbackImagem(this)" />
          <div class="card-personagem-body">
            <h4>${p.nome}</h4>
            <div class="stats-mini">
              <span>HP: <strong>${p.energia}</strong></span>
              <span>FOR: <strong>${p.atributos.forca}</strong></span>
              <span>ESP: <strong>${p.atributos.energia_espiritual}</strong></span>
              <span>VEL: <strong>${p.atributos.velocidade}</strong></span>
              <span>DISC: <strong>${p.atributos.disciplina}</strong></span>
            </div>
            <p class="inata-mini"><strong>${p.habilidade_inata.nome}:</strong> ${p.habilidade_inata.descricao}</p>
          </div>
        `;
        card.addEventListener("click", () => {
          const arr = getTimeSelecionado();
          const idx = arr.indexOf(p.id);
          if (idx >= 0) arr.splice(idx, 1);
          else if (arr.length < estado.formato) arr.push(p.id);
          renderTelaPersonagens();
        });
        grid.appendChild(card);
      });
  }

  // =========================================================
  // TELA 3: MONTAGEM DE DECK
  // =========================================================
  function getCartasDisponiveisPara(lado) {
    const idsPers = lado === "p1" ? estado.personagensP1 : estado.personagensP2;
    const doTime = DADOS.cartas_deck.filter((c) => idsPers.includes(c.personagem_id));
    const efeitos = estado.localizacao ? estado.localizacao.cartas_efeito : [];
    return [...doTime, ...efeitos];
  }

  function contarCopias(deck, cartaId) {
    return deck.filter((id) => id === cartaId).length;
  }

  function preencherDeckAleatorio(lado) {
    const disponiveis = getCartasDisponiveisPara(lado);
    const deck = [];
    let tentativas = 0;
    while (deck.length < estado.deckMax && tentativas < 1000) {
      tentativas++;
      const c = disponiveis[Math.floor(Math.random() * disponiveis.length)];
      if (!c) break;
      if (contarCopias(deck, c.id) < 3) deck.push(c.id);
    }
    if (lado === "p1") estado.deckP1 = deck;
    else estado.deckP2 = deck;
  }

  document.querySelectorAll("#filtros-tipo-carta .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      estado.filtroTipoCarta = btn.dataset.tipo;
      document
        .querySelectorAll("#filtros-tipo-carta .chip")
        .forEach((b) => b.classList.toggle("ativo", b === btn));
      renderTelaDeck();
    });
  });

  $("btn-voltar-personagens").addEventListener("click", () => {
    renderTelaPersonagens();
    mostrarTela("tela-personagens");
  });

  $("btn-limpar-deck").addEventListener("click", () => {
    if (estado.deckPara === "p1") estado.deckP1 = [];
    else estado.deckP2 = [];
    renderTelaDeck();
  });

  $("btn-auto-deck").addEventListener("click", () => {
    preencherDeckAleatorio(estado.deckPara);
    renderTelaDeck();
  });

  $("btn-exportar-deck").addEventListener("click", () => {
    const lado = estado.deckPara;
    const personagens = lado === "p1" ? estado.personagensP1 : estado.personagensP2;
    const deckSemLoc = getDeckAtual(lado).filter((id) => {
      const c = getCartaById(id);
      return c && c.tipo !== "efeito_local";
    });
    const payload = {
      jogo: "Multiverso TCG",
      formato: `${estado.formato}x${estado.formato}`,
      personagens,
      cartas: deckSemLoc
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deck_${lado}_${estado.formato}x${estado.formato}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  });

  $("input-importar-deck").addEventListener("change", (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        const lado = estado.deckPara;
        const meusPers = [...(lado === "p1" ? estado.personagensP1 : estado.personagensP2)].sort();
        const deckPers = [...(data.personagens || [])].sort();
        if (JSON.stringify(meusPers) !== JSON.stringify(deckPers)) {
          alert("Os personagens do deck importado não coincidem com os personagens selecionados!");
          return;
        }
        const novoDeck = [];
        (data.cartas || []).forEach((id) => {
          const c = getCartaById(id);
          if (c && c.tipo !== "efeito_local" && contarCopias(novoDeck, id) < 3 && novoDeck.length < estado.deckMax) {
            novoDeck.push(id);
          }
        });
        if (lado === "p1") estado.deckP1 = novoDeck;
        else estado.deckP2 = novoDeck;
        renderTelaDeck();
        alert(`Deck importado com sucesso! (${novoDeck.length} cartas válidas)`);
      } catch (e) {
        alert("Arquivo inválido. Certifique-se de importar um .txt com JSON válido.");
      }
    };
    reader.readAsText(file);
    ev.target.value = "";
  });

  $("btn-confirmar-deck").addEventListener("click", () => {
    if (estado.modoJogo === "JxJ" && estado.deckPara === "p1") {
      estado.deckPara = "p2";
      renderTelaDeck();
      return;
    }
    if (estado.modoJogo === "JxIA" && estado.deckP2.length < estado.deckMax) {
      preencherDeckAleatorio("p2");
    }
    iniciarCombate();
  });

  function renderTelaDeck() {
    if (estado.localizacao) {
      $("info-localizacao-sorteada").textContent = `Localização sorteada: ${estado.localizacao.nome}`;
      $("nome-loc-banner").textContent = estado.localizacao.nome;
      $("desc-loc-banner").textContent = estado.localizacao.descricao;
      $("banner-localizacao").style.backgroundImage = `linear-gradient(90deg, rgba(7,13,24,0.88), rgba(7,13,24,0.55)), url('${estado.localizacao.imagem}')`;
    }

    const lado = estado.deckPara;
    const deck = getDeckAtual(lado);
    $("info-vez-deck").textContent = lado === "p1" ? "Deck do Jogador 1" : "Deck do Jogador 2";
    $("deck-qtd-atual").textContent = deck.length;
    $("deck-qtd-max").textContent = estado.deckMax;

    const btnConfirmar = $("btn-confirmar-deck");
    btnConfirmar.disabled = deck.length !== estado.deckMax;
    btnConfirmar.textContent =
      estado.modoJogo === "JxJ" && lado === "p1" ? "Próximo: Deck do Jogador 2" : "Iniciar Combate";

    const grid = $("grid-cartas-disponiveis");
    grid.innerHTML = "";
    const disponiveis = getCartasDisponiveisPara(lado).filter((c) =>
      estado.filtroTipoCarta === "todas" ? true : c.tipo === estado.filtroTipoCarta
    );

    disponiveis.forEach((c) => {
      const copias = contarCopias(deck, c.id);
      const card = document.createElement("div");
      card.className = "card-deck-opcao";
      const subLabel = c.subtipo ? ` (${c.subtipo})` : c.alcance ? ` (${c.alcance})` : "";
      card.innerHTML = `
        <img src="${c.imagem}" alt="${c.nome}" onerror="fallbackImagem(this)" />
        <div class="card-deck-opcao-body">
          <span class="tipo-badge">${c.tipo}${subLabel}</span>
          <h4>${c.nome}</h4>
          <p>${c.descricao}</p>
          <div class="card-deck-acoes">
            <small>${copias}/3</small>
            <button class="btn btn-gold" ${copias >= 3 || deck.length >= estado.deckMax ? "disabled" : ""}>+</button>
          </div>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => {
        if (contarCopias(deck, c.id) < 3 && deck.length < estado.deckMax) {
          deck.push(c.id);
          renderTelaDeck();
        }
      });
      grid.appendChild(card);
    });

    const lista = $("lista-deck-atual");
    lista.innerHTML = "";
    const contagem = {};
    deck.forEach((id) => (contagem[id] = (contagem[id] || 0) + 1));
    Object.entries(contagem).forEach(([id, qtd]) => {
      const c = getCartaById(id);
      if (!c) return;
      const row = document.createElement("div");
      row.className = "item-deck-lista";
      row.innerHTML = `<span>${qtd}x ${c.nome}</span><button class="btn-mini-rm" title="Remover 1 cópia">−</button>`;
      row.querySelector("button").addEventListener("click", () => {
        const idx = deck.indexOf(id);
        if (idx >= 0) deck.splice(idx, 1);
        renderTelaDeck();
      });
      lista.appendChild(row);
    });
  }

  // =========================================================
  // TELA 4: COMBATE 4x3
  // =========================================================
  function criarUnidade(personagemId, lado, row, col) {
    const p = getPersonagemById(personagemId);
    return {
      uid: gerarUid(lado),
      id: p.id,
      nome: p.nome,
      lado,
      imagemBase: p.imagem,
      imagemAtual: p.imagem,
      transformada: false,
      row,
      col,
      hpMax: p.energia,
      hp: p.energia,
      atributos: { ...p.atributos },
      habilidade_inata: p.habilidade_inata,
      status: [],
      jaAgiuNoTurno: false,
      primeiroAtaqueUsado: false,
      primeiroEspecialUsado: false,
      hpBaixoAtivado: false,
      jaReviveu: false,
      esquivaAtiva: false,
      banidaTurnos: 0,
      teletransporteLivre: false,
moveuNoTurno: false,
    };
  }

  function iniciarCombate() {
    estado.turno = 1;
    estado.jogadorAtivo = "p1";
    estado.maoVisivelDe = "p1";
    estado.unidadeSelecionadaUid = null;
    estado.cartaMaoSelecionadaUid = null;
    estado.alvoSelecionadoUid = null;
    estado.animando = false;
    estado.descarteUsadoNoTurno = false;
    estado.modoDescarte = false;
    estado.ataqueUsadoNoTurno = false;

    // Posições iniciais para 4 linhas (0..3) x 3 colunas (0..2)
    estado.unidades = [];
    const slotsP2 = [[1, 1], [1, 0], [1, 2], [0, 0], [0, 2]]; // IA / P2 no topo
    const slotsP1 = [[2, 1], [2, 0], [2, 2], [3, 0], [3, 2]]; // P1 na base

    estado.personagensP2.forEach((pid, i) => {
      const [r, c] = slotsP2[i] || [0, i % 3];
      estado.unidades.push(criarUnidade(pid, "p2", r, c));
    });
    estado.personagensP1.forEach((pid, i) => {
      const [r, c] = slotsP1[i] || [3, i % 3];
      estado.unidades.push(criarUnidade(pid, "p1", r, c));
    });

    estado.deckP1Inst = embaralhar(estado.deckP1).map((id) => ({ uid: gerarUid("c1"), carta: getCartaById(id) }));
    estado.deckP2Inst = embaralhar(estado.deckP2).map((id) => ({ uid: gerarUid("c2"), carta: getCartaById(id) }));
    estado.maoP1 = [];
    estado.maoP2 = [];

    for (let i = 0; i < 5; i++) {
      comprarCarta("p1");
      comprarCarta("p2");
    }

    $("label-p2").textContent = estado.modoJogo === "JxIA" ? `IA (${estado.dificuldade.toUpperCase()})` : "JOGADOR 2";
    $("btn-alternar-mao").style.display = estado.modoJogo === "JxJ" ? "inline-flex" : "none";
    $("log-batalha").innerHTML = "";

    if (estado.localizacao) {
      $("tabuleiro-bg").style.backgroundImage = `url('${estado.localizacao.imagem}')`;
    }

    addLog(`Batalha iniciada em ${estado.localizacao ? estado.localizacao.nome : "Arena"}!`);
    checarInatasEntradaEmCampo();
    renderCombate();
    mostrarTela("tela-combate");
  }

  function comprarCarta(lado) {
    const deck = lado === "p1" ? estado.deckP1Inst : estado.deckP2Inst;
    const mao = lado === "p1" ? estado.maoP1 : estado.maoP2;
    if (deck.length > 0 && mao.length < 8) mao.push(deck.pop());
  }

  function getUnidadePorUid(uid) {
    return estado.unidades.find((u) => u.uid === uid && u.hp > 0);
  }

  function getUnidadeNaCasa(row, col) {
    return estado.unidades.find((u) => u.hp > 0 && !estaBanida(u) && u.row === row && u.col === col);
  }

  function saoAdjacentes(u1, u2) {
    return Math.abs(u1.row - u2.row) <= 1 && Math.abs(u1.col - u2.col) <= 1;
  }

  function mostrarDestaqueEspecial(carta, tituloTag = "ATAQUE ESPECIAL") {
    return new Promise((resolve) => {
      const ov = $("overlay-especial");
      $("img-especial-destaque").src = carta.imagem;
      $("tag-especial-destaque").textContent = tituloTag;
      $("nome-especial-destaque").textContent = carta.nome;
      $("desc-especial-destaque").textContent = carta.descricao;
      ov.classList.remove("hidden");
      setTimeout(() => {
        ov.classList.add("hidden");
        resolve();
      }, 1500);
    });
  }

function mostrarOverlayVS(atk, def, label, isDistancia) {
    const ov = document.createElement("div");
    ov.className = "vs-overlay";
    ov.innerHTML = `
      <div class="vs-card-preview">
        <img src="${atk.imagemAtual}" alt="${atk.nome}" onerror="fallbackImagem(this)" />
        <span>${atk.nome}</span>
      </div>
      <div class="vs-badge">
        <strong>VS</strong>
        <small>${label} ${isDistancia ? "⚡ DISTÂNCIA" : "⚔️ FÍSICO"}</small>
      </div>
      <div class="vs-card-preview">
        <img src="${def.imagemAtual}" alt="${def.nome}" onerror="fallbackImagem(this)" />
        <span>${def.nome}</span>
      </div>
    `;
    document.body.appendChild(ov);
    setTimeout(() => ov.remove(), 1860);
  }

  async function dispararProjetil(atkUid, defUid) {
    const elAtk = document.getElementById(`card-${atkUid}`);
    const elDef = document.getElementById(`card-${defUid}`);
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

  function mostrarFlutuante(uid, texto) {
    const card = document.getElementById(`card-${uid}`);
    if (!card) return;
    const s = document.createElement("span");
    s.className = "float-dmg";
    s.textContent = texto;
    card.appendChild(s);
    setTimeout(() => s.remove(), 950);
  }

  function renderCombate() {
    const vivosP1 = estado.unidades.filter((u) => u.lado === "p1" && u.hp > 0).length;
    const vivosP2 = estado.unidades.filter((u) => u.lado === "p2" && u.hp > 0).length;

    $("vivos-p1").textContent = vivosP1;
    $("vivos-p2").textContent = vivosP2;
    $("deck-count-p1").textContent = estado.deckP1Inst.length;
    $("deck-count-p2").textContent = estado.deckP2Inst.length;
    $("mao-count-p1").textContent = estado.maoP1.length;
    $("mao-count-p2").textContent = estado.maoP2.length;

    const nomeAtivo =
      estado.jogadorAtivo === "p1" ? "Jogador 1" : estado.modoJogo === "JxIA" ? "IA" : "Jogador 2";
    $("fase-banner").textContent = `Turno ${estado.turno} • Vez de ${nomeAtivo}`;

    const uSel = getUnidadePorUid(estado.unidadeSelecionadaUid);
    const maoAtiva = estado.jogadorAtivo === "p1" ? estado.maoP1 : estado.maoP2;
    const cSel = maoAtiva.find((x) => x.uid === estado.cartaMaoSelecionadaUid);

    const btnDesc = $("btn-descartar-comprar");
    if (btnDesc) {
      const deckAtivo = estado.jogadorAtivo === "p1" ? estado.deckP1Inst : estado.deckP2Inst;
      const podeDescartar = !estado.descarteUsadoNoTurno && maoAtiva.length > 0 && deckAtivo.length > 0 && !estado.animando;
      btnDesc.disabled = !podeDescartar;
      btnDesc.textContent = estado.modoDescarte
        ? "Cancelar Descarte"
        : estado.descarteUsadoNoTurno
        ? "Descarte Usado"
        : "Descartar e Comprar (1/turno)";
      btnDesc.classList.toggle("btn-gold", estado.modoDescarte);
      btnDesc.classList.toggle("btn-outline", !estado.modoDescarte);
    }

    // Tabuleiro 4 LINHAS (r: 0..3) x 3 COLUNAS (c: 0..2)
    const board = $("tabuleiro-4x3");
    board.innerHTML = "";
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const casa = document.createElement("div");
        casa.className = "casa-tabuleiro";
        const u = getUnidadeNaCasa(r, c);

        if (!u) {
          const preso = uSel && temStatus(uSel, "aprisionamento");
          const preso = uSel && temStatus(uSel, "aprisionamento");
          
const podeMover =
            uSel &&
            !estaBanida(uSel) &&
            !preso &&
            !temStatus(uSel, "atordoado") &&
            !temStatus(uSel, "congelado") &&
            uSel.lado === estado.jogadorAtivo &&
            (uSel.teletransporteLivre ||
              (!uSel.moveuNoTurno &&
                (uSel.id === "op_sanji" ||
                  Math.abs(uSel.row - r) + Math.abs(uSel.col - c) === 1)));

          if (podeMover) {
            casa.classList.add("movimento-valido");
            casa.addEventListener("click", () => {
              uSel.row = r;
              uSel.col = c;
              if (uSel.teletransporteLivre) {
                uSel.teletransporteLivre = false;
              } else {
                uSel.moveuNoTurno = true;
              }
              addLog(`${uSel.nome} moveu-se para (${r + 1},${c + 1}).`);
              renderCombate();
            });
          }
        } else {
          const pct = Math.max(0, Math.round((u.hp / u.hpMax) * 100));
          const card = document.createElement("div");
          card.id = `card-${u.uid}`;
          card.className = `unidade-card ${u.lado}`;
          if (u.uid === estado.unidadeSelecionadaUid) card.classList.add("selecionada");
          if (u.uid === estado.alvoSelecionadoUid) card.classList.add("alvo-valido");

          const statusTags = u.status.map((s) => s.tipo).join(", ");
          card.innerHTML = `
            <img src="${u.imagemAtual}" alt="${u.nome}" onerror="fallbackImagem(this)" />
            <div class="unidade-info">
              <div class="unidade-nome">${u.nome}</div>
              <div class="hp-bar-wrap">
                <div class="hp-bar-fill ${pct <= 35 ? "low" : ""}" style="width:${pct}%"></div>
                <span class="hp-text-overlay">${u.hp}/${u.hpMax}</span>
              </div>
              <div class="stats-grid-mvp">
                <span>FOR <strong>${u.atributos.forca}</strong></span>
                <span>KI <strong>${u.atributos.energia_espiritual}</strong></span>
                <span>VEL <strong>${u.atributos.velocidade}</strong></span>
                <span>DISC <strong>${u.atributos.disciplina}</strong></span>
              </div>
              ${statusTags ? `<small style="color:#ff9f43;font-size:0.62rem;">${statusTags}</small>` : ""}
              ${u.esquivaAtiva ? `<small style="color:#38e2ff;font-size:0.62rem;">Esquiva</small>` : ""}
            </div>
          `;

          card.addEventListener("click", () => {
            if (estado.animando) return;
            if (u.lado === estado.jogadorAtivo) {
              estado.unidadeSelecionadaUid = u.uid;
              estado.alvoSelecionadoUid = null;
              if (estado.cartaMaoSelecionadaUid) {
                const instAtual = maoAtiva.find((x) => x.uid === estado.cartaMaoSelecionadaUid);
                if (instAtual && !cartaVinculadaAoPersonagem(instAtual.carta, u)) {
                  estado.cartaMaoSelecionadaUid = null;
                }
              }
            } else if (uSel) {
              estado.alvoSelecionadoUid = u.uid;
            }
            renderCombate();
          });

          casa.appendChild(card);
        }

        board.appendChild(casa);
      }
    }

    // Mão visível (no JxJ pode alternar)
    const ladoMao = estado.modoJogo === "JxJ" ? estado.maoVisivelDe : "p1";
    const maoRender = ladoMao === "p1" ? estado.maoP1 : estado.maoP2;
    $("titulo-mao").textContent = ladoMao === "p1" ? "Mão do Jogador 1" : "Mão do Jogador 2";

    const maoEl = $("mao-jogador");
    maoEl.innerHTML = "";
    maoRender.forEach((inst) => {
      const c = inst.carta;
      const ehLivre = c.tipo === "item" || c.tipo === "efeito_local";
      const compativel = ehLivre || !uSel || cartaVinculadaAoPersonagem(c, uSel);
      const el = document.createElement("div");
      el.className = `carta-mao${inst.uid === estado.cartaMaoSelecionadaUid ? " selecionada" : ""}`;
      if (!estado.modoDescarte && uSel && !compativel) {
        el.style.opacity = "0.45";
        el.title = `Vinculada a outro personagem`;
      }
      if (estado.modoDescarte) {
        el.style.borderColor = "#ff4d6d";
      }
      el.innerHTML = `
        <img src="${c.imagem}" alt="${c.nome}" onerror="fallbackImagem(this)" />
        <div class="carta-mao-body">
          <span>${c.subtipo || c.tipo}</span>
          <strong>${c.nome}</strong>
        </div>
      `;
      el.addEventListener("click", () => {
        if (estado.animando || ladoMao !== estado.jogadorAtivo) return;

        if (estado.modoDescarte) {
          const idx = maoRender.indexOf(inst);
          if (idx >= 0) maoRender.splice(idx, 1);
          if (estado.cartaMaoSelecionadaUid === inst.uid) estado.cartaMaoSelecionadaUid = null;
          estado.modoDescarte = false;
          estado.descarteUsadoNoTurno = true;
          comprarCarta(ladoMao);
          addLog(`${nomeAtivo} descartou "${c.nome}" e comprou 1 nova carta do deck.`);
          renderCombate();
          return;
        }

        // Itens e efeitos de localização podem ser usados por qualquer personagem
        if (ehLivre) {
          usarCartaSuporte(inst, ladoMao);
          return;
        }

        if (!uSel || uSel.lado !== ladoMao) {
          addLog("Selecione primeiro o personagem vinculado para usar esta carta.");
          return;
        }
        if (!cartaVinculadaAoPersonagem(c, uSel)) {
          const dono = getPersonagemById(c.personagem_id);
          addLog(`"${c.nome}" só pode ser usada por ${dono ? dono.nome : "seu personagem vinculado"}!`);
          return;
        }
        if (temStatus(uSel, "privacao_sentidos") && (c.tipo === "ataque" || c.tipo === "habilidade")) {
          addLog(`${uSel.nome} está sob Privação dos Sentidos e só pode usar ataque físico básico!`);
          return;
        }

        if (c.tipo === "ataque") {
          estado.cartaMaoSelecionadaUid =
            estado.cartaMaoSelecionadaUid === inst.uid ? null : inst.uid;
          renderCombate();
        } else {
          usarCartaSuporte(inst, ladoMao);
        }
      });
      maoEl.appendChild(el);
    });

    // Apenas 1 ataque por turno
    const btnAtk = $("btn-executar-ataque");
    const alvo = getUnidadePorUid(estado.alvoSelecionadoUid);
    const impedido =
      estado.ataqueUsadoNoTurno ||
      !uSel ||
      estaBanida(uSel) ||
      temStatus(uSel, "atordoado") ||
      temStatus(uSel, "congelado");
    const podeAtacar = !impedido && alvo && !estaBanida(alvo) && uSel.lado === estado.jogadorAtivo;
    btnAtk.disabled = !podeAtacar;
    btnAtk.textContent = estado.ataqueUsadoNoTurno
      ? "Ataque Usado no Turno"
      : cSel
      ? `Usar ${cSel.carta.nome}`
      : "Atacar Alvo (Básico)";

    $("resumo-combate").textContent = estado.modoDescarte
      ? "Modo Descarte ativo: clique em 1 carta da sua mão para descartá-la e comprar 1 do deck."
      : uSel
      ? `${uSel.nome} selecionado${
          estado.ataqueUsadoNoTurno ? " [Ataque já usado; pode continuar movendo]" : ""
        }${
          temStatus(uSel, "privacao_sentidos") ? " [Privação: apenas ataque físico básico]" : ""
        }${alvo ? ` → Alvo: ${alvo.nome}` : " (escolha uma casa vazia ou um inimigo)"}.`
      : "Selecione um guerreiro seu para mover ou atacar.";
  }

  async function usarCartaSuporte(inst, lado) {
    const c = inst.carta;
    const mao = lado === "p1" ? estado.maoP1 : estado.maoP2;
    const ehLivre = c.tipo === "item" || c.tipo === "efeito_local";
    const uSel = getUnidadePorUid(estado.unidadeSelecionadaUid);

    // Se for item/efeito, usa o aliado selecionado ou o primeiro aliado vivo automaticamente
    const alvoAliado =
      uSel && uSel.lado === lado
        ? uSel
        : estado.unidades.find((u) => u.lado === lado && u.hp > 0 && !estaBanida(u));

    if (!ehLivre && (!uSel || uSel.lado !== lado)) {
      addLog("Selecione primeiro um guerreiro seu para aplicar esta habilidade.");
      return;
    }
    if (!ehLivre && !cartaVinculadaAoPersonagem(c, uSel)) {
      const dono = getPersonagemById(c.personagem_id);
      addLog(`"${c.nome}" só pode ser usada por ${dono ? dono.nome : "seu personagem vinculado"}!`);
      return;
    }
    if (!ehLivre && temStatus(uSel, "privacao_sentidos") && c.tipo === "habilidade") {
      addLog(`${uSel.nome} está sob Privação dos Sentidos e não pode usar habilidades!`);
      return;
    }

    estado.animando = true;
    await mostrarDestaqueEspecial(
      c,
      c.subtipo === "transformacao" ? "TRANSFORMAÇÃO" : c.subtipo === "tatica" ? "HABILIDADE TÁTICA" : c.tipo.toUpperCase()
    );

    if (c.tipo === "habilidade" && c.subtipo === "transformacao") {
      if (c.modificadores) {
        Object.entries(c.modificadores).forEach(([attr, val]) => {
          uSel.atributos[attr] = (uSel.atributos[attr] || 0) + val;
        });
      }
      uSel.imagemAtual = c.imagem;
      uSel.transformada = true;
      addLog(`${uSel.nome} se transformou com ${c.nome}!`);
    } else if (c.tipo === "habilidade" && c.subtipo === "tatica" && c.efeito) {
      if (c.efeito.acao === "banir_temporario") {
        const alvo = getUnidadePorUid(estado.alvoSelecionadoUid);
        if (!alvo || estaBanida(alvo)) {
          addLog("Selecione um inimigo alvo no tabuleiro para usar Outra Dimensão!");
          estado.animando = false;
          return;
        }
        alvo.banidaTurnos = c.efeito.duracao_turnos || 1;
        estado.alvoSelecionadoUid = null;
        addLog(`${uSel.nome} baniu ${alvo.nome} para Outra Dimensão por ${alvo.banidaTurnos} turno(s)!`);
      } else if (c.efeito.acao === "mover_livre_e_buff") {
        uSel.teletransporteLivre = true;
        uSel.atributos[c.efeito.atributo] += c.efeito.valor;
        addLog(`${uSel.nome} ativou ${c.nome}: movimento livre + ${c.efeito.valor} ${c.efeito.atributo}!`);
      } else if (c.efeito.acao === "esquiva_e_buff") {
        uSel.esquivaAtiva = true;
        uSel.atributos[c.efeito.atributo] += c.efeito.valor;
        addLog(`${uSel.nome} ativou ${c.nome}: esquiva no próximo ataque + ${c.efeito.valor} ${c.efeito.atributo}!`);
      }
    } else if (c.tipo === "habilidade" && c.subtipo === "tecnica") {
      if (c.modificadores) {
        Object.entries(c.modificadores).forEach(([attr, val]) => {
          uSel.atributos[attr] = (uSel.atributos[attr] || 0) + val;
        });
      }
      if (c.efeito && c.efeito.acao === "curar_e_buff") {
        uSel.hp = Math.min(uSel.hpMax, uSel.hp + c.efeito.valor_cura);
        uSel.atributos[c.efeito.atributo] += c.efeito.valor_buff;
      }
      addLog(`${uSel.nome} ativou a técnica ${c.nome}!`);
    } else if (c.tipo === "item" && c.efeito && alvoAliado) {
      if (c.efeito.acao === "curar_total") {
        alvoAliado.hp = alvoAliado.hpMax;
        addLog(`${alvoAliado.nome} usou ${c.nome} e restaurou toda a Energia!`);
      } else if (c.efeito.acao === "curar_valor") {
        alvoAliado.hp = Math.min(alvoAliado.hpMax, alvoAliado.hp + c.efeito.valor);
        addLog(`${alvoAliado.nome} recuperou +${c.efeito.valor} HP com ${c.nome}.`);
      } else if (c.efeito.acao === "buff_atributo") {
        alvoAliado.atributos[c.efeito.atributo] += c.efeito.valor;
        addLog(`${alvoAliado.nome} recebeu +${c.efeito.valor} de ${c.efeito.atributo} (${c.nome}).`);
      }
    } else if (c.tipo === "efeito_local" && c.efeito) {
      const acao = c.efeito.acao;
      if (acao === "comprar_cartas") {
        for (let i = 0; i < (c.efeito.quantidade || 1); i++) comprarCarta(lado);
        if (c.efeito.curar_aliado && alvoAliado) {
          alvoAliado.hp = Math.min(alvoAliado.hpMax, alvoAliado.hp + c.efeito.curar_aliado);
        }
        addLog(`${lado.toUpperCase()} usou ${c.nome} e comprou carta(s).`);
      } else if (acao === "curar_valor" && alvoAliado) {
        alvoAliado.hp = Math.min(alvoAliado.hpMax, alvoAliado.hp + c.efeito.valor);
        addLog(`${alvoAliado.nome} recuperou +${c.efeito.valor} HP (${c.nome}).`);
      } else if (acao === "buff_atributo" && alvoAliado) {
        alvoAliado.atributos[c.efeito.atributo] += c.efeito.valor;
        addLog(`${alvoAliado.nome} ganhou +${c.efeito.valor} em ${c.efeito.atributo} (${c.nome}).`);
      } else if (acao === "buff_atributos" && alvoAliado && c.efeito.modificadores) {
        Object.entries(c.efeito.modificadores).forEach(([attr, val]) => {
          alvoAliado.atributos[attr] += val;
        });
        addLog(`${alvoAliado.nome} recebeu bônus de ${c.nome}!`);
      } else if (acao === "debuff_atributo") {
        const inimigos = estado.unidades.filter((u) => u.lado !== lado && u.hp > 0 && !estaBanida(u));
        const alvos = c.alvo === "todos_inimigos" ? inimigos : [getUnidadePorUid(estado.alvoSelecionadoUid) || inimigos[0]].filter(Boolean);
        alvos.forEach((ini) => aplicarDebuffAtributo(ini, c.efeito.atributo, c.efeito.valor));
        addLog(`${c.nome} reduziu ${c.efeito.atributo} em ${c.efeito.valor}!`);
      } else if (acao === "aplicar_status") {
        const inimigos = estado.unidades.filter((u) => u.lado !== lado && u.hp > 0 && !estaBanida(u));
        const alvos = c.alvo === "todos_inimigos" ? inimigos : [getUnidadePorUid(estado.alvoSelecionadoUid) || inimigos[0]].filter(Boolean);
        alvos.forEach((ini) =>
          adicionarStatus(ini, {
            tipo: c.efeito.status,
            duracao_turnos: c.efeito.duracao_turnos || 1,
            dano_turno: c.efeito.dano_turno || 0
          })
        );
      } else if (acao === "descartar_aleatorio" || acao === "descartar_tipo") {
        const maoOpo = lado === "p1" ? estado.maoP2 : estado.maoP1;
        if (maoOpo.length > 0) {
          let idxDesc = Math.floor(Math.random() * maoOpo.length);
          if (acao === "descartar_tipo") {
            const achado = maoOpo.findIndex((x) => x.carta.tipo === c.efeito.tipo_carta);
            if (achado >= 0) idxDesc = achado;
          }
          const removida = maoOpo.splice(idxDesc, 1)[0];
          addLog(`${c.nome} fez o oponente descartar "${removida.carta.nome}"!`);
        }
      } else if (acao === "descartar_topo_deck") {
        const deckOpo = lado === "p1" ? estado.deckP2Inst : estado.deckP1Inst;
        for (let i = 0; i < (c.efeito.quantidade || 1); i++) deckOpo.pop();
        addLog(`${c.nome} descartou carta(s) do topo do deck oponente!`);
      }
    }

    const idx = mao.indexOf(inst);
    if (idx >= 0) mao.splice(idx, 1);

    estado.animando = false;
    renderCombate();
  }

  async function executarAtaque(uAtk, uDef, instCarta = null) {
    estado.animando = true;

    // Privação dos Sentidos: bloqueia ataque especial
    if (instCarta && temStatus(uAtk, "privacao_sentidos")) {
      addLog(`${uAtk.nome} está sob Privação dos Sentidos e só pode usar ataque físico básico!`);
      instCarta = null;
    }

    const isEspecial = !!instCarta;
    const isDistancia = isEspecial && instCarta.carta.alcance === "distancia";

    if (!isDistancia && !saoAdjacentes(uAtk, uDef)) {
      addLog("Ataque corpo a corpo exige que os personagens estejam em casas adjacentes!");
      estado.animando = false;
      return;
    }

    if (uDef.esquivaAtiva) {
      uDef.esquivaAtiva = false;
      uAtk.jaAgiuNoTurno = true;
      estado.ataqueUsadoNoTurno = true;
      addLog(`${uDef.nome} esquivou do ataque de ${uAtk.nome}!`);
      estado.cartaMaoSelecionadaUid = null;
      estado.alvoSelecionadoUid = null;
      estado.animando = false;
      renderCombate();
      return;
    }

    // Cálculo do dano do atacante
    let dano = 10;
    let ignoraDefesa = false;

    if (isEspecial) {
      const c = instCarta.carta;
      await mostrarDestaqueEspecial(c, "ATAQUE ESPECIAL");
      dano = c.dano_base || 15;
      if (c.bonus && uAtk.atributos[c.bonus.atributo] >= c.bonus.minimo) {
        dano += c.bonus.dano_extra;
      }
      if (c.status && c.status.tipo === "perfuracao") ignoraDefesa = true;

      if (uAtk.id === "naruto_kakashi" && !uAtk.primeiroEspecialUsado) {
        dano += 5;
        uAtk.primeiroEspecialUsado = true;
        addLog(`${uAtk.nome} ativou Ninja Copiador (+5 dano)!`);
      }

      const mao = uAtk.lado === "p1" ? estado.maoP1 : estado.maoP2;
      const idx = mao.indexOf(instCarta);
      if (idx >= 0) mao.splice(idx, 1);
    }

    if ((uAtk.id === "dbz_trunks" || uAtk.id === "sx_saito") && !uAtk.primeiroAtaqueUsado) {
      dano += 5;
      addLog(`${uAtk.nome} ativou bônus de primeiro ataque (+5 dano)!`);
    }
    uAtk.primeiroAtaqueUsado = true;

    if (uAtk.id === "dbz_vegeta" && uAtk.hp < uDef.hp) dano += 4;
    if (uAtk.id === "op_nami" && isDistancia) dano += 3;
    if (uAtk.id === "sx_shishio" && !isDistancia) dano += 4;

    if (!ignoraDefesa) {
      let reducao = 0;
      if (uDef.id === "ss_shiryu" && !isDistancia) reducao += 3;
      if (uDef.id === "naruto_gaara" && !isDistancia) reducao += 3;
      if (uDef.id === "op_luffy" && !isEspecial && !isDistancia) reducao += 3;
      if (uDef.id === "sx_sanosuke" && !isDistancia) reducao += 3;
      if (uDef.id === "op_kaido" && uDef.hp > 30) reducao += 4;

      if ((uAtk.id === "dbz_freeza" && isDistancia) || uAtk.id === "naruto_pain") {
        reducao = Math.max(0, reducao - 3);
      }
      dano = Math.max(1, dano - reducao);
    }

    if (temStatus(uDef, "quebra_defesa")) dano += 3;

    // Helpers internos para aplicar o golpe do atacante e o contra-ataque do defensor
    const labelGolpe = isEspecial ? instCarta.carta.nome : "Ataque Físico Básico";

    async function aplicarGolpeAtacante() {
      const elAtk = document.getElementById(`card-${uAtk.uid}`);
      if (elAtk) elAtk.classList.add("anim-atacando");
      if (isDistancia) {
        await dispararProjetil(uAtk.uid, uDef.uid);
      } else {
        await esperar(220);
      }

      uDef.hp = Math.max(0, uDef.hp - dano);
      addLog(`${uAtk.nome} atingiu ${uDef.nome} com ${labelGolpe} (-${dano} HP).`);
      renderCombate();

      const elDef = document.getElementById(`card-${uDef.uid}`);
      if (elDef) elDef.classList.add("anim-dano");
      mostrarFlutuante(uDef.uid, uDef.hp <= 0 ? `-${dano} KO!` : `-${dano}`);
      await esperar(480);
      if (elAtk) elAtk.classList.remove("anim-atacando");
      if (elDef) elDef.classList.remove("anim-dano");

      // Efeitos pós-acerto
      if (isEspecial && instCarta.carta.status) {
        const st = instCarta.carta.status;
        if (st.tipo === "dreno_energia") {
          uAtk.hp = Math.min(uAtk.hpMax, uAtk.hp + Math.round(dano * 0.5));
        } else if (st.tipo !== "perfuracao") {
          adicionarStatus(uDef, st, uAtk);
        }
      }

      if (uAtk.id === "ss_hyoga") aplicarDebuffAtributo(uDef, "velocidade", -4);
      if (uAtk.id === "naruto_itachi") aplicarDebuffAtributo(uDef, "disciplina", -4);
      if (uDef.id === "ss_shun" && uDef.hp > 0) {
        uDef.hp = Math.min(uDef.hpMax, uDef.hp + 3);
      }

      checarInataHpBaixo(uDef);
      checarMorteERevive(uDef, uAtk);
    }

    async function aplicarContraAtaque() {
      if (temStatus(uDef, "confusao") || temStatus(uDef, "atordoado") || temStatus(uDef, "congelado")) {
        return;
      }
      const elDef = document.getElementById(`card-${uDef.uid}`);
      if (elDef) elDef.classList.add("anim-atacando");
      await esperar(220);

      let contra = 6;
      if (uAtk.id === "ss_shaka" || uAtk.id === "naruto_sasuke" || uAtk.id === "sx_aoshi") {
        contra = Math.max(1, contra - 3);
      }
      uAtk.hp = Math.max(0, uAtk.hp - contra);
      addLog(`${uDef.nome} atacou ${uAtk.nome} com Ataque Físico Básico (-${contra} HP).`);
      renderCombate();

      const elAtk = document.getElementById(`card-${uAtk.uid}`);
      if (elAtk) elAtk.classList.add("anim-dano");
      mostrarFlutuante(uAtk.uid, uAtk.hp <= 0 ? `-${contra} KO!` : `-${contra}`);
      await esperar(480);
      if (elDef) elDef.classList.remove("anim-atacando");
      if (elAtk) elAtk.classList.remove("anim-dano");

      checarInataHpBaixo(uAtk);
      checarMorteERevive(uAtk, uDef);
    }

    // ===== OVERLAY VS (+1s em evidência) =====
    mostrarOverlayVS(uAtk, uDef, labelGolpe, isDistancia);
    await esperar(1550);

    uAtk.jaAgiuNoTurno = true;
    estado.ataqueUsadoNoTurno = true;

    // ===== RESOLUÇÃO POR VELOCIDADE NOS ATAQUES FÍSICOS =====
    if (isDistancia) {
      await aplicarGolpeAtacante();
    } else {
      const defMaisRapido = uDef.atributos.velocidade > uAtk.atributos.velocidade;
      if (defMaisRapido) {
        addLog(`${uDef.nome} é mais rápido (VEL ${uDef.atributos.velocidade} vs ${uAtk.atributos.velocidade}) e ataca primeiro!`);
        await aplicarContraAtaque();
        if (uAtk.hp > 0) {
          await esperar(250);
          await aplicarGolpeAtacante();
        }
      } else {
        addLog(`${uAtk.nome} ataca primeiro (VEL ${uAtk.atributos.velocidade} vs ${uDef.atributos.velocidade})!`);
        await aplicarGolpeAtacante();
        if (uDef.hp > 0) {
          await esperar(250);
          await aplicarContraAtaque();
        }
      }
    }

    estado.cartaMaoSelecionadaUid = null;
    estado.alvoSelecionadoUid = null;
    estado.animando = false;

    verificarFimDePartida();
    renderCombate();
  }

  function verificarFimDePartida() {
    const v1 = estado.unidades.some((u) => u.lado === "p1" && u.hp > 0);
    const v2 = estado.unidades.some((u) => u.lado === "p2" && u.hp > 0);
    if (!v1 || !v2) {
      $("modal-titulo").textContent = v1 ? "Vitória do Jogador 1!" : estado.modoJogo === "JxIA" ? "Vitória da IA!" : "Vitória do Jogador 2!";
      $("modal-texto").textContent = "A batalha no Multiverso chegou ao fim.";
      $("modal-fim").classList.remove("hidden");
    }
  }

  $("btn-executar-ataque").addEventListener("click", () => {
    const uAtk = getUnidadePorUid(estado.unidadeSelecionadaUid);
    const uDef = getUnidadePorUid(estado.alvoSelecionadoUid);
    if (!uAtk || !uDef) return;
    const mao = estado.jogadorAtivo === "p1" ? estado.maoP1 : estado.maoP2;
    const inst = mao.find((x) => x.uid === estado.cartaMaoSelecionadaUid);
    executarAtaque(uAtk, uDef, inst || null);
  });

  $("btn-ataque-basico").addEventListener("click", () => {
    estado.cartaMaoSelecionadaUid = null;
    renderCombate();
  });

  $("btn-alternar-mao").addEventListener("click", () => {
    estado.maoVisivelDe = estado.maoVisivelDe === "p1" ? "p2" : "p1";
    renderCombate();
  });

  $("btn-passar-turno").addEventListener("click", () => {
    if (estado.animando) return;
    passarTurno();
  });

  $("btn-sair-combate").addEventListener("click", () => mostrarTela("tela-inicial"));
  $("btn-nova-partida").addEventListener("click", () => {
    $("modal-fim").classList.add("hidden");
    mostrarTela("tela-inicial");
  });

const btnDescartarComprar = $("btn-descartar-comprar");
  if (btnDescartarComprar) {
    btnDescartarComprar.addEventListener("click", () => {
      if (estado.animando || estado.descarteUsadoNoTurno) return;
      estado.modoDescarte = !estado.modoDescarte;
      renderCombate();
    });
  }

  async function processarInicioTurno(lado) {
    const minhas = estado.unidades.filter((u) => u.lado === lado && u.hp > 0);

    for (const u of minhas) {
      u.jaAgiuNoTurno = false;
u.moveuNoTurno = false;

      // Retorno de Outra Dimensão
      if (u.banidaTurnos > 0) {
        u.banidaTurnos--;
        if (u.banidaTurnos === 0) addLog(`${u.nome} retornou da Outra Dimensão!`);
        continue;
      }

      // Regeneração inata (Piccolo e Sakura)
      if (u.id === "dbz_piccolo" || u.id === "naruto_sakura") {
        u.hp = Math.min(u.hpMax, u.hp + 4);
      }

      // Dano contínuo de status
      u.status.forEach((s) => {
        if (s.danoTurno) {
          u.hp = Math.max(0, u.hp - s.danoTurno);
          addLog(`${u.nome} sofreu ${s.danoTurno} de dano por ${s.tipo}.`);
          checarInataHpBaixo(u);
          checarMorteERevive(u);
        }
        s.turnos--;
        if (s.turnos <= 0 && s.reverter) {
          Object.entries(s.reverter).forEach(([attr, val]) => {
            u.atributos[attr] += val;
          });
        }
      });
      u.status = u.status.filter((s) => s.turnos > 0);

      // Controle Mental (Satã Imperial)
      if (u.hp > 0 && u.status.some((s) => s.tipo === "controle_mental")) {
        const aliados = estado.unidades.filter((a) => a.lado === u.lado && a.hp > 0 && !estaBanida(a) && a.uid !== u.uid);
        const vitima = aliados.length > 0 ? aliados[Math.floor(Math.random() * aliados.length)] : u;
        const danoAuto = 10;
        vitima.hp = Math.max(0, vitima.hp - danoAuto);
        u.jaAgiuNoTurno = true;
        addLog(`CONTROLE MENTAL! ${u.nome} atacou ${vitima.nome} (-${danoAuto} HP)!`);
        checarInataHpBaixo(vitima);
        checarMorteERevive(vitima, u);
      }
    }
  }

  async function passarTurno() {
    estado.jogadorAtivo = estado.jogadorAtivo === "p1" ? "p2" : "p1";
    if (estado.jogadorAtivo === "p1") estado.turno++;
    estado.unidadeSelecionadaUid = null;
    estado.cartaMaoSelecionadaUid = null;
    estado.alvoSelecionadoUid = null;
	estado.descarteUsadoNoTurno = false;
    estado.modoDescarte = false;
estado.ataqueUsadoNoTurno = false;

    await processarInicioTurno(estado.jogadorAtivo);
    comprarCarta(estado.jogadorAtivo);
    verificarFimDePartida();
    renderCombate();

    if (estado.modoJogo === "JxIA" && estado.jogadorAtivo === "p2") {
      await executarTurnoIA();
    }
  }

  async function executarTurnoIA() {
    estado.animando = true;
    await esperar(600);

    const nivel = estado.dificuldade; // "facil" | "medio" | "dificil"
    const minhas = estado.unidades.filter((u) => u.lado === "p2" && u.hp > 0 && !estaBanida(u));
    const inimigos = estado.unidades.filter((u) => u.lado === "p1" && u.hp > 0 && !estaBanida(u));

    if (minhas.length === 0 || inimigos.length === 0) {
      estado.animando = false;
      return;
    }

    // 1. USO DE CARTAS DE SUPORTE (de acordo com o nível)
    // Fácil: NÃO usa itens nem habilidades (só ataques especiais)
    // Médio: usa itens (e efeitos locais)
    // Difícil: usa itens, efeitos locais e habilidades (transformações/táticas/técnicas)
    if (nivel === "medio" || nivel === "dificil") {
      const cartasSuporteValidas = [...estado.maoP2].filter((inst) => {
        const c = inst.carta;
        if (nivel === "medio") {
          return c.tipo === "item" || c.tipo === "efeito_local";
        }
        return c.tipo === "item" || c.tipo === "efeito_local" || c.tipo === "habilidade";
      });

      for (const inst of cartasSuporteValidas) {
        const c = inst.carta;

        // Se for habilidade vinculada, encontra o personagem dono vivo e sem Privação dos Sentidos
        let dono = null;
        if (c.tipo === "habilidade") {
          dono = minhas.find(
            (u) => cartaVinculadaAoPersonagem(c, u) && !temStatus(u, "privacao_sentidos")
          );
          if (!dono) continue;
          estado.unidadeSelecionadaUid = dono.uid;

          // Se for Outra Dimensão (banir_temporario), seleciona um inimigo alvo
          if (c.subtipo === "tatica" && c.efeito && c.efeito.acao === "banir_temporario") {
            const alvoBan = inimigos.sort((a, b) => b.hp - a.hp)[0];
            if (!alvoBan) continue;
            estado.alvoSelecionadoUid = alvoBan.uid;
          }
        } else {
          // Item ou efeito local: aplica no aliado com menor HP
          const aliadoAlvo = [...minhas].sort((a, b) => a.hp - b.hp)[0];
          if (!aliadoAlvo) continue;
          estado.unidadeSelecionadaUid = aliadoAlvo.uid;
        }

        await usarCartaSuporte(inst, "p2");
        await esperar(400);

        // No modo médio usa no máximo 1 suporte por turno; no difícil pode usar até 2
        if (nivel === "medio") break;
      }
    }

    // 2. MOVIMENTAÇÃO (cada personagem pode mover 1 vez por turno)
    const vivosIA = estado.unidades.filter((u) => u.lado === "p2" && u.hp > 0 && !estaBanida(u));
    const vivosP1 = estado.unidades.filter((u) => u.lado === "p1" && u.hp > 0 && !estaBanida(u));

    for (const u of vivosIA) {
      if (u.moveuNoTurno || temStatus(u, "aprisionamento") || temStatus(u, "atordoado") || temStatus(u, "congelado")) {
        continue;
      }
      const jaAdjacente = vivosP1.some((ini) => saoAdjacentes(u, ini));
      if (jaAdjacente) continue;

      const alvoProx = [...vivosP1].sort(
        (a, b) =>
          Math.abs(a.row - u.row) + Math.abs(a.col - u.col) -
          (Math.abs(b.row - u.row) + Math.abs(b.col - u.col))
      )[0];
      if (!alvoProx) break;

      const dirs = [
        [1, 0], [-1, 0], [0, 1], [0, -1]
      ];
      let melhorCasa = null;
      let melhorDist = Math.abs(alvoProx.row - u.row) + Math.abs(alvoProx.col - u.col);

      for (const [dr, dc] of dirs) {
        const nr = u.row + dr;
        const nc = u.col + dc;
        if (nr >= 0 && nr < 4 && nc >= 0 && nc < 3 && !getUnidadeNaCasa(nr, nc)) {
          const d = Math.abs(alvoProx.row - nr) + Math.abs(alvoProx.col - nc);
          if (d < melhorDist) {
            melhorDist = d;
            melhorCasa = [nr, nc];
          }
        }
      }

      if (melhorCasa) {
        u.row = melhorCasa[0];
        u.col = melhorCasa[1];
        u.moveuNoTurno = true;
        addLog(`IA: ${u.nome} moveu-se para (${u.row + 1},${u.col + 1}).`);
        renderCombate();
        await esperar(300);
      }
    }

    // 3. ATAQUE (apenas 1 ataque por turno para a IA)
    const atacantes = estado.unidades.filter(
      (u) =>
        u.lado === "p2" &&
        u.hp > 0 &&
        !estaBanida(u) &&
        !u.jaAgiuNoTurno &&
        !temStatus(u, "atordoado") &&
        !temStatus(u, "congelado")
    );
    const alvos = estado.unidades.filter((u) => u.lado === "p1" && u.hp > 0 && !estaBanida(u));

    let atacou = false;
    for (const u of atacantes) {
      if (alvos.length === 0) break;
      const alvo = [...alvos].sort((a, b) => a.hp - b.hp)[0];
      const podeEspecial = !temStatus(u, "privacao_sentidos");
      const cartaAtk = podeEspecial
        ? estado.maoP2.find((c) => c.carta.tipo === "ataque" && cartaVinculadaAoPersonagem(c.carta, u))
        : null;

      if (cartaAtk && (cartaAtk.carta.alcance === "distancia" || saoAdjacentes(u, alvo))) {
        await executarAtaque(u, alvo, cartaAtk);
        atacou = true;
        break;
      } else if (saoAdjacentes(u, alvo)) {
        await executarAtaque(u, alvo, null);
        atacou = true;
        break;
      }
    }

    if (!atacou) {
      addLog("IA: Nenhum alvo ao alcance neste turno.");
    }

    estado.animando = false;
    if (
      estado.unidades.some((u) => u.lado === "p1" && u.hp > 0) &&
      estado.unidades.some((u) => u.lado === "p2" && u.hp > 0)
    ) {
      await esperar(400);
      passarTurno();
    }
  }

// =========================================================
  // MP3 PLAYER (/musicas)
  // =========================================================
  const PLAYLIST_MUSICAS = [
    { nome: "Tema Rock Roll", arquivo: "musicas/Where_Worlds_Collide.mp3" },
    { nome: "Tema K-pop", arquivo: "musicas/One_Last_Draw.mp3" },
    { nome: "Tema NigthWish", arquivo: "musicas/warriors_of_a_thousand_realms.mp3" },
{ nome: "Tema Iron Maiden", arquivo: "musicas/the_last_gambit.mp3" },
{ nome: "Tema Strigth Kids", arquivo: "musicas/4x3.mp3" }
  ];

  let playlistAtiva = [...PLAYLIST_MUSICAS];
  let idxMusica = 0;

  function inicializarMp3Player() {
    const audio = $("audio-player");
    const btnPlay = $("mp3-play");
    const btnPrev = $("mp3-prev");
    const btnNext = $("mp3-next");
    const titulo = $("mp3-titulo");
    const volume = $("mp3-volume");
    const fileInput = $("mp3-file-input");

    if (!audio || !btnPlay) return;

    function carregarFaixa(index, autoPlay = false) {
      if (playlistAtiva.length === 0) {
        titulo.textContent = "Sem músicas";
        return;
      }
      idxMusica = (index + playlistAtiva.length) % playlistAtiva.length;
      const faixa = playlistAtiva[idxMusica];
      audio.src = faixa.arquivo;
      titulo.textContent = faixa.nome;
      if (autoPlay) {
        audio.play().then(() => {
          btnPlay.textContent = "⏸";
        }).catch(() => {
          btnPlay.textContent = "▶";
        });
      }
    }

    btnPlay.addEventListener("click", () => {
      if (!audio.src) carregarFaixa(idxMusica, false);
      if (audio.paused) {
        audio.play().then(() => (btnPlay.textContent = "⏸")).catch(() => {
          addLog("Não foi possível tocar o arquivo. Confira o nome em /musicas ou use o botão 📁.");
        });
      } else {
        audio.pause();
        btnPlay.textContent = "▶";
      }
    });

    btnPrev.addEventListener("click", () => carregarFaixa(idxMusica - 1, !audio.paused));
    btnNext.addEventListener("click", () => carregarFaixa(idxMusica + 1, !audio.paused));

    audio.addEventListener("ended", () => carregarFaixa(idxMusica + 1, true));

    volume.addEventListener("input", () => {
      audio.volume = parseFloat(volume.value);
    });
    audio.volume = parseFloat(volume.value);

    // Permite selecionar qualquer arquivo MP3 manualmente pelo botão 📁
    fileInput.addEventListener("change", (ev) => {
      const files = Array.from(ev.target.files || []);
      if (files.length === 0) return;
      playlistAtiva = files.map((f) => ({
        nome: f.name.replace(/\.[^/.]+$/, ""),
        arquivo: URL.createObjectURL(f)
      }));
      carregarFaixa(0, true);
    });

    carregarFaixa(0, false);
  }

  inicializarMp3Player();
})();