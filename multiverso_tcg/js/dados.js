window.DADOS_MULTIVERSO = {
  personagens: [
    // ==================== DBZ ====================
    {
      id: "dbz_goku",
      nome: "Goku",
      franquia: "DBZ",
      tags: ["Saiyajin", "Guerreiro Z"],
      energia: 62,
      atributos: { forca: 66, energia_espiritual: 76, velocidade: 68, disciplina: 62 },
      habilidade_inata: { nome: "Zenkai", descricao: "Ao cair para 20 HP ou menos, ganha +10 em todos os atributos." },
      imagem: "images/cards/personagens/goku.jpg"
    },
    {
      id: "dbz_vegeta",
      nome: "Vegeta",
      franquia: "DBZ",
      tags: ["Saiyajin", "Príncipe", "Guerreiro Z"],
      energia: 58,
      atributos: { forca: 70, energia_espiritual: 76, velocidade: 66, disciplina: 58 },
      habilidade_inata: { nome: "Orgulho Saiyajin", descricao: "Causa +4 de dano quando está com menos HP que o alvo." },
      imagem: "images/cards/personagens/vegeta.jpg"
    },
    {
      id: "dbz_gohan",
      nome: "Gohan",
      franquia: "DBZ",
      tags: ["Saiyajin", "Meio-Saiyajin", "Guerreiro Z"],
      energia: 56,
      atributos: { forca: 64, energia_espiritual: 74, velocidade: 64, disciplina: 68 },
      habilidade_inata: { nome: "Potencial Oculto", descricao: "Quando um aliado é derrotado, ganha +12 de Ki e Força." },
      imagem: "images/cards/personagens/gohan.jpg"
    },
    {
      id: "dbz_piccolo",
      nome: "Piccolo",
      franquia: "DBZ",
      tags: ["Namekuseijin", "Guerreiro Z"],
      energia: 60,
      atributos: { forca: 62, energia_espiritual: 70, velocidade: 62, disciplina: 74 },
      habilidade_inata: { nome: "Regeneração Namek", descricao: "Recupera +4 de Energia no início de cada turno." },
      imagem: "images/cards/personagens/piccolo.jpg"
    },
    {
      id: "dbz_trunks",
      nome: "Trunks do Futuro",
      franquia: "DBZ",
      tags: ["Saiyajin", "Espadachim", "Guerreiro Z"],
      energia: 57,
      atributos: { forca: 66, energia_espiritual: 70, velocidade: 70, disciplina: 65 },
      habilidade_inata: { nome: "Golpe Resoluto", descricao: "Primeiro ataque da partida causa +5 de dano." },
      imagem: "images/cards/personagens/trunks.jpg"
    },
    {
      id: "dbz_freeza",
      nome: "Freeza",
      franquia: "DBZ",
      tags: ["Arcosiano", "Vilão"],
      energia: 60,
      atributos: { forca: 64, energia_espiritual: 78, velocidade: 68, disciplina: 66 },
      habilidade_inata: { nome: "Crueldade Imperador", descricao: "Ataques à distância ignoram 3 de defesa/contra-efeito." },
      imagem: "images/cards/personagens/freeza.jpg"
    },
    {
      id: "dbz_cell",
      nome: "Cell",
      franquia: "DBZ",
      tags: ["Androide", "Vilão"],
      energia: 65,
      atributos: { forca: 68, energia_espiritual: 74, velocidade: 62, disciplina: 66 },
      habilidade_inata: { nome: "Células Perfeitas", descricao: "Ao derrotar um inimigo, restaura +10 de Energia." },
      imagem: "images/cards/personagens/cell.jpg"
    },

    // ==================== SAINT SEIYA ====================
    {
      id: "ss_seiya",
      nome: "Seiya de Pégaso",
      franquia: "SS",
      tags: ["Cavaleiro de Bronze", "Atena"],
      energia: 56,
      atributos: { forca: 60, energia_espiritual: 70, velocidade: 78, disciplina: 64 },
      habilidade_inata: { nome: "Sétimo Sentido", descricao: "Ao cair para 20 HP ou menos, ganha +14 de Cosmo e Velocidade." },
      imagem: "images/cards/personagens/seiya.jpg"
    },
    {
      id: "ss_shiryu",
      nome: "Shiryu de Dragão",
      franquia: "SS",
      tags: ["Cavaleiro de Bronze", "Atena"],
      energia: 62,
      atributos: { forca: 68, energia_espiritual: 68, velocidade: 64, disciplina: 72 },
      habilidade_inata: { nome: "Escudo do Dragão", descricao: "Reduz em 3 o dano recebido de ataques físicos." },
      imagem: "images/cards/personagens/shiryu.jpg"
    },
    {
      id: "ss_hyoga",
      nome: "Hyoga de Cisne",
      franquia: "SS",
      tags: ["Cavaleiro de Bronze", "Atena"],
      energia: 58,
      atributos: { forca: 60, energia_espiritual: 72, velocidade: 70, disciplina: 68 },
      habilidade_inata: { nome: "Zero Absoluto", descricao: "Ao atingir um alvo, reduz a Velocidade dele em 4." },
      imagem: "images/cards/personagens/hyoga.jpg"
    },
    {
      id: "ss_shun",
      nome: "Shun de Andrômeda",
      franquia: "SS",
      tags: ["Cavaleiro de Bronze", "Atena"],
      energia: 60,
      atributos: { forca: 56, energia_espiritual: 74, velocidade: 66, disciplina: 74 },
      habilidade_inata: { nome: "Defesa Circular", descricao: "Recupera +3 de Energia quando sofre um ataque." },
      imagem: "images/cards/personagens/shun.jpg"
    },
    {
      id: "ss_ikki",
      nome: "Ikki de Fênix",
      franquia: "SS",
      tags: ["Cavaleiro de Bronze", "Atena"],
      energia: 62,
      atributos: { forca: 68, energia_espiritual: 75, velocidade: 70, disciplina: 66 },
      habilidade_inata: { nome: "Cinzas da Fênix", descricao: "Revive uma vez por batalha com 20 de Energia." },
      imagem: "images/cards/personagens/ikki.jpg"
    },
    {
      id: "ss_saga",
      nome: "Saga de Gêmeos",
      franquia: "SS",
      tags: ["Cavaleiro de Ouro", "Atena"],
      energia: 65,
      atributos: { forca: 68, energia_espiritual: 80, velocidade: 75, disciplina: 70 },
      habilidade_inata: { nome: "Dualidade", descricao: "Ganha +5 de Cosmo e +5 de Disciplina ao entrar em campo." },
      imagem: "images/cards/personagens/saga.jpg"
    },
    {
      id: "ss_shaka",
      nome: "Shaka de Virgem",
      franquia: "SS",
      tags: ["Cavaleiro de Ouro", "Atena"],
      energia: 64,
      atributos: { forca: 60, energia_espiritual: 84, velocidade: 72, disciplina: 80 },
      habilidade_inata: { nome: "Privação dos Sentidos", descricao: "Contra-ataques inimigos causam -3 de dano contra Shaka." },
      imagem: "images/cards/personagens/shaka.jpg"
    },

    // ==================== ONE PIECE ====================
    {
      id: "op_luffy",
      nome: "Monkey D. Luffy",
      franquia: "OP",
      tags: ["Pirata", "Chapéu de Palha", "Akuma no Mi"],
      energia: 62,
      atributos: { forca: 72, energia_espiritual: 70, velocidade: 74, disciplina: 60 },
      habilidade_inata: { nome: "Corpo de Borracha", descricao: "Reduz em 3 o dano recebido de ataques físicos básicos." },
      imagem: "images/cards/personagens/luffy.jpg"
    },
    {
      id: "op_zoro",
      nome: "Roronoa Zoro",
      franquia: "OP",
      tags: ["Pirata", "Chapéu de Palha", "Espadachim"],
      energia: 60,
      atributos: { forca: 76, energia_espiritual: 66, velocidade: 70, disciplina: 72 },
      habilidade_inata: { nome: "Determinação de Aço", descricao: "Ganha +5 de Força quando está com 25 HP ou menos." },
      imagem: "images/cards/personagens/zoro.jpg"
    },
    {
      id: "op_sanji",
      nome: "Vinsmoke Sanji",
      franquia: "OP",
      tags: ["Pirata", "Chapéu de Palha", "Artes Marciais"],
      energia: 58,
      atributos: { forca: 68, energia_espiritual: 64, velocidade: 78, disciplina: 68 },
      habilidade_inata: { nome: "Sky Walk", descricao: "Pode mover-se livremente entre colunas e ganha +4 de Velocidade." },
      imagem: "images/cards/personagens/sanji.jpg"
    },
    {
      id: "op_nami",
      nome: "Nami",
      franquia: "OP",
      tags: ["Pirata", "Chapéu de Palha", "Navegadora"],
      energia: 50,
      atributos: { forca: 48, energia_espiritual: 74, velocidade: 68, disciplina: 78 },
      habilidade_inata: { nome: "Mestre do Clima", descricao: "Ataques à distância causam +3 de dano extra." },
      imagem: "images/cards/personagens/nami.jpg"
    },
    {
      id: "op_law",
      nome: "Trafalgar Law",
      franquia: "OP",
      tags: ["Pirata", "Supernova", "Akuma no Mi"],
      energia: 57,
      atributos: { forca: 62, energia_espiritual: 76, velocidade: 72, disciplina: 80 },
      habilidade_inata: { nome: "Room", descricao: "Pode trocar de posição com qualquer aliado sem gastar o ataque." },
      imagem: "images/cards/personagens/law.jpg"
    },
    {
      id: "op_shanks",
      nome: "Shanks",
      franquia: "OP",
      tags: ["Pirata", "Yonkou", "Espadachim"],
      energia: 64,
      atributos: { forca: 76, energia_espiritual: 82, velocidade: 76, disciplina: 82 },
      habilidade_inata: { nome: "Haki do Rei Supremo", descricao: "Ao entrar em campo, reduz a Disciplina dos inimigos em 5." },
      imagem: "images/cards/personagens/shanks.jpg"
    },
    {
      id: "op_kaido",
      nome: "Kaido",
      franquia: "OP",
      tags: ["Pirata", "Yonkou", "Akuma no Mi"],
      energia: 72,
      atributos: { forca: 84, energia_espiritual: 76, velocidade: 62, disciplina: 64 },
      habilidade_inata: { nome: "Escamas de Dragão", descricao: "Sofre -4 de dano de qualquer ataque enquanto estiver acima de 30 HP." },
      imagem: "images/cards/personagens/kaido.jpg"
    },

    // ==================== NARUTO ====================
    {
      id: "naruto_naruto",
      nome: "Naruto Uzumaki",
      franquia: "NARUTO",
      tags: ["Shinobi", "Konoha", "Jinchuuriki"],
      energia: 64,
      atributos: { forca: 66, energia_espiritual: 78, velocidade: 72, disciplina: 60 },
      habilidade_inata: { nome: "Vontade do Fogo", descricao: "Ao cair para 20 HP ou menos, recupera +8 de Energia e ganha +8 de Chakra." },
      imagem: "images/cards/personagens/naruto.jpg"
    },
    {
      id: "naruto_sasuke",
      nome: "Sasuke Uchiha",
      franquia: "NARUTO",
      tags: ["Shinobi", "Uchiha", "Sharingan"],
      energia: 58,
      atributos: { forca: 64, energia_espiritual: 76, velocidade: 78, disciplina: 72 },
      habilidade_inata: { nome: "Sharingan", descricao: "Reduz em 3 o dano recebido de contra-ataques inimigos." },
      imagem: "images/cards/personagens/sasuke.jpg"
    },
    {
      id: "naruto_sakura",
      nome: "Sakura Haruno",
      franquia: "NARUTO",
      tags: ["Shinobi", "Konoha", "Ninja Médica"],
      energia: 60,
      atributos: { forca: 74, energia_espiritual: 66, velocidade: 64, disciplina: 76 },
      habilidade_inata: { nome: "Ninjutsu Médico", descricao: "No início do seu turno, recupera +4 de Energia." },
      imagem: "images/cards/personagens/sakura.jpg"
    },
    {
      id: "naruto_kakashi",
      nome: "Kakashi Hatake",
      franquia: "NARUTO",
      tags: ["Shinobi", "Konoha", "Jounin"],
      energia: 57,
      atributos: { forca: 64, energia_espiritual: 72, velocidade: 74, disciplina: 82 },
      habilidade_inata: { nome: "Ninja Copiador", descricao: "O primeiro ataque especial usado na partida causa +5 de dano extra." },
      imagem: "images/cards/personagens/kakashi.jpg"
    },
    {
      id: "naruto_gaara",
      nome: "Gaara",
      franquia: "NARUTO",
      tags: ["Shinobi", "Sunagakure", "Kazekage"],
      energia: 64,
      atributos: { forca: 58, energia_espiritual: 78, velocidade: 60, disciplina: 74 },
      habilidade_inata: { nome: "Defesa Absoluta", descricao: "Reduz em 3 o dano recebido de ataques físicos." },
      imagem: "images/cards/personagens/gaara.jpg"
    },
    {
      id: "naruto_itachi",
      nome: "Itachi Uchiha",
      franquia: "NARUTO",
      tags: ["Shinobi", "Akatsuki", "Uchiha"],
      energia: 56,
      atributos: { forca: 60, energia_espiritual: 80, velocidade: 76, disciplina: 84 },
      habilidade_inata: { nome: "Genjutsu Ocular", descricao: "Ao atingir um alvo, reduz a Disciplina dele em 4." },
      imagem: "images/cards/personagens/itachi.jpg"
    },
    {
      id: "naruto_pain",
      nome: "Pain (Nagato)",
      franquia: "NARUTO",
      tags: ["Shinobi", "Akatsuki", "Rinnegan"],
      energia: 66,
      atributos: { forca: 68, energia_espiritual: 84, velocidade: 68, disciplina: 78 },
      habilidade_inata: { nome: "Seis Caminhos", descricao: "Ignora 3 pontos de redução de dano do oponente." },
      imagem: "images/cards/personagens/pain.jpg"
    },

    // ==================== SAMURAI X ====================
    {
      id: "sx_kenshin",
      nome: "Kenshin Himura",
      franquia: "SX",
      tags: ["Samurai", "Hiten Mitsurugi", "Andarilho"],
      energia: 58,
      atributos: { forca: 66, energia_espiritual: 68, velocidade: 84, disciplina: 78 },
      habilidade_inata: { nome: "Vontade de Proteger", descricao: "Ao cair para 20 HP ou menos, ganha +12 de Velocidade e Disciplina." },
      imagem: "images/cards/personagens/kenshin.jpg"
    },
    {
      id: "sx_sanosuke",
      nome: "Sanosuke Sagara",
      franquia: "SX",
      tags: ["Lutador", "Zanza", "Aliado"],
      energia: 68,
      atributos: { forca: 78, energia_espiritual: 60, velocidade: 64, disciplina: 62 },
      habilidade_inata: { nome: "Resistência Inabalável", descricao: "Reduz em 3 o dano recebido de ataques corpo a corpo." },
      imagem: "images/cards/personagens/sanosuke.jpg"
    },
    {
      id: "sx_saito",
      nome: "Hajime Saito",
      franquia: "SX",
      tags: ["Samurai", "Shinsengumi", "Espadachim"],
      energia: 60,
      atributos: { forca: 72, energia_espiritual: 68, velocidade: 76, disciplina: 80 },
      habilidade_inata: { nome: "Aku Soku Zan", descricao: "O primeiro ataque da partida causa +5 de dano extra." },
      imagem: "images/cards/personagens/saito.jpg"
    },
    {
      id: "sx_aoshi",
      nome: "Aoshi Shinomori",
      franquia: "SX",
      tags: ["Shinobi", "Oniwabanshu", "Kodachi"],
      energia: 58,
      atributos: { forca: 66, energia_espiritual: 66, velocidade: 82, disciplina: 78 },
      habilidade_inata: { nome: "Estilo Kodachi", descricao: "Reduz em 3 o dano recebido de contra-ataques inimigos." },
      imagem: "images/cards/personagens/shinomori.jpg"
    },
    {
      id: "sx_shishio",
      nome: "Makoto Shishio",
      franquia: "SX",
      tags: ["Samurai", "Juppongatana", "Vilão"],
      energia: 64,
      atributos: { forca: 78, energia_espiritual: 76, velocidade: 72, disciplina: 74 },
      habilidade_inata: { nome: "Chamas da Ambição", descricao: "Ataques corpo a corpo causam +4 de dano extra." },
      imagem: "images/cards/personagens/shishio.jpg"
    },
    {
      id: "sx_soujiro",
      nome: "Soujiro Seta",
      franquia: "SX",
      tags: ["Samurai", "Juppongatana", "Espadachim"],
      energia: 55,
      atributos: { forca: 64, energia_espiritual: 66, velocidade: 88, disciplina: 72 },
      habilidade_inata: { nome: "Sem Emoções", descricao: "Imune a reduções de Disciplina ou Velocidade." },
      imagem: "images/cards/personagens/soujiro.jpg"
    },
    {
      id: "sx_hiko",
      nome: "Seijuro Hiko",
      franquia: "SX",
      tags: ["Samurai", "Hiten Mitsurugi", "Mestre"],
      energia: 66,
      atributos: { forca: 82, energia_espiritual: 76, velocidade: 82, disciplina: 84 },
      habilidade_inata: { nome: "Mestre Supremo", descricao: "Ganha +4 em todos os atributos quando entra em campo." },
      imagem: "images/cards/personagens/hiko.jpg"
    }
  ],

  cartas_deck: [
    // ==================== DBZ ====================
    { id: "atk_dbz_goku_01", personagem_id: "dbz_goku", nome: "Kamehameha", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 16, bonus: { atributo: "energia_espiritual", minimo: 72, dano_extra: 12 }, descricao: "Distância: 16 de dano (+12 se Ki >= 72).", imagem: "images/cards/skills/atk_dbz_01.jpg" },
    { id: "atk_dbz_goku_02", personagem_id: "dbz_goku", nome: "Genki Dama", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 20, bonus: { atributo: "disciplina", minimo: 62, dano_extra: 12 }, status: { tipo: "atordoado", duracao_turnos: 1, condicao: { atributo: "disciplina", operador: "maior_que_alvo" }, efeito: "Se a Disciplina de Goku for maior que a do alvo, ele perde a ação no próximo turno." }, descricao: "Distância: 20 de dano (+12 se Disc >= 62). Status: Atordoado por 1 turno se Disc > alvo.", imagem: "images/cards/skills/atk_dbz_02.jpg" },
    { id: "hab_dbz_goku_01", personagem_id: "dbz_goku", nome: "Super Saiyajin", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 15, energia_espiritual: 15, velocidade: 12, disciplina: 6 }, descricao: "Transformação: Força/Ki +15, Vel +12, Disc +6.", imagem: "images/cards/skills/hab_dbz_01.jpg" },
    { id: "hab_dbz_goku_02", personagem_id: "dbz_goku", nome: "Teletransporte", franquia: "DBZ", tipo: "habilidade", subtipo: "tatica", efeito: { acao: "mover_livre_e_buff", atributo: "velocidade", valor: 10, duracao_turnos: 1 }, descricao: "Habilidade Tática: Move Goku para qualquer casa vazia sem gastar ação e concede +10 de Vel por 1 turno.", imagem: "images/cards/skills/hab_dbz_02.jpg" },
    { id: "item_dbz_goku_01", personagem_id: "dbz_goku", nome: "Bastão Mágico", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "Equipável: +15 de Força.", imagem: "images/cards/Itens/Item_dbz_01.jpg" },
    { id: "item_dbz_goku_02", personagem_id: "dbz_goku", nome: "Semente dos Deuses", franquia: "DBZ", tipo: "item", efeito: { acao: "curar_total" }, descricao: "Uso único: Restaura toda a Energia.", imagem: "images/cards/Itens/Item_dbz_02.jpg" },
    { id: "item_dbz_goku_03", personagem_id: "dbz_goku", nome: "Nuvem Voadora", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 15 }, descricao: "Equipável: +15 de Velocidade.", imagem: "images/cards/Itens/Item_dbz_03.jpg" },

    { id: "atk_dbz_vegeta_01", personagem_id: "dbz_vegeta", nome: "Final Flash", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 18, bonus: { atributo: "forca", minimo: 68, dano_extra: 11 }, status: { tipo: "quebra_defesa", duracao_turnos: 2, efeito: "Alvo sofre +3 de dano extra por ataque recebido por 2 turnos." }, descricao: "Distância: 18 de dano (+11 se Força >= 68). Status: Quebra de Defesa por 2 turnos.", imagem: "images/cards/skills/atk_dbz_03.jpg" },
    { id: "atk_dbz_vegeta_02", personagem_id: "dbz_vegeta", nome: "Galick Ho", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 15, bonus: { atributo: "energia_espiritual", minimo: 74, dano_extra: 10 }, descricao: "Distância: 15 de dano (+10 se Ki >= 74).", imagem: "images/cards/skills/atk_dbz_04.jpg" },
    { id: "hab_dbz_vegeta_01", personagem_id: "dbz_vegeta", nome: "Super Vegeta", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 18, energia_espiritual: 15, velocidade: 8, disciplina: 6 }, descricao: "Transformação: Força +18, Ki +15, Vel +8, Disc +6.", imagem: "images/cards/skills/hab_dbz_03.jpg" },
    { id: "hab_dbz_vegeta_02", personagem_id: "dbz_vegeta", nome: "Majin Vegeta", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 22, energia_espiritual: 18, velocidade: 12, disciplina: 0 }, descricao: "Transformação: Força +22, Ki +18, Vel +12.", imagem: "images/cards/skills/hab_dbz_04.jpg" },
    { id: "item_dbz_vegeta_01", personagem_id: "dbz_vegeta", nome: "Rastreador (Scouter)", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 15 }, descricao: "Equipável: +15 de Disciplina.", imagem: "images/cards/Itens/Item_dbz_04.jpg" },
    { id: "item_dbz_vegeta_02", personagem_id: "dbz_vegeta", nome: "Armadura Saiyajin", franquia: "DBZ", tipo: "item", efeito: { acao: "curar_valor", valor: 20 }, descricao: "Restaura +20 de Energia.", imagem: "images/cards/Itens/Item_dbz_05.jpg" },

    { id: "atk_dbz_gohan_01", personagem_id: "dbz_gohan", nome: "Masenko", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 15, bonus: { atributo: "velocidade", minimo: 64, dano_extra: 10 }, status: { tipo: "cegueira", duracao_turnos: 1, efeito: "Clarão reduz em -6 a Velocidade e Disciplina do alvo por 1 turno." }, descricao: "Distância: 15 de dano (+10 se Vel >= 64). Status: Cegueira (-6 Vel/Disc por 1 turno).", imagem: "images/cards/skills/atk_dbz_05.jpg" },
    { id: "atk_dbz_gohan_02", personagem_id: "dbz_gohan", nome: "Kamehameha Pai e Filho", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 21, bonus: { atributo: "energia_espiritual", minimo: 72, dano_extra: 12 }, descricao: "Distância: 21 de dano (+12 se Ki >= 72).", imagem: "images/cards/skills/atk_dbz_06.jpg" },
    { id: "hab_dbz_gohan_01", personagem_id: "dbz_gohan", nome: "Super Saiyajin 2", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 18, energia_espiritual: 20, velocidade: 15, disciplina: 10 }, descricao: "Transformação: Ki +20, Força +18, Vel +15, Disc +10.", imagem: "images/cards/skills/hab_dbz_05.jpg" },
    { id: "hab_dbz_gohan_02", personagem_id: "dbz_gohan", nome: "Forma Mística", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 16, energia_espiritual: 18, velocidade: 14, disciplina: 18 }, descricao: "Transformação: Ki/Disc +18, Força +16, Vel +14.", imagem: "images/cards/skills/hab_dbz_06.jpg" },
    { id: "item_dbz_gohan_01", personagem_id: "dbz_gohan", nome: "Espada Z", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 16 }, descricao: "Equipável: +16 de Força.", imagem: "images/cards/Itens/Item_dbz_06.jpg" },
    { id: "item_dbz_gohan_02", personagem_id: "dbz_gohan", nome: "Óculos do Grande Saiyaman", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 12 }, descricao: "Equipável: +12 de Disciplina.", imagem: "images/cards/Itens/Item_dbz_07.jpg" },

    { id: "atk_dbz_piccolo_01", personagem_id: "dbz_piccolo", nome: "Makankosappo", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 19, bonus: { atributo: "disciplina", minimo: 70, dano_extra: 12 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "Ignora reduções de dano e escudos do alvo neste ataque." }, descricao: "Distância: 19 de dano (+12 se Disc >= 70). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_dbz_07.jpg" },
    { id: "atk_dbz_piccolo_02", personagem_id: "dbz_piccolo", nome: "Granada do Inferno", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 16, bonus: { atributo: "energia_espiritual", minimo: 68, dano_extra: 10 }, status: { tipo: "aprisionamento", duracao_turnos: 1, efeito: "O alvo não pode se mover no próximo turno." }, descricao: "Distância: 16 de dano (+10 se Ki >= 68). Status: Aprisionamento por 1 turno.", imagem: "images/cards/skills/atk_dbz_08.jpg" },
    { id: "hab_dbz_piccolo_01", personagem_id: "dbz_piccolo", nome: "Fusão com Kami-Sama", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 12, energia_espiritual: 16, velocidade: 12, disciplina: 18 }, descricao: "Transformação: Disc +18, Ki +16, Força/Vel +12.", imagem: "images/cards/skills/hab_dbz_07.jpg" },
    { id: "item_dbz_piccolo_01", personagem_id: "dbz_piccolo", nome: "Capa Pesada", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 14 }, descricao: "Ao remover: +14 de Velocidade.", imagem: "images/cards/Itens/Item_dbz_08.jpg" },
    { id: "item_dbz_piccolo_02", personagem_id: "dbz_piccolo", nome: "Água Sagrada", franquia: "DBZ", tipo: "item", efeito: { acao: "curar_valor", valor: 25 }, descricao: "Uso único: Restaura +25 de Energia.", imagem: "images/cards/Itens/Item_dbz_09.jpg" },

    { id: "atk_dbz_trunks_01", personagem_id: "dbz_trunks", nome: "Burning Attack", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 16, bonus: { atributo: "velocidade", minimo: 68, dano_extra: 11 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Causa 4 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Distância: 16 de dano (+11 se Vel >= 68). Status: Queimadura (4 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_dbz_09.jpg" },
    { id: "atk_dbz_trunks_02", personagem_id: "dbz_trunks", nome: "Corte da Espada", franquia: "DBZ", tipo: "ataque", alcance: "corpo", dano_base: 18, bonus: { atributo: "forca", minimo: 66, dano_extra: 10 }, descricao: "Corpo a corpo: 18 de dano (+10 se Força >= 66).", imagem: "images/cards/skills/atk_dbz_10.jpg" },
    { id: "hab_dbz_trunks_01", personagem_id: "dbz_trunks", nome: "Super Saiyajin Rage", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 18, energia_espiritual: 15, velocidade: 15, disciplina: 8 }, descricao: "Transformação: Força +18, Ki/Vel +15, Disc +8.", imagem: "images/cards/skills/hab_dbz_08.jpg" },
    { id: "item_dbz_trunks_01", personagem_id: "dbz_trunks", nome: "Espada do Futuro", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "Equipável: +15 de Força.", imagem: "images/cards/Itens/Item_dbz_10.jpg" },
    { id: "item_dbz_trunks_02", personagem_id: "dbz_trunks", nome: "Máquina do Tempo", franquia: "DBZ", tipo: "item", efeito: { acao: "curar_valor", valor: 22 }, descricao: "Restaura +22 de Energia.", imagem: "images/cards/Itens/Item_dbz_11.jpg" },

    { id: "atk_dbz_freeza_01", personagem_id: "dbz_freeza", nome: "Raio da Morte", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 16, bonus: { atributo: "velocidade", minimo: 68, dano_extra: 11 }, status: { tipo: "sangramento", duracao_turnos: 2, efeito: "Causa 3 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Distância: 16 de dano (+11 se Vel >= 68). Status: Sangramento (3 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_dbz_11.jpg" },
    { id: "atk_dbz_freeza_02", personagem_id: "dbz_freeza", nome: "Supernova", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 21, bonus: { atributo: "energia_espiritual", minimo: 75, dano_extra: 12 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Causa 5 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Distância: 21 de dano (+12 se Ki >= 75). Status: Queimadura (5 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_dbz_12.jpg" },
    { id: "hab_dbz_freeza_01", personagem_id: "dbz_freeza", nome: "Forma Dourada", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 18, energia_espiritual: 20, velocidade: 15, disciplina: 10 }, descricao: "Transformação: Ki +20, Força +18, Vel +15, Disc +10.", imagem: "images/cards/skills/hab_dbz_09.jpg" },
    { id: "item_dbz_freeza_01", personagem_id: "dbz_freeza", nome: "Cadeira Flutuante", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 12 }, descricao: "Equipável: +12 de Disciplina.", imagem: "images/cards/Itens/Item_dbz_12.jpg" },
    { id: "item_dbz_freeza_02", personagem_id: "dbz_freeza", nome: "Cápsula de Regeneração", franquia: "DBZ", tipo: "item", efeito: { acao: "curar_valor", valor: 28 }, descricao: "Uso único: Restaura +28 de Energia.", imagem: "images/cards/Itens/Item_dbz_13.jpg" },

    { id: "atk_dbz_cell_01", personagem_id: "dbz_cell", nome: "Kamehameha Solar", franquia: "DBZ", tipo: "ataque", alcance: "distancia", dano_base: 18, bonus: { atributo: "disciplina", minimo: 64, dano_extra: 12 }, descricao: "Distância: 18 de dano (+12 se Disc >= 64).", imagem: "images/cards/skills/atk_dbz_13.jpg" },
    { id: "atk_dbz_cell_02", personagem_id: "dbz_cell", nome: "Absorção de Energia", franquia: "DBZ", tipo: "ataque", alcance: "corpo", dano_base: 15, bonus: { atributo: "forca", minimo: 66, dano_extra: 9 }, status: { tipo: "dreno_energia", duracao_turnos: 1, efeito: "Cura Cell em 50% do dano causado neste ataque." }, descricao: "Corpo a corpo: 15 de dano (+9 se Força >= 66). Status: Dreno (cura 50% do dano).", imagem: "images/cards/skills/atk_dbz_14.jpg" },
    { id: "hab_dbz_cell_01", personagem_id: "dbz_cell", nome: "Super Perfeito", franquia: "DBZ", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 18, energia_espiritual: 18, velocidade: 14, disciplina: 12 }, descricao: "Transformação: Força/Ki +18, Vel +14, Disc +12.", imagem: "images/cards/skills/hab_dbz_10.jpg" },
    { id: "item_dbz_cell_01", personagem_id: "dbz_cell", nome: "Células de Saiyajin", franquia: "DBZ", tipo: "item", efeito: { acao: "buff_atributo", atributo: "energia_espiritual", valor: 15 }, descricao: "Equipável: +15 de Ki.", imagem: "images/cards/Itens/Item_dbz_14.jpg" },
    { id: "item_dbz_cell_02", personagem_id: "dbz_cell", nome: "Arena dos Jogos de Cell", franquia: "DBZ", tipo: "item", efeito: { acao: "curar_valor", valor: 20 }, descricao: "Restaura +20 de Energia.", imagem: "images/cards/Itens/Item_dbz_15.jpg" },

    // ==================== SAINT SEIYA ====================
    { id: "atk_ss_seiya_01", personagem_id: "ss_seiya", nome: "Meteoro de Pégaso", franquia: "SS", tipo: "ataque", alcance: "corpo", dano_base: 15, bonus: { atributo: "velocidade", minimo: 74, dano_extra: 12 }, descricao: "Corpo a corpo: 15 de dano (+12 se Vel >= 74).", imagem: "images/cards/skills/atk_ss_01.jpg" },
    { id: "atk_ss_seiya_02", personagem_id: "ss_seiya", nome: "Cometa de Pégaso", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 19, bonus: { atributo: "energia_espiritual", minimo: 68, dano_extra: 11 }, status: { tipo: "atordoado", duracao_turnos: 1, efeito: "Impacto cósmico que pode impedir a ação do alvo por 1 turno." }, descricao: "Distância: 19 de dano (+11 se Cosmo >= 68). Status: Atordoado por 1 turno.", imagem: "images/cards/skills/atk_ss_02.jpg" },
    { id: "hab_ss_seiya_01", personagem_id: "ss_seiya", nome: "Despertar do Cosmo", franquia: "SS", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 10, energia_espiritual: 20, velocidade: 15, disciplina: 10 }, descricao: "Habilidade (Técnica): Cosmo +20, Vel +15, Força/Disc +10.", imagem: "images/cards/skills/hab_ss_01.jpg" },
    { id: "hab_ss_seiya_02", personagem_id: "ss_seiya", nome: "Armadura Divina de Pégaso", franquia: "SS", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 16, energia_espiritual: 20, velocidade: 18, disciplina: 14 }, descricao: "Transformação: Cosmo +20, Vel +18, Força +16, Disc +14.", imagem: "images/cards/skills/hab_ss_02.jpg" },
    { id: "item_ss_seiya_01", personagem_id: "ss_seiya", nome: "Armadura de Ouro de Sagitário", franquia: "SS", tipo: "item", efeito: { acao: "curar_valor", valor: 25 }, descricao: "Equipável: Restaura +25 de Energia.", imagem: "images/cards/Itens/Item_ss_01.jpg" },
    { id: "item_ss_seiya_02", personagem_id: "ss_seiya", nome: "Báculo de Atena (Nike)", franquia: "SS", tipo: "item", efeito: { acao: "curar_total" }, descricao: "Uso único: Restaura toda a Energia.", imagem: "images/cards/Itens/Item_ss_02.jpg" },
    { id: "item_ss_seiya_03", personagem_id: "ss_seiya", nome: "Flecha de Sagitário", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "energia_espiritual", valor: 16 }, descricao: "Equipável: +16 de Cosmo.", imagem: "images/cards/Itens/Item_ss_03.jpg" },

    { id: "atk_ss_shiryu_01", personagem_id: "ss_shiryu", nome: "Cólera do Dragão", franquia: "SS", tipo: "ataque", alcance: "corpo", dano_base: 17, bonus: { atributo: "forca", minimo: 66, dano_extra: 11 }, descricao: "Corpo a corpo: 17 de dano (+11 se Força >= 66).", imagem: "images/cards/skills/atk_ss_03.jpg" },
    { id: "atk_ss_shiryu_02", personagem_id: "ss_shiryu", nome: "Excalibur", franquia: "SS", tipo: "ataque", alcance: "corpo", dano_base: 20, bonus: { atributo: "disciplina", minimo: 70, dano_extra: 12 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "Lâmina sagrada ignora reduções de dano e escudos do alvo neste ataque." }, descricao: "Corpo a corpo: 20 de dano (+12 se Disc >= 70). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_ss_4.jpg" },
    { id: "hab_ss_shiryu_01", personagem_id: "ss_shiryu", nome: "Tatuagem do Dragão Nascente", franquia: "SS", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 18, energia_espiritual: 15, velocidade: 12, disciplina: 14 }, descricao: "Habilidade (Técnica): Força +18, Cosmo +15, Disc +14, Vel +12.", imagem: "images/cards/skills/hab_ss_03.jpg" },
    { id: "item_ss_shiryu_01", personagem_id: "ss_shiryu", nome: "Escudo do Dragão", franquia: "SS", tipo: "item", efeito: { acao: "curar_valor", valor: 24 }, descricao: "Equipável: Restaura +24 de Energia.", imagem: "images/cards/Itens/Item_ss_04.jpg" },
    { id: "item_ss_shiryu_02", personagem_id: "ss_shiryu", nome: "Espada de Libra", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "Equipável: +15 de Força.", imagem: "images/cards/Itens/Item_ss_05.jpg" },

    { id: "atk_ss_hyoga_01", personagem_id: "ss_hyoga", nome: "Pó de Diamante", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 15, bonus: { atributo: "energia_espiritual", minimo: 70, dano_extra: 10 }, status: { tipo: "lentidao", duracao_turnos: 2, efeito: "Cristais de gelo reduzem em -6 a Velocidade do alvo por 2 turnos." }, descricao: "Distância: 15 de dano (+10 se Cosmo >= 70). Status: Lentidão (-6 Vel por 2 turnos).", imagem: "images/cards/skills/atk_ss_05.jpg" },
    { id: "atk_ss_hyoga_02", personagem_id: "ss_hyoga", nome: "Execução Aurora", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 20, bonus: { atributo: "disciplina", minimo: 68, dano_extra: 12 }, status: { tipo: "congelado", duracao_turnos: 1, efeito: "Alvo fica congelado e perde a ação no próximo turno." }, descricao: "Distância: 20 de dano (+12 se Disc >= 68). Status: Congelado por 1 turno.", imagem: "images/cards/skills/atk_ss_06.jpg" },
    { id: "hab_ss_hyoga_01", personagem_id: "ss_hyoga", nome: "Armadura de Ouro de Aquário", franquia: "SS", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 12, energia_espiritual: 20, velocidade: 15, disciplina: 16 }, descricao: "Transformação: Cosmo +20, Disc +16, Vel +15, Força +12.", imagem: "images/cards/skills/hab_ss_04.jpg" },
    { id: "item_ss_hyoga_01", personagem_id: "ss_hyoga", nome: "Cruzeiro do Norte", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 15 }, descricao: "Equipável: +15 de Disciplina.", imagem: "images/cards/Itens/Item_ss_06.jpg" },
    { id: "item_ss_hyoga_02", personagem_id: "ss_hyoga", nome: "Esquife de Gelo", franquia: "SS", tipo: "item", efeito: { acao: "curar_valor", valor: 22 }, descricao: "Restaura +22 de Energia.", imagem: "images/cards/Itens/Item_ss_07.jpg" },

    { id: "atk_ss_shun_01", personagem_id: "ss_shun", nome: "Corrente Nebulosa", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 15, bonus: { atributo: "disciplina", minimo: 70, dano_extra: 11 }, status: { tipo: "aprisionamento", duracao_turnos: 1, efeito: "As correntes imobilizam o alvo, impedindo movimento no próximo turno." }, descricao: "Distância: 15 de dano (+11 se Disc >= 70). Status: Aprisionamento por 1 turno.", imagem: "images/cards/skills/atk_ss_07.jpg" },
    { id: "atk_ss_shun_02", personagem_id: "ss_shun", nome: "Tempestade Nebulosa", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 21, bonus: { atributo: "energia_espiritual", minimo: 74, dano_extra: 12 }, status: { tipo: "quebra_defesa", duracao_turnos: 2, efeito: "Alvo sofre +3 de dano extra por ataque recebido por 2 turnos." }, descricao: "Distância: 21 de dano (+12 se Cosmo >= 74). Status: Quebra de Defesa por 2 turnos.", imagem: "images/cards/skills/atk_ss_08.jpg" },
    { id: "hab_ss_shun_01", personagem_id: "ss_shun", nome: "Armadura de Ouro de Virgem", franquia: "SS", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 10, energia_espiritual: 22, velocidade: 14, disciplina: 18 }, descricao: "Transformação: Cosmo +22, Disc +18, Vel +14, Força +10.", imagem: "images/cards/skills/hab_ss_05.jpg" },
    { id: "item_ss_shun_01", personagem_id: "ss_shun", nome: "Corrente de Andrômeda", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 16 }, descricao: "Equipável: +16 de Disciplina.", imagem: "images/cards/Itens/Item_ss_08.jpg" },
    { id: "item_ss_shun_02", personagem_id: "ss_shun", nome: "Pingente Yours Ever", franquia: "SS", tipo: "item", efeito: { acao: "curar_valor", valor: 25 }, descricao: "Restaura +25 de Energia.", imagem: "images/cards/Itens/Item_ss_09.jpg" },

    { id: "atk_ss_ikki_01", personagem_id: "ss_ikki", nome: "Ave Fênix", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 18, bonus: { atributo: "energia_espiritual", minimo: 72, dano_extra: 11 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Causa 4 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Distância: 18 de dano (+11 se Cosmo >= 72). Status: Queimadura (4 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_ss_09.jpg" },
    { id: "atk_ss_ikki_02", personagem_id: "ss_ikki", nome: "Golpe Fantasma de Fênix", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 16, bonus: { atributo: "disciplina", minimo: 65, dano_extra: 12 }, status: { tipo: "confusao", duracao_turnos: 1, condicao: { atributo: "disciplina", operador: "maior_que_alvo" }, efeito: "Se a Disciplina de Ikki for maior que a do alvo, reduz em -8 a Disciplina e impede contra-ataque." }, descricao: "Distância: 16 de dano (+12 se Disc >= 65). Status: Confusão (Ilusão) por 1 turno se Disc > alvo.", imagem: "images/cards/skills/atk_ss_10.jpg" },
    { id: "hab_ss_ikki_01", personagem_id: "ss_ikki", nome: "Renascimento Imortal", franquia: "SS", tipo: "habilidade", subtipo: "tecnica", efeito: { acao: "curar_e_buff", valor_cura: 15, atributo: "energia_espiritual", valor_buff: 12 }, descricao: "Habilidade (Técnica): Restaura +15 de Energia e concede +12 de Cosmo.", imagem: "images/cards/skills/hab_ss_06.jpg" },
    { id: "item_ss_ikki_01", personagem_id: "ss_ikki", nome: "Armadura de Ouro de Leão", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 16 }, descricao: "Equipável: +16 de Força.", imagem: "images/cards/Itens/Item_ss_10.jpg" },
    { id: "item_ss_ikki_02", personagem_id: "ss_ikki", nome: "Pena da Fênix", franquia: "SS", tipo: "item", efeito: { acao: "curar_valor", valor: 26 }, descricao: "Restaura +26 de Energia.", imagem: "images/cards/Itens/Item_ss_11.jpg" },

    { id: "atk_ss_saga_01", personagem_id: "ss_saga", nome: "Explosão Galáctica", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 20, bonus: { atributo: "energia_espiritual", minimo: 76, dano_extra: 12 }, descricao: "Distância: 20 de dano (+12 se Cosmo >= 76).", imagem: "images/cards/skills/atk_ss_11.jpg" },
    { id: "atk_ss_saga_02", personagem_id: "ss_saga", nome: "Satã Imperial", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 16, bonus: { atributo: "disciplina", minimo: 68, dano_extra: 11 }, status: { tipo: "controle_mental", duracao_turnos: 1, condicao: { atributo: "disciplina", operador: "maior_que_alvo" }, efeito: "No próximo turno, o alvo ataca um aliado aleatório (ou causa dano em si mesmo)." }, descricao: "Distância: 16 de dano (+11 se Disc >= 68). Status: Controle Mental por 1 turno se Disc > alvo.", imagem: "images/cards/skills/atk_ss_12.jpg" },
    { id: "hab_ss_saga_01", personagem_id: "ss_saga", nome: "Outra Dimensão", franquia: "SS", tipo: "habilidade", subtipo: "tatica", efeito: { acao: "banir_temporario", duracao_turnos: 1 }, descricao: "Habilidade Tática: Remove o alvo do tabuleiro por 1 turno (não pode atacar nem ser atacado).", imagem: "images/cards/skills/hab_ss_07.jpg" },
    { id: "item_ss_saga_01", personagem_id: "ss_saga", nome: "Elmo do Grande Mestre", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 16 }, descricao: "Equipável: +16 de Disciplina.", imagem: "images/cards/Itens/Item_ss_12.jpg" },
    { id: "item_ss_saga_02", personagem_id: "ss_saga", nome: "Adaga Dourada", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "Equipável: +15 de Força.", imagem: "images/cards/Itens/Item_ss_13.jpg" },

    { id: "atk_ss_shaka_01", personagem_id: "ss_shaka", nome: "Tesouro do Céu", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 20, bonus: { atributo: "disciplina", minimo: 76, dano_extra: 12 }, status: { tipo: "privacao_sentidos", duracao_turnos: 2, efeito: "Reduz em -6 todos os atributos do alvo e impede o uso de habilidades por 2 turnos." }, descricao: "Distância: 20 de dano (+12 se Disc >= 76). Status: Privação dos Sentidos por 2 turnos.", imagem: "images/cards/skills/atk_ss_13.jpg" },
    { id: "atk_ss_shaka_02", personagem_id: "ss_shaka", nome: "Rendição Divina", franquia: "SS", tipo: "ataque", alcance: "distancia", dano_base: 18, bonus: { atributo: "energia_espiritual", minimo: 80, dano_extra: 11 }, descricao: "Distância: 18 de dano (+11 se Cosmo >= 80).", imagem: "images/cards/skills/atk_ss_14.jpg" },
    { id: "hab_ss_shaka_01", personagem_id: "ss_shaka", nome: "Abrir os Olhos (Oitavo Sentido)", franquia: "SS", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 10, energia_espiritual: 24, velocidade: 16, disciplina: 20 }, descricao: "Transformação: Cosmo +24, Disc +20, Vel +16, Força +10.", imagem: "images/cards/skills/hab_ss_08.jpg" },
    { id: "item_ss_shaka_01", personagem_id: "ss_shaka", nome: "Rosário das 108 Contas", franquia: "SS", tipo: "item", efeito: { acao: "buff_atributo", atributo: "energia_espiritual", valor: 16 }, descricao: "Equipável: +16 de Cosmo.", imagem: "images/cards/Itens/Item_ss_14.jpg" },
    { id: "item_ss_shaka_02", personagem_id: "ss_shaka", nome: "Flor de Lótus Sagrada", franquia: "SS", tipo: "item", efeito: { acao: "curar_valor", valor: 25 }, descricao: "Restaura +25 de Energia.", imagem: "images/cards/Itens/Item_ss_15.jpg" },

    // ==================== ONE PIECE ====================
    { id: "atk_op_luffy_01", personagem_id: "op_luffy", nome: "Gomu Gomu no Red Hawk", franquia: "OP", tipo: "ataque", alcance: "corpo", dano_base: 18, bonus: { atributo: "velocidade", minimo: 70, dano_extra: 11 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Causa 4 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Corpo a corpo: 18 de dano (+11 se Vel >= 70). Status: Queimadura (4 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_op_01.jpg" },
    { id: "atk_op_luffy_02", personagem_id: "op_luffy", nome: "Bajrang Gun", franquia: "OP", tipo: "ataque", alcance: "distancia", dano_base: 22, bonus: { atributo: "forca", minimo: 72, dano_extra: 12 }, status: { tipo: "atordoado", duracao_turnos: 1, condicao: { atributo: "forca", operador: "maior_que_alvo" }, efeito: "Se a Força de Luffy for maior que a do alvo, ele perde a ação no próximo turno." }, descricao: "Distância: 22 de dano (+12 se Força >= 72). Status: Atordoado por 1 turno se Força > alvo.", imagem: "images/cards/skills/atk_op_01.jpg" },
    { id: "hab_op_luffy_01", personagem_id: "op_luffy", nome: "Gear 4: Snakeman", franquia: "OP", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 14, energia_espiritual: 10, velocidade: 22, disciplina: 8 }, descricao: "Transformação: Vel +22, Força +14, Haki +10, Disc +8.", imagem: "images/cards/skills/hab_op_01.jpg" },
    { id: "hab_op_luffy_02", personagem_id: "op_luffy", nome: "Gear 5 (Nika)", franquia: "OP", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 20, energia_espiritual: 20, velocidade: 20, disciplina: 15 }, descricao: "Transformação: Força/Haki/Vel +20, Disc +15.", imagem: "images/cards/skills/hab_op_02.jpg" },
    { id: "item_op_luffy_01", personagem_id: "op_luffy", nome: "Chapéu de Palha", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 15 }, descricao: "Equipável: +15 de Disciplina.", imagem: "images/cards/Itens/Item_op_01.jpg" },
    { id: "item_op_luffy_02", personagem_id: "op_luffy", nome: "Carne no Osso", franquia: "OP", tipo: "item", efeito: { acao: "curar_total" }, descricao: "Uso único: Restaura toda a Energia.", imagem: "images/cards/Itens/Item_op_02.jpg" },
    { id: "item_op_luffy_03", personagem_id: "op_luffy", nome: "Thousand Sunny", franquia: "OP", tipo: "item", efeito: { acao: "curar_valor", valor: 20 }, descricao: "Restaura +20 de Energia.", imagem: "images/cards/Itens/Item_op_03.jpg" },

    { id: "atk_op_zoro_01", personagem_id: "op_zoro", nome: "Oni Giri", franquia: "OP", tipo: "ataque", alcance: "corpo", dano_base: 18, bonus: { atributo: "forca", minimo: 72, dano_extra: 11 }, status: { tipo: "sangramento", duracao_turnos: 2, efeito: "Causa 3 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Corpo a corpo: 18 de dano (+11 se Força >= 72). Status: Sangramento (3 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_op_03.jpg" },
    { id: "atk_op_zoro_02", personagem_id: "op_zoro", nome: "Santoryu: Asura", franquia: "OP", tipo: "ataque", alcance: "corpo", dano_base: 21, bonus: { atributo: "disciplina", minimo: 70, dano_extra: 12 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "Ignora reduções de dano e escudos do alvo neste ataque." }, descricao: "Corpo a corpo: 21 de dano (+12 se Disc >= 70). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_op_04.jpg" },
    { id: "hab_op_zoro_01", personagem_id: "op_zoro", nome: "Rei do Inferno (Haki Avançado)", franquia: "OP", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 20, energia_espiritual: 18, velocidade: 12, disciplina: 14 }, descricao: "Habilidade (Técnica): Força +20, Haki +18, Disc +14, Vel +12.", imagem: "images/cards/skills/hab_op_03.jpg" },
    { id: "item_op_zoro_01", personagem_id: "op_zoro", nome: "Espada Enma", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 18 }, descricao: "Equipável: +18 de Força.", imagem: "images/cards/Itens/Item_op_04.jpg" },
    { id: "item_op_zoro_02", personagem_id: "op_zoro", nome: "Wado Ichimonji", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 14 }, descricao: "Equipável: +14 de Disciplina.", imagem: "images/cards/Itens/Item_op_05.jpg" },

    { id: "atk_op_sanji_01", personagem_id: "op_sanji", nome: "Diable Jambe", franquia: "OP", tipo: "ataque", alcance: "corpo", dano_base: 16, bonus: { atributo: "velocidade", minimo: 74, dano_extra: 11 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Causa 3 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Corpo a corpo: 16 de dano (+11 se Vel >= 74). Status: Queimadura (3 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_op_05.jpg" },
    { id: "atk_op_sanji_02", personagem_id: "op_sanji", nome: "Ifrit Jambe", franquia: "OP", tipo: "ataque", alcance: "corpo", dano_base: 20, bonus: { atributo: "velocidade", minimo: 76, dano_extra: 12 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Causa 5 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Corpo a corpo: 20 de dano (+12 se Vel >= 76). Status: Queimadura (5 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_op_06.jpg" },
    { id: "hab_op_sanji_01", personagem_id: "op_sanji", nome: "Exoesqueleto Germa", franquia: "OP", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 14, energia_espiritual: 10, velocidade: 20, disciplina: 14 }, descricao: "Transformação: Vel +20, Força/Disc +14, Haki +10.", imagem: "images/cards/skills/hab_op_04.jpg" },
    { id: "item_op_sanji_01", personagem_id: "op_sanji", nome: "Raid Suit (Stealth Black)", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 16 }, descricao: "Equipável: +16 de Velocidade.", imagem: "images/cards/Itens/Item_op_06.jpg" },
    { id: "item_op_sanji_02", personagem_id: "op_sanji", nome: "Refeição Especial", franquia: "OP", tipo: "item", efeito: { acao: "curar_valor", valor: 26 }, descricao: "Uso único: Restaura +26 de Energia.", imagem: "images/cards/Itens/Item_op_07.jpg" },

    { id: "atk_op_nami_01", personagem_id: "op_nami", nome: "Thunderbolt Tempo", franquia: "OP", tipo: "ataque", alcance: "distancia", dano_base: 16, bonus: { atributo: "disciplina", minimo: 74, dano_extra: 11 }, status: { tipo: "paralisia", duracao_turnos: 1, efeito: "Choque elétrico reduz em -6 a Velocidade do alvo por 1 turno." }, descricao: "Distância: 16 de dano (+11 se Disc >= 74). Status: Paralisia (-6 Vel por 1 turno).", imagem: "images/cards/skills/atk_op_07.jpg" },
    { id: "atk_op_nami_02", personagem_id: "op_nami", nome: "Zeus Breeze Tempo", franquia: "OP", tipo: "ataque", alcance: "distancia", dano_base: 20, bonus: { atributo: "energia_espiritual", minimo: 72, dano_extra: 12 }, descricao: "Distância: 20 de dano (+12 se Haki >= 72).", imagem: "images/cards/skills/atk_op_08.jpg" },
    { id: "hab_op_nami_01", personagem_id: "op_nami", nome: "Miragem de Tempo", franquia: "OP", tipo: "habilidade", subtipo: "tatica", efeito: { acao: "esquiva_e_buff", atributo: "velocidade", valor: 12, duracao_turnos: 1 }, descricao: "Habilidade Tática: Concede esquiva contra o próximo ataque e +12 de Vel por 1 turno.", imagem: "images/cards/skills/hab_op_05.jpg" },
    { id: "item_op_nami_01", personagem_id: "op_nami", nome: "Clima-Tact com Zeus", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "energia_espiritual", valor: 16 }, descricao: "Equipável: +16 de Haki/Energia.", imagem: "images/cards/Itens/Item_op_08.jpg" },
    { id: "item_op_nami_02", personagem_id: "op_nami", nome: "Log Pose", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 14 }, descricao: "Equipável: +14 de Disciplina.", imagem: "images/cards/Itens/Item_op_09.jpg" },

    { id: "atk_op_law_01", personagem_id: "op_law", nome: "Gamma Knife", franquia: "OP", tipo: "ataque", alcance: "corpo", dano_base: 19, bonus: { atributo: "disciplina", minimo: 76, dano_extra: 12 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "Ignora reduções de dano e escudos do alvo neste ataque." }, descricao: "Corpo a corpo: 19 de dano (+12 se Disc >= 76). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_op_09.jpg" },
    { id: "atk_op_law_02", personagem_id: "op_law", nome: "Puncture Wille", franquia: "OP", tipo: "ataque", alcance: "distancia", dano_base: 22, bonus: { atributo: "energia_espiritual", minimo: 74, dano_extra: 12 }, status: { tipo: "quebra_defesa", duracao_turnos: 2, efeito: "Alvo sofre +3 de dano extra por ataque recebido por 2 turnos." }, descricao: "Distância: 22 de dano (+12 se Haki >= 74). Status: Quebra de Defesa por 2 turnos.", imagem: "images/cards/skills/atk_op_10.jpg" },
    { id: "hab_op_law_01", personagem_id: "op_law", nome: "Despertar: K-Room", franquia: "OP", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 10, energia_espiritual: 20, velocidade: 15, disciplina: 18 }, descricao: "Habilidade (Técnica): Haki +20, Disc +18, Vel +15, Força +10.", imagem: "images/cards/skills/hab_op_06.jpg" },
    { id: "item_op_law_01", personagem_id: "op_law", nome: "Espada Kikoku", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "Equipável: +15 de Força.", imagem: "images/cards/Itens/Item_op_10.jpg" },
    { id: "item_op_law_02", personagem_id: "op_law", nome: "Kit Médico de Cirurgião", franquia: "OP", tipo: "item", efeito: { acao: "curar_valor", valor: 28 }, descricao: "Uso único: Restaura +28 de Energia.", imagem: "images/cards/Itens/Item_op_11.jpg" },

    { id: "atk_op_shanks_01", personagem_id: "op_shanks", nome: "Kamusari (Partida Divina)", franquia: "OP", tipo: "ataque", alcance: "distancia", dano_base: 21, bonus: { atributo: "energia_espiritual", minimo: 78, dano_extra: 13 }, status: { tipo: "atordoado", duracao_turnos: 1, condicao: { atributo: "disciplina", operador: "maior_que_alvo" }, efeito: "Se a Disciplina de Shanks for maior que a do alvo, ele perde a ação no próximo turno." }, descricao: "Distância: 21 de dano (+13 se Haki >= 78). Status: Atordoado por 1 turno se Disc > alvo.", imagem: "images/cards/skills/atk_op_11.jpg" },
    { id: "atk_op_shanks_02", personagem_id: "op_shanks", nome: "Corte do Yonkou", franquia: "OP", tipo: "ataque", alcance: "corpo", dano_base: 19, bonus: { atributo: "forca", minimo: 74, dano_extra: 11 }, descricao: "Corpo a corpo: 19 de dano (+11 se Força >= 74).", imagem: "images/cards/skills/atk_op_12.jpg" },
    { id: "hab_op_shanks_01", personagem_id: "op_shanks", nome: "Domínio do Haki", franquia: "OP", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 16, energia_espiritual: 22, velocidade: 16, disciplina: 18 }, descricao: "Habilidade (Técnica): Haki +22, Disc +18, Força/Vel +16.", imagem: "images/cards/skills/hab_op_07.jpg" },
    { id: "item_op_shanks_01", personagem_id: "op_shanks", nome: "Sabre Gryphon", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 16 }, descricao: "Equipável: +16 de Força.", imagem: "images/cards/Itens/Item_op_12.jpg" },
    { id: "item_op_shanks_02", personagem_id: "op_shanks", nome: "Sake do Binks", franquia: "OP", tipo: "item", efeito: { acao: "curar_valor", valor: 24 }, descricao: "Restaura +24 de Energia.", imagem: "images/cards/Itens/Item_op_13.jpg" },

    { id: "atk_op_kaido_01", personagem_id: "op_kaido", nome: "Raimei Hakke", franquia: "OP", tipo: "ataque", alcance: "corpo", dano_base: 20, bonus: { atributo: "forca", minimo: 78, dano_extra: 12 }, status: { tipo: "atordoado", duracao_turnos: 1, efeito: "Impacto fulminante impede a ação do alvo no próximo turno." }, descricao: "Corpo a corpo: 20 de dano (+12 se Força >= 78). Status: Atordoado por 1 turno.", imagem: "images/cards/skills/atk_op_13.jpg" },
    { id: "atk_op_kaido_02", personagem_id: "op_kaido", nome: "Boro Breath", franquia: "OP", tipo: "ataque", alcance: "distancia", dano_base: 21, bonus: { atributo: "energia_espiritual", minimo: 72, dano_extra: 12 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Causa 5 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Distância: 21 de dano (+12 se Haki >= 72). Status: Queimadura (5 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_op_14.jpg" },
    { id: "hab_op_kaido_01", personagem_id: "op_kaido", nome: "Forma Híbrida do Dragão", franquia: "OP", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 22, energia_espiritual: 18, velocidade: 12, disciplina: 10 }, descricao: "Transformação: Força +22, Haki +18, Vel +12, Disc +10.", imagem: "images/cards/skills/hab_op_08.jpg" },
    { id: "item_op_kaido_01", personagem_id: "op_kaido", nome: "Clava Hassaikai", franquia: "OP", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 18 }, descricao: "Equipável: +18 de Força.", imagem: "images/cards/Itens/Item_op_14.jpg" },
    { id: "item_op_kaido_02", personagem_id: "op_kaido", nome: "Garrafa de Sake", franquia: "OP", tipo: "item", efeito: { acao: "curar_valor", valor: 22 }, descricao: "Restaura +22 de Energia.", imagem: "images/cards/Itens/Item_op_15.jpg" },

    // ==================== NARUTO ====================
    { id: "atk_naruto_naruto_01", personagem_id: "naruto_naruto", nome: "Rasengan", franquia: "NARUTO", tipo: "ataque", alcance: "corpo", dano_base: 17, bonus: { atributo: "velocidade", minimo: 70, dano_extra: 11 }, status: { tipo: "quebra_defesa", duracao_turnos: 1, efeito: "Alvo sofre +3 de dano extra no próximo ataque recebido." }, descricao: "Corpo a corpo: 17 de dano (+11 se Vel >= 70). Status: Quebra de Defesa por 1 turno.", imagem: "images/cards/skills/atk_na_01.jpg" },
    { id: "atk_naruto_naruto_02", personagem_id: "naruto_naruto", nome: "Rasenshuriken", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 21, bonus: { atributo: "energia_espiritual", minimo: 74, dano_extra: 12 }, status: { tipo: "sangramento", duracao_turnos: 2, efeito: "Causa 4 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Distância: 21 de dano (+12 se Chakra >= 74). Status: Sangramento (4 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_na_02.jpg" },
    { id: "hab_naruto_naruto_01", personagem_id: "naruto_naruto", nome: "Modo Sábio", franquia: "NARUTO", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 14, energia_espiritual: 18, velocidade: 12, disciplina: 14 }, descricao: "Transformação: Chakra +18, Força/Disc +14, Vel +12.", imagem: "images/cards/skills/hab_na_01.jpg" },
    { id: "hab_naruto_naruto_02", personagem_id: "naruto_naruto", nome: "Modo Kurama", franquia: "NARUTO", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 18, energia_espiritual: 22, velocidade: 18, disciplina: 10 }, descricao: "Transformação: Chakra +22, Força/Vel +18, Disc +10.", imagem: "images/cards/skills/hab_na_02.jpg" },
    { id: "item_naruto_naruto_01", personagem_id: "naruto_naruto", nome: "Bandana de Konoha", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 14 }, descricao: "Equipável: +14 de Disciplina.", imagem: "images/cards/Itens/Item_na_01.jpg" },
    { id: "item_naruto_naruto_02", personagem_id: "naruto_naruto", nome: "Ramen do Ichiraku", franquia: "NARUTO", tipo: "item", efeito: { acao: "curar_total" }, descricao: "Uso único: Restaura toda a Energia.", imagem: "images/cards/Itens/Item_na_02.jpg" },
    { id: "item_naruto_naruto_03", personagem_id: "naruto_naruto", nome: "Kunai de Três Pontas", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 15 }, descricao: "Equipável: +15 de Velocidade.", imagem: "images/cards/Itens/Item_na_03.jpg" },

    { id: "atk_naruto_sasuke_01", personagem_id: "naruto_sasuke", nome: "Chidori", franquia: "NARUTO", tipo: "ataque", alcance: "corpo", dano_base: 18, bonus: { atributo: "velocidade", minimo: 74, dano_extra: 12 }, status: { tipo: "paralisia", duracao_turnos: 1, efeito: "Choque elétrico reduz em -6 a Velocidade do alvo por 1 turno." }, descricao: "Corpo a corpo: 18 de dano (+12 se Vel >= 74). Status: Paralisia (-6 Vel por 1 turno).", imagem: "images/cards/skills/atk_na_03.jpg" },
    { id: "atk_naruto_sasuke_02", personagem_id: "naruto_sasuke", nome: "Flecha de Indra", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 21, bonus: { atributo: "energia_espiritual", minimo: 74, dano_extra: 12 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "Ignora reduções de dano e escudos do alvo neste ataque." }, descricao: "Distância: 21 de dano (+12 se Chakra >= 74). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_na_04.jpg" },
    { id: "hab_naruto_sasuke_01", personagem_id: "naruto_sasuke", nome: "Marca da Maldição Nível 2", franquia: "NARUTO", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 14, energia_espiritual: 16, velocidade: 16, disciplina: 6 }, descricao: "Transformação: Chakra/Vel +16, Força +14, Disc +6.", imagem: "images/cards/skills/hab_na_03.jpg" },
    { id: "hab_naruto_sasuke_02", personagem_id: "naruto_sasuke", nome: "Susanoo Perfeito", franquia: "NARUTO", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 18, energia_espiritual: 22, velocidade: 14, disciplina: 16 }, descricao: "Transformação: Chakra +22, Força +18, Disc +16, Vel +14.", imagem: "images/cards/skills/hab_na_04.jpg" },
    { id: "item_naruto_sasuke_01", personagem_id: "naruto_sasuke", nome: "Espada Kusanagi", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 16 }, descricao: "Equipável: +16 de Força.", imagem: "images/cards/Itens/Item_na_04.jpg" },
    { id: "item_naruto_sasuke_02", personagem_id: "naruto_sasuke", nome: "Fuma Shuriken", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 14 }, descricao: "Equipável: +14 de Velocidade.", imagem: "images/cards/Itens/Item_na_05.jpg" },

    { id: "atk_naruto_sakura_01", personagem_id: "naruto_sakura", nome: "Shanaro! (Soco Sísmico)", franquia: "NARUTO", tipo: "ataque", alcance: "corpo", dano_base: 19, bonus: { atributo: "forca", minimo: 72, dano_extra: 11 }, status: { tipo: "atordoado", duracao_turnos: 1, condicao: { atributo: "forca", operador: "maior_que_alvo" }, efeito: "Se a Força de Sakura for maior que a do alvo, ele perde a ação no próximo turno." }, descricao: "Corpo a corpo: 19 de dano (+11 se Força >= 72). Status: Atordoado por 1 turno se Força > alvo.", imagem: "images/cards/skills/atk_na_05.jpg" },
    { id: "atk_naruto_sakura_02", personagem_id: "naruto_sakura", nome: "Impacto das Pétalas", franquia: "NARUTO", tipo: "ataque", alcance: "corpo", dano_base: 16, bonus: { atributo: "disciplina", minimo: 72, dano_extra: 10 }, descricao: "Corpo a corpo: 16 de dano (+10 se Disc >= 72).", imagem: "images/cards/skills/atk_na_06.jpg" },
    { id: "hab_naruto_sakura_01", personagem_id: "naruto_sakura", nome: "Selo Byakugou", franquia: "NARUTO", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 20, energia_espiritual: 18, velocidade: 12, disciplina: 16 }, descricao: "Habilidade (Técnica): Força +20, Chakra +18, Disc +16, Vel +12.", imagem: "images/cards/skills/hab_na_05.jpg" },
    { id: "item_naruto_sakura_01", personagem_id: "naruto_sakura", nome: "Pílula de Soldado", franquia: "NARUTO", tipo: "item", efeito: { acao: "curar_valor", valor: 26 }, descricao: "Uso único: Restaura +26 de Energia.", imagem: "images/cards/Itens/Item_na_06.jpg" },
    { id: "item_naruto_sakura_02", personagem_id: "naruto_sakura", nome: "Luvas de Combate", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "Equipável: +15 de Força.", imagem: "images/cards/Itens/Item_na_07.jpg" },

    { id: "atk_naruto_kakashi_01", personagem_id: "naruto_kakashi", nome: "Raikiri (Corte Relâmpago)", franquia: "NARUTO", tipo: "ataque", alcance: "corpo", dano_base: 18, bonus: { atributo: "velocidade", minimo: 72, dano_extra: 11 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "Ignora reduções de dano e escudos do alvo neste ataque." }, descricao: "Corpo a corpo: 18 de dano (+11 se Vel >= 72). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_na_07.jpg" },
    { id: "atk_naruto_kakashi_02", personagem_id: "naruto_kakashi", nome: "Kamui", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 20, bonus: { atributo: "disciplina", minimo: 78, dano_extra: 12 }, status: { tipo: "aprisionamento", duracao_turnos: 1, efeito: "Distorção dimensional impede o alvo de se mover no próximo turno." }, descricao: "Distância: 20 de dano (+12 se Disc >= 78). Status: Aprisionamento por 1 turno.", imagem: "images/cards/skills/atk_na_08.jpg" },
    { id: "hab_naruto_kakashi_01", personagem_id: "naruto_kakashi", nome: "Mangekyou Sharingan Duplo", franquia: "NARUTO", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 12, energia_espiritual: 20, velocidade: 16, disciplina: 18 }, descricao: "Habilidade (Técnica): Chakra +20, Disc +18, Vel +16, Força +12.", imagem: "images/cards/skills/hab_na_06.jpg" },
    { id: "item_naruto_kakashi_01", personagem_id: "naruto_kakashi", nome: "Livro Icha Icha", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 15 }, descricao: "Equipável: +15 de Disciplina.", imagem: "images/cards/Itens/Item_na_08.jpg" },
    { id: "item_naruto_kakashi_02", personagem_id: "naruto_kakashi", nome: "Colete Jounin", franquia: "NARUTO", tipo: "item", efeito: { acao: "curar_valor", valor: 22 }, descricao: "Restaura +22 de Energia.", imagem: "images/cards/Itens/Item_na_09.jpg" },

    { id: "atk_naruto_gaara_01", personagem_id: "naruto_gaara", nome: "Caixão de Areia", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 18, bonus: { atributo: "energia_espiritual", minimo: 74, dano_extra: 11 }, status: { tipo: "aprisionamento", duracao_turnos: 1, efeito: "Areia imobiliza o alvo, impedindo movimento no próximo turno." }, descricao: "Distância: 18 de dano (+11 se Chakra >= 74). Status: Aprisionamento por 1 turno.", imagem: "images/cards/skills/atk_na_09.jpg" },
    { id: "atk_naruto_gaara_02", personagem_id: "naruto_gaara", nome: "Tsunami de Areia", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 20, bonus: { atributo: "disciplina", minimo: 70, dano_extra: 12 }, status: { tipo: "lentidao", duracao_turnos: 2, efeito: "Reduz em -6 a Velocidade do alvo por 2 turnos." }, descricao: "Distância: 20 de dano (+12 se Disc >= 70). Status: Lentidão (-6 Vel por 2 turnos).", imagem: "images/cards/skills/atk_na_10.jpg" },
    { id: "hab_naruto_gaara_01", personagem_id: "naruto_gaara", nome: "Armadura de Areia", franquia: "NARUTO", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 10, energia_espiritual: 18, velocidade: 10, disciplina: 18 }, descricao: "Habilidade (Técnica): Chakra/Disc +18, Força/Vel +10.", imagem: "images/cards/skills/hab_na_07.jpg" },
    { id: "item_naruto_gaara_01", personagem_id: "naruto_gaara", nome: "Cabaça de Areia", franquia: "NARUTO", tipo: "item", efeito: { acao: "curar_valor", valor: 25 }, descricao: "Equipável: Restaura +25 de Energia.", imagem: "images/cards/Itens/Item_na_10.jpg" },
    { id: "item_naruto_gaara_02", personagem_id: "naruto_gaara", nome: "Areia Dourada", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "energia_espiritual", valor: 16 }, descricao: "Equipável: +16 de Chakra.", imagem: "images/cards/Itens/Item_na_11.jpg" },

    { id: "atk_naruto_itachi_01", personagem_id: "naruto_itachi", nome: "Amaterasu", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 19, bonus: { atributo: "energia_espiritual", minimo: 76, dano_extra: 12 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Chamas negras causam 5 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Distância: 19 de dano (+12 se Chakra >= 76). Status: Queimadura (5 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_na_11.jpg" },
    { id: "atk_naruto_itachi_02", personagem_id: "naruto_itachi", nome: "Tsukuyomi", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 18, bonus: { atributo: "disciplina", minimo: 80, dano_extra: 13 }, status: { tipo: "confusao", duracao_turnos: 1, condicao: { atributo: "disciplina", operador: "maior_que_alvo" }, efeito: "Se a Disciplina de Itachi for maior que a do alvo, reduz em -8 a Disciplina e impede contra-ataque." }, descricao: "Distância: 18 de dano (+13 se Disc >= 80). Status: Confusão (Genjutsu) por 1 turno se Disc > alvo.", imagem: "images/cards/skills/atk_na_12.jpg" },
    { id: "hab_naruto_itachi_01", personagem_id: "naruto_itachi", nome: "Susanoo de Itachi", franquia: "NARUTO", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 14, energia_espiritual: 22, velocidade: 12, disciplina: 20 }, descricao: "Transformação: Chakra +22, Disc +20, Força +14, Vel +12.", imagem: "images/cards/skills/hab_na_08.jpg" },
    { id: "item_naruto_itachi_01", personagem_id: "naruto_itachi", nome: "Espada Totsuka", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "energia_espiritual", valor: 16 }, descricao: "Equipável: +16 de Chakra.", imagem: "images/cards/Itens/Item_na_12.jpg" },
    { id: "item_naruto_itachi_02", personagem_id: "naruto_itachi", nome: "Espelho de Yata", franquia: "NARUTO", tipo: "item", efeito: { acao: "curar_valor", valor: 24 }, descricao: "Restaura +24 de Energia.", imagem: "images/cards/Itens/Item_na_13.jpg" },

    { id: "atk_naruto_pain_01", personagem_id: "naruto_pain", nome: "Shinra Tensei", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 20, bonus: { atributo: "energia_espiritual", minimo: 78, dano_extra: 12 }, status: { tipo: "atordoado", duracao_turnos: 1, efeito: "Repulsão gravitacional impede a ação do alvo no próximo turno." }, descricao: "Distância: 20 de dano (+12 se Chakra >= 78). Status: Atordoado por 1 turno.", imagem: "images/cards/skills/atk_na_13.jpg" },
    { id: "atk_naruto_pain_02", personagem_id: "naruto_pain", nome: "Chibaku Tensei", franquia: "NARUTO", tipo: "ataque", alcance: "distancia", dano_base: 22, bonus: { atributo: "disciplina", minimo: 74, dano_extra: 12 }, status: { tipo: "aprisionamento", duracao_turnos: 2, efeito: "Núcleo gravitacional impede o movimento do alvo por 2 turnos." }, descricao: "Distância: 22 de dano (+12 se Disc >= 74). Status: Aprisionamento por 2 turnos.", imagem: "images/cards/skills/atk_na_14.jpg" },
    { id: "hab_naruto_pain_01", personagem_id: "naruto_pain", nome: "Caminho Deva Supremo", franquia: "NARUTO", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 14, energia_espiritual: 24, velocidade: 12, disciplina: 18 }, descricao: "Habilidade (Técnica): Chakra +24, Disc +18, Força +14, Vel +12.", imagem: "images/cards/skills/hab_na_09.jpg" },
    { id: "item_naruto_pain_01", personagem_id: "naruto_pain", nome: "Bastões Receptores de Chakra", franquia: "NARUTO", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 15 }, descricao: "Equipável: +15 de Força.", imagem: "images/cards/Itens/Item_na_14.jpg" },
    { id: "item_naruto_pain_02", personagem_id: "naruto_pain", nome: "Manto da Akatsuki", franquia: "NARUTO", tipo: "item", efeito: { acao: "curar_valor", valor: 24 }, descricao: "Restaura +24 de Energia.", imagem: "images/cards/Itens/Item_na_15.jpg" },

    // ==================== SAMURAI X ====================
    { id: "atk_sx_kenshin_01", personagem_id: "sx_kenshin", nome: "Kuzu-ryusen", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 18, bonus: { atributo: "velocidade", minimo: 78, dano_extra: 11 }, status: { tipo: "quebra_defesa", duracao_turnos: 1, efeito: "Os 9 golpes simultâneos abrem a guarda do alvo (+3 de dano recebido no próximo ataque)." }, descricao: "Corpo a corpo: 18 de dano (+11 se Vel >= 78). Status: Quebra de Defesa por 1 turno.", imagem: "images/cards/skills/atk_sx_01.jpg" },
    { id: "atk_sx_kenshin_02", personagem_id: "sx_kenshin", nome: "Amakakeru Ryu no Hirameki", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 22, bonus: { atributo: "velocidade", minimo: 82, dano_extra: 13 }, status: { tipo: "atordoado", duracao_turnos: 1, condicao: { atributo: "velocidade", operador: "maior_que_alvo" }, efeito: "O vácuo da espada impede a ação do alvo no próximo turno se Vel > alvo." }, descricao: "Corpo a corpo: 22 de dano (+13 se Vel >= 82). Status: Atordoado por 1 turno se Vel > alvo.", imagem: "images/cards/skills/atk_sx_02.jpg" },
    { id: "hab_sx_kenshin_01", personagem_id: "sx_kenshin", nome: "Despertar Battousai", franquia: "SX", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 16, energia_espiritual: 12, velocidade: 20, disciplina: 10 }, descricao: "Transformação: Vel +20, Força +16, Espírito +12, Disc +10.", imagem: "images/cards/skills/hab_sx_01.jpg" },
    { id: "hab_sx_kenshin_02", personagem_id: "sx_kenshin", nome: "Sucessão Hiten Mitsurugi", franquia: "SX", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 14, energia_espiritual: 16, velocidade: 18, disciplina: 18 }, descricao: "Habilidade (Técnica): Vel/Disc +18, Espírito +16, Força +14.", imagem: "images/cards/skills/hab_sx_02.jpg" },
    { id: "item_sx_kenshin_01", personagem_id: "sx_kenshin", nome: "Sakabato (Espada de Lâmina Invertida)", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 16 }, descricao: "Equipável: +16 de Velocidade.", imagem: "images/cards/Itens/Item_sx_01.jpg" },
    { id: "item_sx_kenshin_02", personagem_id: "sx_kenshin", nome: "Unguento Medicinal de Megumi", franquia: "SX", tipo: "item", efeito: { acao: "curar_total" }, descricao: "Uso único: Restaura toda a Energia.", imagem: "images/cards/Itens/Item_sx_02.jpg" },
    { id: "item_sx_kenshin_03", personagem_id: "sx_kenshin", nome: "Kimono Carmesim", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 14 }, descricao: "Equipável: +14 de Disciplina.", imagem: "images/cards/Itens/Item_sx_03.jpg" },

    { id: "atk_sx_sanosuke_01", personagem_id: "sx_sanosuke", nome: "Futae no Kiwami", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 20, bonus: { atributo: "forca", minimo: 74, dano_extra: 12 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "O impacto duplo ignora reduções de dano e escudos do alvo neste ataque." }, descricao: "Corpo a corpo: 20 de dano (+12 se Força >= 74). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_sx_03.jpg" },
    { id: "atk_sx_sanosuke_02", personagem_id: "sx_sanosuke", nome: "Golpe da Zanbatou", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 18, bonus: { atributo: "forca", minimo: 72, dano_extra: 10 }, status: { tipo: "quebra_defesa", duracao_turnos: 1, efeito: "Alvo sofre +3 de dano extra no próximo ataque recebido." }, descricao: "Corpo a corpo: 18 de dano (+10 se Força >= 72). Status: Quebra de Defesa por 1 turno.", imagem: "images/cards/skills/atk_sx_04.jpg" },
    { id: "hab_sx_sanosuke_01", personagem_id: "sx_sanosuke", nome: "Sanjuu no Kiwami", franquia: "SX", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 22, energia_espiritual: 12, velocidade: 12, disciplina: 10 }, descricao: "Habilidade (Técnica): Força +22, Espírito/Vel +12, Disc +10.", imagem: "images/cards/skills/hab_sx_03.jpg" },
    { id: "item_sx_sanosuke_01", personagem_id: "sx_sanosuke", nome: "Espada Zanbatou", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 18 }, descricao: "Equipável: +18 de Força.", imagem: "images/cards/Itens/Item_sx_04.jpg" },
    { id: "item_sx_sanosuke_02", personagem_id: "sx_sanosuke", nome: "Faixa de Punho", franquia: "SX", tipo: "item", efeito: { acao: "curar_valor", valor: 24 }, descricao: "Restaura +24 de Energia.", imagem: "images/cards/Itens/Item_sx_05.jpg" },

    { id: "atk_sx_saito_01", personagem_id: "sx_saito", nome: "Gatotsu: Primeira Postura", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 19, bonus: { atributo: "velocidade", minimo: 74, dano_extra: 12 }, status: { tipo: "sangramento", duracao_turnos: 2, efeito: "Estocada profunda causa 3 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Corpo a corpo: 19 de dano (+12 se Vel >= 74). Status: Sangramento (3 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_sx_05.jpg" },
    { id: "atk_sx_saito_02", personagem_id: "sx_saito", nome: "Gatotsu: Estilo Zero", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 21, bonus: { atributo: "disciplina", minimo: 76, dano_extra: 12 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "Golpe à queima-roupa ignora reduções de dano e escudos do alvo." }, descricao: "Corpo a corpo: 21 de dano (+12 se Disc >= 76). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_sx_06.jpg" },
    { id: "hab_sx_saito_01", personagem_id: "sx_saito", nome: "Lobo de Mibu", franquia: "SX", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 16, energia_espiritual: 14, velocidade: 18, disciplina: 18 }, descricao: "Habilidade (Técnica): Vel/Disc +18, Força +16, Espírito +14.", imagem: "images/cards/skills/hab_sx_04.jpg" },
    { id: "item_sx_saito_01", personagem_id: "sx_saito", nome: "Katana do Shinsengumi", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 16 }, descricao: "Equipável: +16 de Força.", imagem: "images/cards/Itens/Item_sx_06.jpg" },
    { id: "item_sx_saito_02", personagem_id: "sx_saito", nome: "Haori Azul", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 15 }, descricao: "Equipável: +15 de Disciplina.", imagem: "images/cards/Itens/Item_sx_07.jpg" },

    { id: "atk_sx_aoshi_01", personagem_id: "sx_aoshi", nome: "Kaiten Kenbu", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 17, bonus: { atributo: "velocidade", minimo: 78, dano_extra: 11 }, status: { tipo: "confusao", duracao_turnos: 1, efeito: "Dança giratória desorienta o alvo, reduzindo Disciplina em -6 por 1 turno." }, descricao: "Corpo a corpo: 17 de dano (+11 se Vel >= 78). Status: Confusão (-6 Disc por 1 turno).", imagem: "images/cards/skills/atk_sx_07.jpg" },
    { id: "atk_sx_aoshi_02", personagem_id: "sx_aoshi", nome: "Kaiten Kenbu Rokuren", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 20, bonus: { atributo: "velocidade", minimo: 80, dano_extra: 12 }, status: { tipo: "sangramento", duracao_turnos: 2, efeito: "Seis cortes rápidos causam 3 de dano contínuo por 2 turnos." }, descricao: "Corpo a corpo: 20 de dano (+12 se Vel >= 80). Status: Sangramento (3 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_sx_08.jpg" },
    { id: "hab_sx_aoshi_01", personagem_id: "sx_aoshi", nome: "Onmyo Hasshi", franquia: "SX", tipo: "habilidade", subtipo: "tatica", efeito: { acao: "esquiva_e_buff", atributo: "velocidade", valor: 14, duracao_turnos: 1 }, descricao: "Habilidade Tática: Concede esquiva contra o próximo ataque e +14 de Vel por 1 turno.", imagem: "images/cards/skills/hab_sx_05.jpg" },
    { id: "item_sx_aoshi_01", personagem_id: "sx_aoshi", nome: "Dupla Kodachi", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 16 }, descricao: "Equipável: +16 de Velocidade.", imagem: "images/cards/Itens/Item_sx_08.jpg" },
    { id: "item_sx_aoshi_02", personagem_id: "sx_aoshi", nome: "Manto Oniwabanshu", franquia: "SX", tipo: "item", efeito: { acao: "curar_valor", valor: 22 }, descricao: "Restaura +22 de Energia.", imagem: "images/cards/Itens/Item_sx_09.jpg" },

    { id: "atk_sx_shishio_01", personagem_id: "sx_shishio", nome: "Homura Dama", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 19, bonus: { atributo: "forca", minimo: 74, dano_extra: 11 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Chamas da Mugenjin causam 4 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Corpo a corpo: 19 de dano (+11 se Força >= 74). Status: Queimadura (4 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_sx_09.jpg" },
    { id: "atk_sx_shishio_02", personagem_id: "sx_shishio", nome: "Kaguzuchi", franquia: "SX", tipo: "ataque", alcance: "distancia", dano_base: 22, bonus: { atributo: "energia_espiritual", minimo: 74, dano_extra: 12 }, status: { tipo: "queimadura", duracao_turnos: 2, efeito: "Espiral de fogo causa 5 de dano contínuo no início do turno do alvo por 2 turnos." }, descricao: "Distância: 22 de dano (+12 se Espírito >= 74). Status: Queimadura (5 dano/turno por 2 turnos).", imagem: "images/cards/skills/atk_sx_10.jpg" },
    { id: "hab_sx_shishio_01", personagem_id: "sx_shishio", nome: "Limite dos 15 Minutos", franquia: "SX", tipo: "habilidade", subtipo: "transformacao", modificadores: { forca: 22, energia_espiritual: 20, velocidade: 16, disciplina: 10 }, descricao: "Transformação: Força +22, Espírito +20, Vel +16, Disc +10.", imagem: "images/cards/skills/hab_sx_06.jpg" },
    { id: "item_sx_shishio_01", personagem_id: "sx_shishio", nome: "Espada Serrilhada Mugenjin", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 18 }, descricao: "Equipável: +18 de Força.", imagem: "images/cards/Itens/Item_sx_10.jpg" },
    { id: "item_sx_shishio_02", personagem_id: "sx_shishio", nome: "Ataduras Ignífugas", franquia: "SX", tipo: "item", efeito: { acao: "curar_valor", valor: 24 }, descricao: "Restaura +24 de Energia.", imagem: "images/cards/Itens/Item_sx_11.jpg" },

    { id: "atk_sx_soujiro_01", personagem_id: "sx_soujiro", nome: "Shukuchi (Passo Instantâneo)", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 18, bonus: { atributo: "velocidade", minimo: 84, dano_extra: 12 }, status: { tipo: "paralisia", duracao_turnos: 1, efeito: "Velocidade extrema surpreende o alvo, reduzindo Vel/Disc em -6 por 1 turno." }, descricao: "Corpo a corpo: 18 de dano (+12 se Vel >= 84). Status: Paralisia (-6 Vel/Disc por 1 turno).", imagem: "images/cards/skills/atk_sx_11.jpg" },
    { id: "atk_sx_soujiro_02", personagem_id: "sx_soujiro", nome: "Shuntensatsu", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 21, bonus: { atributo: "velocidade", minimo: 86, dano_extra: 13 }, status: { tipo: "perfuracao", duracao_turnos: 1, efeito: "Ataque instantâneo ignora reduções de dano e escudos do alvo." }, descricao: "Corpo a corpo: 21 de dano (+13 se Vel >= 86). Status: Perfuração (ignora defesa).", imagem: "images/cards/skills/atk_sx_12.jpg" },
    { id: "hab_sx_soujiro_01", personagem_id: "sx_soujiro", nome: "Velocidade Divina", franquia: "SX", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 14, energia_espiritual: 12, velocidade: 24, disciplina: 12 }, descricao: "Habilidade (Técnica): Vel +24, Força +14, Espírito/Disc +12.", imagem: "images/cards/skills/hab_sx_07.jpg" },
    { id: "item_sx_soujiro_01", personagem_id: "sx_soujiro", nome: "Katana Kiku-ichimonji", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 16 }, descricao: "Equipável: +16 de Velocidade.", imagem: "images/cards/Itens/Item_sx_12.jpg" },
    { id: "item_sx_soujiro_02", personagem_id: "sx_soujiro", nome: "Zori de Palha", franquia: "SX", tipo: "item", efeito: { acao: "curar_valor", valor: 22 }, descricao: "Restaura +22 de Energia.", imagem: "images/cards/Itens/Item_sx_13.jpg" },

    { id: "atk_sx_hiko_01", personagem_id: "sx_hiko", nome: "Kuzu-ryusen Supremo", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 21, bonus: { atributo: "forca", minimo: 78, dano_extra: 12 }, status: { tipo: "quebra_defesa", duracao_turnos: 2, efeito: "Alvo sofre +3 de dano extra por ataque recebido por 2 turnos." }, descricao: "Corpo a corpo: 21 de dano (+12 se Força >= 78). Status: Quebra de Defesa por 2 turnos.", imagem: "images/cards/skills/atk_sx_13.jpg" },
    { id: "atk_sx_hiko_02", personagem_id: "sx_hiko", nome: "Amakakeru Ryu no Hirameki (Mestre)", franquia: "SX", tipo: "ataque", alcance: "corpo", dano_base: 23, bonus: { atributo: "disciplina", minimo: 80, dano_extra: 13 }, status: { tipo: "atordoado", duracao_turnos: 1, condicao: { atributo: "disciplina", operador: "maior_que_alvo" }, efeito: "O vácuo da espada impede a ação do alvo no próximo turno se Disc > alvo." }, descricao: "Corpo a corpo: 23 de dano (+13 se Disc >= 80). Status: Atordoado por 1 turno se Disc > alvo.", imagem: "images/cards/skills/atk_sx_14.jpg" },
    { id: "hab_sx_hiko_01", personagem_id: "sx_hiko", nome: "Sem o Manto Pesado", franquia: "SX", tipo: "habilidade", subtipo: "tecnica", modificadores: { forca: 20, energia_espiritual: 16, velocidade: 22, disciplina: 16 }, descricao: "Habilidade (Técnica): Vel +22, Força +20, Espírito/Disc +16.", imagem: "images/cards/skills/hab_sx_08.jpg" },
    { id: "item_sx_hiko_01", personagem_id: "sx_hiko", nome: "Manto Branco Pesado", franquia: "SX", tipo: "item", efeito: { acao: "buff_atributo", atributo: "forca", valor: 16 }, descricao: "Equipável: +16 de Força.", imagem: "images/cards/Itens/Item_sx_14.jpg" },
    { id: "item_sx_hiko_02", personagem_id: "sx_hiko", nome: "Jarro de Saquê", franquia: "SX", tipo: "item", efeito: { acao: "curar_valor", valor: 25 }, descricao: "Restaura +25 de Energia.", imagem: "images/cards/Itens/Item_sx_15.jpg" }
  ],

  localizacoes: [
    {
      id: "loc_dbz_01",
      nome: "Planeta Namekusei",
      franquia: "DBZ",
      tipo: "localizacao",
      descricao: "Cenário lendário das Esferas do Dragão, onde a atmosfera densa amplifica o Ki dos guerreiros.",
      imagem: "images/cards/localizacoes/loc_dbz_01.jpg",
      cartas_efeito: [
        { id: "efe_dbz_01", localizacao_id: "loc_dbz_01", nome: "Fluxo de Ki da Atmosfera", franquia: "DBZ", tipo: "efeito_local", categoria: "buff", alvo: "todos_aliados", efeito: { acao: "buff_atributo", atributo: "energia_espiritual", valor: 10, duracao_turnos: 2 }, descricao: "Buff: Todos os aliados ganham +10 de Ki (Energia Espiritual) por 2 turnos.", imagem: "images/cards/efeitos/efe_dbz_01.jpg" },
        { id: "efe_dbz_02", localizacao_id: "loc_dbz_01", nome: "Erupção de Magma", franquia: "DBZ", tipo: "efeito_local", categoria: "status", alvo: "todos_inimigos", efeito: { acao: "aplicar_status", status: "queimadura", dano_turno: 4, duracao_turnos: 2 }, descricao: "Status: Aplica Queimadura (4 de dano no início do turno) em todos os inimigos por 2 turnos.", imagem: "images/cards/efeitos/efe_dbz_02.jpg" },
        { id: "efe_dbz_03", localizacao_id: "loc_dbz_01", nome: "Gravidade Elevada", franquia: "DBZ", tipo: "efeito_local", categoria: "debuff", alvo: "inimigo_escolhido", efeito: { acao: "debuff_atributo", atributo: "velocidade", valor: -8, duracao_turnos: 2 }, descricao: "Debuff: Reduz em -8 a Velocidade de um inimigo por 2 turnos.", imagem: "images/cards/efeitos/efe_dbz_03.jpg" },
        { id: "efe_dbz_04", localizacao_id: "loc_dbz_01", nome: "Busca pelas Esferas", franquia: "DBZ", tipo: "efeito_local", categoria: "compra", alvo: "jogador", efeito: { acao: "comprar_cartas", quantidade: 2 }, descricao: "Compra: Você compra 2 cartas extras do seu deck.", imagem: "images/cards/efeitos/efe_dbz_04.jpg" },
        { id: "efe_dbz_05", localizacao_id: "loc_dbz_01", nome: "Explosão do Núcleo", franquia: "DBZ", tipo: "efeito_local", categoria: "descarte", alvo: "oponente", efeito: { acao: "descartar_aleatorio", quantidade: 1 }, descricao: "Descarte: O oponente descarta 1 carta aleatória da própria mão.", imagem: "images/cards/efeitos/efe_dbz_05.jpg" }
      ]
    },
    {
      id: "loc_ss_01",
      nome: "Santuário de Atena (Doze Casas)",
      franquia: "SS",
      tipo: "localizacao",
      descricao: "As escadarias sagradas protegidas pelos Cavaleiros de Ouro, repletas de Cosmo puro.",
      imagem: "images/cards/localizacoes/loc_ss_01.jpg",
      cartas_efeito: [
        { id: "efe_ss_01", localizacao_id: "loc_ss_01", nome: "Bênção de Atena", franquia: "SS", tipo: "efeito_local", categoria: "cura", alvo: "aliado_escolhido", efeito: { acao: "curar_valor", valor: 15, remover_status: true }, descricao: "Cura: Restaura +15 de Energia de um aliado e remove 1 efeito de status negativo.", imagem: "images/cards/efeitos/efe_ss_01.jpg" },
        { id: "efe_ss_02", localizacao_id: "loc_ss_01", nome: "Ressonância do Sétimo Sentido", franquia: "SS", tipo: "efeito_local", categoria: "buff", alvo: "todos_aliados", efeito: { acao: "buff_atributo", atributo: "disciplina", valor: 12, duracao_turnos: 2 }, descricao: "Buff: Todos os aliados ganham +12 de Disciplina por 2 turnos.", imagem: "images/cards/efeitos/efe_ss_02.jpg" },
        { id: "efe_ss_03", localizacao_id: "loc_ss_01", nome: "Tempestade da Casa de Virgem", franquia: "SS", tipo: "efeito_local", categoria: "status", alvo: "inimigo_escolhido", efeito: { acao: "aplicar_status", status: "confusao", reducao_disciplina: 6, duracao_turnos: 1 }, descricao: "Status: Aplica Confusão em um inimigo (-6 de Disciplina e impede contra-ataque por 1 turno).", imagem: "images/cards/efeitos/efe_ss_03.jpg" },
        { id: "efe_ss_04", localizacao_id: "loc_ss_01", nome: "Fogo do Relógio de Fogo", franquia: "SS", tipo: "efeito_local", categoria: "descarte", alvo: "oponente", efeito: { acao: "descartar_topo_deck", quantidade: 2 }, descricao: "Descarte: O oponente descarta as 2 cartas do topo do deck.", imagem: "images/cards/efeitos/efe_ss_04.jpg" },
        { id: "efe_ss_05", localizacao_id: "loc_ss_01", nome: "Visão das Constelações", franquia: "SS", tipo: "efeito_local", categoria: "compra", alvo: "jogador", efeito: { acao: "comprar_cartas", quantidade: 1, buff_proximo_ataque: 5 }, descricao: "Compra: Compre 1 carta e seu próximo ataque especial causa +5 de dano extra.", imagem: "images/cards/efeitos/efe_ss_05.jpg" }
      ]
    },
    {
      id: "loc_op_01",
      nome: "Grand Line (Arquipélago Sabaody)",
      franquia: "OP",
      tipo: "localizacao",
      descricao: "Ilha de manguezais gigantes e bolhas de resina onde piratas e a Marinha disputam o controle dos mares.",
      imagem: "images/cards/localizacoes/loc_op_01.jpg",
      cartas_efeito: [
        { id: "efe_op_01", localizacao_id: "loc_op_01", nome: "Brisa de Bolhas", franquia: "OP", tipo: "efeito_local", categoria: "buff", alvo: "aliado_escolhido", efeito: { acao: "buff_atributo", atributo: "velocidade", valor: 12, duracao_turnos: 2 }, descricao: "Buff: Concede +12 de Velocidade a um aliado por 2 turnos.", imagem: "images/cards/efeitos/efe_op_01.jpg" },
        { id: "efe_op_02", localizacao_id: "loc_op_01", nome: "Chuva de Tiros da Marinha", franquia: "OP", tipo: "efeito_local", categoria: "debuff", alvo: "inimigo_escolhido", efeito: { acao: "aplicar_status", status: "quebra_defesa", dano_extra_recebido: 3, duracao_turnos: 2 }, descricao: "Debuff/Status: Alvo sofre Quebra de Defesa (+3 de dano extra por ataque recebido por 2 turnos).", imagem: "images/cards/efeitos/efe_op_02.jpg" },
        { id: "efe_op_03", localizacao_id: "loc_op_01", nome: "Saque Pirata", franquia: "OP", tipo: "efeito_local", categoria: "compra", alvo: "jogador", efeito: { acao: "comprar_cartas", quantidade: 2 }, descricao: "Compra: Você compra 2 cartas do seu deck.", imagem: "images/cards/efeitos/efe_op_03.jpg" },
        { id: "efe_op_04", localizacao_id: "loc_op_01", nome: "Onda de Seastone", franquia: "OP", tipo: "efeito_local", categoria: "status", alvo: "inimigo_escolhido", efeito: { acao: "aplicar_status", status: "aprisionamento", duracao_turnos: 1 }, descricao: "Status: Aplica Aprisionamento em um inimigo (não pode se mover no próximo turno).", imagem: "images/cards/efeitos/efe_op_04.jpg" },
        { id: "efe_op_05", localizacao_id: "loc_op_01", nome: "Roubo de Suprimentos", franquia: "OP", tipo: "efeito_local", categoria: "descarte", alvo: "oponente", efeito: { acao: "descartar_aleatorio", quantidade: 1 }, descricao: "Descarte: O oponente descarta 1 carta aleatória da mão.", imagem: "images/cards/efeitos/efe_op_05.jpg" }
      ]
    },
    {
      id: "loc_naruto_01",
      nome: "Vale do Fim (Konoha)",
      franquia: "NARUTO",
      tipo: "localizacao",
      descricao: "O abismo sagrado das estátuas colossais, marcado por confrontos lendários e fluxos intensos de Chakra.",
      imagem: "images/cards/localizacoes/loc_na_01.jpg",
      cartas_efeito: [
        { id: "efe_naruto_01", localizacao_id: "loc_naruto_01", nome: "Correntes da Cachoeira", franquia: "NARUTO", tipo: "efeito_local", categoria: "debuff", alvo: "todos_inimigos", efeito: { acao: "debuff_atributo", atributo: "forca", valor: -6, duracao_turnos: 2 }, descricao: "Debuff: Reduz em -6 a Força de todos os inimigos por 2 turnos.", imagem: "images/cards/efeitos/efe_na_01.jpg" },
        { id: "efe_naruto_02", localizacao_id: "loc_naruto_01", nome: "Névoa de Genjutsu", franquia: "NARUTO", tipo: "efeito_local", categoria: "status", alvo: "inimigo_escolhido", efeito: { acao: "aplicar_status", status: "cegueira", reducao_vel_disc: 6, duracao_turnos: 1 }, descricao: "Status: Aplica Cegueira (-6 de Velocidade e Disciplina) em um inimigo por 1 turno.", imagem: "images/cards/efeitos/efe_na_02.jpg" },
        { id: "efe_naruto_03", localizacao_id: "loc_naruto_01", nome: "Pergaminho Proibido", franquia: "NARUTO", tipo: "efeito_local", categoria: "compra", alvo: "jogador", efeito: { acao: "comprar_cartas", quantidade: 2, descartar_mao: 1 }, descricao: "Compra/Descarte: Compre 2 cartas do deck e descarte 1 carta da sua mão.", imagem: "images/cards/efeitos/efe_na_03.jpg" },
        { id: "efe_naruto_04", localizacao_id: "loc_naruto_01", nome: "Fúria dos Fundadores", franquia: "NARUTO", tipo: "efeito_local", categoria: "buff", alvo: "aliado_escolhido", efeito: { acao: "buff_atributo", atributo: "forca", valor: 12, duracao_turnos: 2 }, descricao: "Buff: Um aliado ganha +12 de Força por 2 turnos.", imagem: "images/cards/efeitos/efe_na_04.jpg" },
        { id: "efe_naruto_05", localizacao_id: "loc_naruto_01", nome: "Selo de Supressão de Chakra", franquia: "NARUTO", tipo: "efeito_local", categoria: "descarte", alvo: "oponente", efeito: { acao: "descartar_tipo", tipo_carta: "habilidade", quantidade: 1 }, descricao: "Descarte: O oponente descarta 1 carta de Habilidade da mão (ou 1 aleatória se não houver).", imagem: "images/cards/efeitos/efe_na_05.jpg" }
      ]
    },
    {
      id: "loc_sx_01",
      nome: "Arena de Quioto (Arco Shishio)",
      franquia: "SX",
      tipo: "localizacao",
      descricao: "A fornalha subterrânea de ferro e chamas em Quioto, palco do duelo final entre samurais.",
      imagem: "images/cards/localizacoes/loc_sx_01.jpg",
      cartas_efeito: [
        { id: "efe_sx_01", localizacao_id: "loc_sx_01", nome: "Chão em Chamas", franquia: "SX", tipo: "efeito_local", categoria: "status", alvo: "todos_inimigos", efeito: { acao: "aplicar_status", status: "queimadura", dano_turno: 3, duracao_turnos: 2 }, descricao: "Status: Aplica Queimadura (3 de dano por turno) em todos os inimigos por 2 turnos.", imagem: "images/cards/efeitos/efe_sx_01.jpg" },
        { id: "efe_sx_02", localizacao_id: "loc_sx_01", nome: "Postura de Combate Perfeita", franquia: "SX", tipo: "efeito_local", categoria: "buff", alvo: "aliado_escolhido", efeito: { acao: "buff_atributos", modificadores: { velocidade: 8, disciplina: 8 }, duracao_turnos: 2 }, descricao: "Buff: Concede +8 de Velocidade e +8 de Disciplina a um aliado por 2 turnos.", imagem: "images/cards/efeitos/efe_sx_02.jpg" },
        { id: "efe_sx_03", localizacao_id: "loc_sx_01", nome: "Corte Intimidador", franquia: "SX", tipo: "efeito_local", categoria: "debuff", alvo: "inimigo_escolhido", efeito: { acao: "debuff_atributo", atributo: "disciplina", valor: -10, duracao_turnos: 2 }, descricao: "Debuff: Reduz em -10 a Disciplina de um inimigo por 2 turnos.", imagem: "images/cards/efeitos/efe_sx_03.jpg" },
        { id: "efe_sx_04", localizacao_id: "loc_sx_01", nome: "Fôlego do Andarilho", franquia: "SX", tipo: "efeito_local", categoria: "compra", alvo: "jogador", efeito: { acao: "comprar_cartas", quantidade: 1, curar_aliado: 10 }, descricao: "Compra/Cura: Compre 1 carta e restaure +10 de Energia de um aliado.", imagem: "images/cards/efeitos/efe_sx_04.jpg" },
        { id: "efe_sx_05", localizacao_id: "loc_sx_01", nome: "Quebra de Espada", franquia: "SX", tipo: "efeito_local", categoria: "descarte", alvo: "oponente", efeito: { acao: "descartar_tipo", tipo_carta: "ataque", quantidade: 1 }, descricao: "Descarte: O oponente descarta 1 carta de Ataque da mão (ou 1 aleatória se não houver).", imagem: "images/cards/efeitos/efe_sx_05.jpg" }
      ]
    }
  ]
};