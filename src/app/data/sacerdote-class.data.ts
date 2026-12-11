export interface ClassFeature {
  term: string;
  text: string;
}

export interface ProgressionRow {
  level: number;
  xpToNext: string;
  hp: string;
  maxMana: string;
  maxExtraMana: number;
  advances: string;
  special: string;
  isDoubleAdvance?: boolean;
}

export interface ClassAdvance {
  name: string;
  effect: string;
}

export interface ClassAbilityUpgrade {
  name: string;
  description: string;
}

export interface ClassAbility {
  number: number;
  name: string;
  cost: string;
  costFilter: '1' | '2' | '3' | '4' | '5' | 'passiva';
  effect: string;
  upgradeCostNote: string;
  upgrades: ClassAbilityUpgrade[];
  knownByOtto?: boolean;
}

export interface ClassReferenceData {
  name: string;
  badge: string;
  epigraph: string;
  artworkUrl: string;
  hitDie: string;
  initialAbilities: string;
  manaPerLevel: string;
  doubleAdvanceLevels: string;
  primaryAttribute: string;
  weapons: string;
  armor: string;
  features: ClassFeature[];
  progression: ProgressionRow[];
  manaNote: string;
  levelUpRules: string[];
  advances: ClassAdvance[];
  constitutionNote: string;
  abilitiesIntro: string;
  abilities: ClassAbility[];
}

export const SACERDOTE_CLASS_DATA: ClassReferenceData = {
  name: 'Sacerdote',
  badge: 'Clássica · face 2 do d20',
  epigraph:
    'Clérigos, profetas, cultistas e pactuários que recebem poder de uma divindade, seja ela um deus da luz ou um príncipe demoníaco.',
  artworkUrl: 'assets/images/sacerdote.webp',
  hitDie: 'd8',
  initialAbilities: '3',
  manaPerLevel: '3',
  doubleAdvanceLevels: '3, 6 e 9',
  primaryAttribute: 'Sabedoria.',
  weapons: 'Adaga, bordão, clava, maça, martelo de guerra, bestas.',
  armor: 'Todas e escudo.',
  features: [
    {
      term: 'Vocação: Mãos de Fé',
      text: 'Você estabiliza um aliado morrendo sem precisar de teste.',
    },
    {
      term: 'Aptidão mágica',
      text: 'Você usa pergaminhos sem teste.',
    },
    {
      term: 'Divindade',
      text: 'Obrigatória. Escolha o vínculo (devoção ou pacto) e receba as bênçãos normalmente. Todas as habilidades do sacerdote são divinas: só funcionam enquanto você tiver o favor da divindade.',
    },
    {
      term: 'Abordagem',
      text: 'Benigna ou maligna. Em habilidades com duas versões, use a da sua abordagem.',
    },
    {
      term: 'Elemento divino',
      text: 'O dano das suas habilidades usa o elemento da sua divindade (normalmente radiante para benignos e necrótico para malignos).',
    },
    {
      term: 'Habilidades iniciais',
      text: 'Escolha 3 na lista ou role 1d20 três vezes. Para começar rápido: Palavra de Cura, Chama Sagrada (ou Toque Profano) e Escudo da Fé.',
    },
  ],
  progression: [
    {
      level: 1,
      xpToNext: '10',
      hp: '1d8 + mod. de Con',
      maxMana: '3 + mod. de Sab',
      maxExtraMana: 1,
      advances: '—',
      special: '3 habilidades iniciais · proficiências · bênção menor',
    },
    {
      level: 2,
      xpToNext: '20',
      hp: '+1d8',
      maxMana: '6 + mod. de Sab',
      maxExtraMana: 2,
      advances: '1',
      special: '—',
    },
    {
      level: 3,
      xpToNext: '30',
      hp: '+1d8',
      maxMana: '9 + mod. de Sab',
      maxExtraMana: 3,
      advances: '2',
      special: '—',
      isDoubleAdvance: true,
    },
    {
      level: 4,
      xpToNext: '40',
      hp: '+1d8',
      maxMana: '12 + mod. de Sab',
      maxExtraMana: 4,
      advances: '1',
      special: '—',
    },
    {
      level: 5,
      xpToNext: '50',
      hp: '+1d8',
      maxMana: '15 + mod. de Sab',
      maxExtraMana: 5,
      advances: '1',
      special: 'Bênção maior',
    },
    {
      level: 6,
      xpToNext: '60',
      hp: '+1d8',
      maxMana: '18 + mod. de Sab',
      maxExtraMana: 6,
      advances: '2',
      special: '—',
      isDoubleAdvance: true,
    },
    {
      level: 7,
      xpToNext: '70',
      hp: '+1d8',
      maxMana: '21 + mod. de Sab',
      maxExtraMana: 7,
      advances: '1',
      special: '—',
    },
    {
      level: 8,
      xpToNext: '80',
      hp: '+1d8',
      maxMana: '24 + mod. de Sab',
      maxExtraMana: 8,
      advances: '1',
      special: '—',
    },
    {
      level: 9,
      xpToNext: '90',
      hp: '+1d8',
      maxMana: '27 + mod. de Sab',
      maxExtraMana: 9,
      advances: '2',
      special: 'Milagre',
      isDoubleAdvance: true,
    },
    {
      level: 10,
      xpToNext: '—',
      hp: '+1d8',
      maxMana: '30 + mod. de Sab',
      maxExtraMana: 10,
      advances: '1',
      special: 'Nível máximo',
    },
  ],
  manaNote: 'Mana máxima soma o modificador do seu atributo principal: Sabedoria.',
  levelUpRules: [
    'Role 1d8 e some ao seu PV máximo. Se tirar 1, role de novo (uma vez por nível).',
    'Ganhe 1 avanço (2 nos níveis 3, 6 e 9).',
    'Escolha cada avanço abaixo. Dois avanços no mesmo nível devem ser escolhas diferentes.',
  ],
  advances: [
    { name: 'Nova habilidade', effect: 'Escolha uma habilidade da lista do Sacerdote.' },
    {
      name: 'Melhoria',
      effect: 'Escolha uma das três melhorias de uma habilidade sua. O custo dela aumenta em 1.',
    },
    {
      name: '+1 dado',
      effect: 'Uma habilidade com dados de dano ou cura ganha +1 dado, sem aumentar o custo.',
    },
    { name: 'Atributos', effect: '+2 em atributos (distribua; máximo 20).' },
    { name: 'Vigor', effect: '+1d8 (role e some ao PV máximo).' },
    { name: 'Treino', effect: 'Proficiência em uma arma, armadura ou escudo, ou um idioma novo.' },
  ],
  constitutionNote:
    'Constituição: se o seu modificador de Constituição aumentar, some a diferença ao seu PV máximo, uma vez.',
  abilitiesIntro:
    'Todas são divinas e de magia. "Ataque divino" é d20 + modificador de Sabedoria contra a CA do alvo. No escalonamento, cada dado ou alvo extra custa 1 de Mana a mais, até Mana extra igual ao seu nível. Cada melhoria aumenta o custo em 1.',
  abilities: [
    {
      number: 1,
      name: 'Palavra de Cura',
      cost: '2 Mana',
      costFilter: '2',
      effect: 'Ação. Um aliado até perto cura 1d8 PV. Escalonamento: +1d8 por +1 de Mana.',
      upgradeCostNote: '+1 de Mana cada',
      knownByOtto: true,
      upgrades: [
        { name: 'Rápida', description: 'vira movimento.' },
        { name: 'Consolo', description: 'também recupera 1d4 de Sanidade e remove uma condição leve.' },
        {
          name: 'Coro',
          description: 'mais um aliado até perto também cura. Escalonamento: +1 alvo por +1 de Mana.',
        },
      ],
    },
    {
      number: 2,
      name: 'Drenar Vida',
      cost: '2 Mana',
      costFilter: '2',
      effect:
        'Ação. Ataque divino contra um inimigo adjacente: 1d6 de dano do elemento divino, e você cura o mesmo valor. Escalonamento: +1d6 por +1 de Mana.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Longo alcance', description: 'alcance até longe.' },
        { name: 'Definhar', description: 'o alvo fica lento.' },
        { name: 'Partilhar', description: 'a cura vai para um aliado até perto em vez de você.' },
      ],
    },
    {
      number: 3,
      name: 'Chama Sagrada (benigna) / Toque Profano (maligna)',
      cost: '3 Mana',
      costFilter: '3',
      effect:
        'Ação. Ataque divino contra um inimigo até longe: 1d8 de dano do elemento divino. Escalonamento: +1d8 por +1 de Mana.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        {
          name: 'Punir',
          description: 'dano dobrado contra mortos-vivos e demônios (benigna) ou contra criaturas do Bem (maligna).',
        },
        { name: 'Ofuscar', description: 'o alvo fica cego por 1 rodada.' },
        { name: 'Dupla', description: 'mais um alvo até longe. Escalonamento: +1 alvo por +1 de Mana.' },
      ],
    },
    {
      number: 4,
      name: 'Arma Abençoada (benigna) / Arma Profana (maligna)',
      cost: '2 Mana',
      costFilter: '2',
      effect: 'Ação. Sua arma ou a de um aliado adjacente causa +1d6 de dano do elemento divino por 10 rodadas.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Rápida', description: 'vira movimento.' },
        { name: 'Duradoura', description: 'dura 1 hora.' },
        {
          name: 'Duas armas',
          description: 'afeta mais uma arma adjacente. Escalonamento: +1 alvo por +1 de Mana.',
        },
      ],
    },
    {
      number: 5,
      name: 'Escudo da Fé',
      cost: '2 Mana',
      costFilter: '2',
      effect: 'Ação. Um aliado até perto (ou você) ganha +1 de CA por 10 rodadas.',
      upgradeCostNote: '+1 de Mana cada',
      knownByOtto: true,
      upgrades: [
        { name: 'Muralha', description: '+2 de CA em vez de +1.' },
        { name: 'Rápido', description: 'vira movimento.' },
        {
          name: 'Dois escudos',
          description: 'mais um aliado até perto. Escalonamento: +1 alvo por +1 de Mana.',
        },
      ],
    },
    {
      number: 6,
      name: 'Bênção (benigna) / Maldição (maligna)',
      cost: '3 Mana',
      costFilter: '3',
      effect:
        'Ação. Bênção: dois aliados até perto ganham +1 em ataques por 10 rodadas. Maldição: dois inimigos até perto fazem um teste de resistência (Sabedoria); quem falha sofre -1 em ataques por 10 rodadas.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Mais um', description: 'afeta mais um alvo. Escalonamento: +1 alvo por +1 de Mana.' },
        { name: 'Ampla', description: 'vale também para testes de resistência.' },
        { name: 'Rápida', description: 'vira movimento.' },
      ],
    },
    {
      number: 7,
      name: 'Expulsar Mortos-Vivos (benigna) / Comandar Mortos-Vivos (maligna)',
      cost: '4 Mana',
      costFilter: '4',
      effect:
        'Ação. Mortos-vivos numa área pequena ao seu redor fazem um teste de resistência (Sabedoria). Expulsar: quem falha fica amedrontado por 10 rodadas. Comandar: quem falha fica enfeitiçado por 10 rodadas e obedece ordens simples.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Ampla', description: 'área média.' },
        {
          name: 'Fogo divino',
          description:
            'também causa 2d6 de dano do elemento divino, metade se passar. Escalonamento: +1d6 por +1 de Mana.',
        },
        { name: 'Longa', description: 'dura 1 hora.' },
      ],
    },
    {
      number: 8,
      name: 'Santuário',
      cost: '3 Mana',
      costFilter: '3',
      effect:
        'Ação. Um aliado adjacente (ou você) fica protegido por 10 rodadas: quem tentar atacá-lo faz um teste de resistência (Sabedoria) ou escolhe outro alvo. O efeito acaba se o protegido atacar.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Reação', description: 'use como reação quando o aliado for atacado.' },
        { name: 'Distância', description: 'alcance até perto.' },
        { name: 'Firme', description: 'o efeito não acaba quando o protegido ataca.' },
      ],
    },
    {
      number: 9,
      name: 'Orientação',
      cost: '1 Mana',
      costFilter: '1',
      effect: 'Ação. Um aliado até perto ganha vantagem no próximo teste.',
      upgradeCostNote: '+1 de Mana cada',
      knownByOtto: true,
      upgrades: [
        { name: 'Reação', description: 'use como reação antes do teste.' },
        {
          name: 'Dois aliados',
          description: 'mais um aliado até perto. Escalonamento: +1 alvo por +1 de Mana.',
        },
        {
          name: 'Presságio',
          description: 'antes de uma decisão, pergunte ao Mestre se o caminho é bom ou ruim.',
        },
      ],
    },
    {
      number: 10,
      name: 'Luz Sagrada (benigna) / Véu de Trevas (maligna)',
      cost: '3 Mana',
      costFilter: '3',
      effect:
        'Ação. Luz Sagrada: um objeto ilumina até perto por 1 hora. Véu de Trevas: uma área pequena fica em escuridão mágica por 1 hora; você enxerga dentro dela.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Ampla', description: 'alcance da luz até longe, ou escuridão em área média.' },
        {
          name: 'Ofuscante / Sufocante',
          description: 'inimigos que entram fazem um teste de resistência (Constituição) ou ficam cegos por 1 rodada.',
        },
        { name: 'Rápida', description: 'vira movimento.' },
      ],
    },
    {
      number: 11,
      name: 'Restauração',
      cost: '2 Mana',
      costFilter: '2',
      effect: 'Ação. Uma criatura adjacente perde uma condição forte ou um veneno.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        {
          name: 'Quebrar maldição',
          description: 'também desfaz uma maldição ou uma petrificação, mesmo permanente.',
        },
        { name: 'Revigorar', description: 'também cura 1d6 PV. Escalonamento: +1d6 por +1 de Mana.' },
        { name: 'Descanso', description: 'também remove 1 ponto de exaustão.' },
      ],
    },
    {
      number: 12,
      name: 'Fé Inabalável',
      cost: 'Passiva',
      costFilter: 'passiva',
      effect:
        'Vantagem em testes de resistência contra ficar amedrontado ou enfeitiçado. Vale também contra o terror.',
      upgradeCostNote: 'sem custo extra',
      upgrades: [
        { name: 'Aura', description: 'aliados adjacentes também.' },
        { name: 'Mente de ferro', description: 'vantagem em testes contra perda de Sanidade.' },
        { name: 'Convicção', description: '+1 em testes de resistência de Sabedoria.' },
      ],
    },
    {
      number: 13,
      name: 'Cura em Massa',
      cost: '3 Mana',
      costFilter: '3',
      effect: 'Ação. Aliados numa área média ao seu redor curam 1d6 PV. Escalonamento: +1d6 por +1 de Mana.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Área grande', description: 'área grande em vez de média.' },
        { name: 'Rápida', description: 'vira movimento.' },
        { name: 'Purificar', description: 'também remove uma condição leve de cada aliado.' },
      ],
    },
    {
      number: 14,
      name: 'Proteção contra o Mal (benigna) / contra o Bem (maligna)',
      cost: '2 Mana',
      costFilter: '2',
      effect:
        'Ação. Um aliado adjacente (ou você), por 10 rodadas: criaturas do Mal (benigna) ou do Bem (maligna) têm desvantagem em ataques contra ele.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        {
          name: 'Mente blindada',
          description: 'essas criaturas também não podem amedrontá-lo nem enfeitiçá-lo.',
        },
        {
          name: 'Dois alvos',
          description: 'mais um aliado adjacente. Escalonamento: +1 alvo por +1 de Mana.',
        },
        { name: 'Duradoura', description: 'dura 1 hora.' },
      ],
    },
    {
      number: 15,
      name: 'Visão Verdadeira',
      cost: '3 Mana',
      costFilter: '3',
      effect: 'Ação. Por 10 rodadas, você vê criaturas invisíveis e através de ilusões.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Partilhar', description: 'um aliado adjacente também. Escalonamento: +1 alvo por +1 de Mana.' },
        { name: 'Duradoura', description: 'dura 1 hora.' },
        { name: 'Ler almas', description: 'você sabe a tendência das criaturas que vê.' },
      ],
    },
    {
      number: 16,
      name: 'Revivificar',
      cost: '5 Mana',
      costFilter: '5',
      effect:
        'Ação. Uma criatura adjacente que morreu há até 10 rodadas pode voltar à vida. Faça um teste de Sabedoria, CD 10 + 5 para cada tentativa anterior de reviver essa criatura (com sucesso ou não). Se passar, ela volta com 1 PV e 2 pontos de exaustão no total (no lugar da exaustão por ter caído a 0 PV). Se falhar, a Mana é gasta; você pode tentar de novo enquanto estiver dentro do prazo.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Mais tempo', description: 'morta há até 1 hora.' },
        { name: 'Vigor', description: 'volta com 2d6 PV. Escalonamento: +1d6 por +1 de Mana.' },
        { name: 'Sem marcas', description: 'ela volta sem nenhum ponto de exaustão.' },
      ],
    },
    {
      number: 17,
      name: 'Arma Espiritual',
      cost: '4 Mana',
      costFilter: '4',
      effect:
        'Ação. Crie uma arma espectral até perto por 10 rodadas. Ao criá-la e, depois, com um movimento a cada turno, ela faz um ataque divino contra um inimigo adjacente a ela: 1d8 de dano do elemento divino. Escalonamento: +1d8 por +1 de Mana.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Longo alcance', description: 'crie e mova a arma até longe.' },
        { name: 'Defensora', description: 'um aliado adjacente à arma ganha +1 de CA.' },
        { name: 'Duradoura', description: 'dura 1 hora.' },
      ],
    },
    {
      number: 18,
      name: 'Zona da Verdade',
      cost: '3 Mana',
      costFilter: '3',
      effect:
        'Ação. Uma área pequena até perto, por 10 rodadas. Quem estiver nela faz um teste de resistência (Sabedoria). Quem falha não consegue mentir.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Área média', description: 'área média em vez de pequena.' },
        { name: 'Duradoura', description: 'dura 1 hora.' },
        {
          name: 'Sentir mentiras',
          description: 'você sabe quando alguém mente na área, mesmo quem passou no teste.',
        },
      ],
    },
    {
      number: 19,
      name: 'Augúrio',
      cost: '2 Mana',
      costFilter: '2',
      effect:
        'Um turno de exploração. Faça uma pergunta de sim ou não à sua divindade sobre algo que vai acontecer nas próximas horas. O Mestre responde com sinceridade.',
      upgradeCostNote: '+1 de Mana cada',
      upgrades: [
        { name: 'Três perguntas', description: 'faça até três perguntas.' },
        { name: 'Visão', description: 'a resposta vem com uma imagem ou pista curta.' },
        { name: 'Rápido', description: 'leva 1 ação em vez de 1 turno de exploração.' },
      ],
    },
    {
      number: 20,
      name: 'Aura Divina',
      cost: 'Passiva',
      costFilter: 'passiva',
      effect: 'Aliados adjacentes a você ganham +1 em testes de resistência.',
      upgradeCostNote: 'sem custo extra',
      upgrades: [
        { name: 'Ampla', description: 'vale para aliados a até 2 casas.' },
        {
          name: 'Escudo elemental',
          description: 'você e esses aliados ganham resistência ao elemento oposto ao da sua divindade.',
        },
        { name: 'Coragem', description: 'você e esses aliados não podem ficar amedrontados.' },
      ],
    },
  ],
};
