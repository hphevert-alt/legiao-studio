import { FAMOUS_NAMES_BLOCKLIST } from '../data/seed';
import type {
  ApprovalChecklist,
  Channel,
  CoverBgKey,
  CoverData,
  PublishData,
  SceneItem,
  ScriptData,
  ShortDuration,
  TranslationItem,
  VideoFormat,
} from '../types';

export interface ThemeBlueprint {
  keywords: string[];
  hook2s: string;
  bodyPoints: { title: string; narration: string }[];
  cherryOnTop: string;
  anchorEn: string;
  anchorPt: string;
  coverLine1: string;
  coverLine2: string;
  coverSubtitle: string;
  coverBg: CoverBgKey;
  sceneVisualsEn: string[];
  seoTitlePt: string;
  pinnedQuestion: string;
  hashtags: string[];
}

const BLUEPRINTS: ThemeBlueprint[] = [
  {
    keywords: ['tesla parte 2', 'tesla'],
    hook2s: 'Em 1943, horas depois da morte do maior gênio da eletricidade, agentes entraram no quarto 3327 e levaram tudo.',
    bodyPoints: [
      {
        title: 'O quarto lacrado',
        narration:
          'Durante décadas, o inventor trabalhou em anotações sobre transmissão sem fio e ressonância eletromagnética. No instante em que ele fechou os olhos, o cofre virou prioridade de segurança nacional.',
      },
      {
        title: 'O que voltou nos relatórios',
        narration:
          'Baús inteiros foram catalogados às pressas. Anos depois, quando parte da papelada foi liberada, dezenas de pastas ainda apareciam faltando na numeração oficial.',
      },
      {
        title: 'O verdadeiro silêncio',
        narration:
          'Muitos acham que esconderam uma arma secreta. A verdade mais inquietante é outra: se energia pudesse ser transmitida sem medidor, quem controlaria a conta no fim do mês?',
      },
    ],
    cherryOnTop:
      'E o detalhe quase ninguém nota: o engenheiro encarregado de avaliar os papéis era tio de um futuro presidente — e disse em público que não havia nada útil, mesmo mantendo cópias trancadas por décadas.',
    anchorPt:
      'Homem europeu de meia-idade do início do século XX, cabelos escuros penteados para trás, bigode aparado, terno de lã chumbo com camisa branca de gola alta, laboratório de pedra com bancada de madeira escura e bobinas de cobre sob luz âmbar lateral.',
    anchorEn:
      'unnamed early 20th century European male inventor, slicked dark hair, trimmed mustache, dark charcoal wool suit over crisp white high-collar shirt, dimly lit stone laboratory with dark wood workbench, brass copper coils, glass vacuum tubes, warm amber tungsten side lighting and deep emerald shadows',
    coverLine1: 'OS ARQUIVOS',
    coverLine2: 'QUE SUMIRAM!',
    coverSubtitle: 'Tesla parte 2 · Depois de 1943',
    coverBg: 'tesla',
    sceneVisualsEn: [
      'standing beside a shadowed hotel desk piled with leather-bound technical notebooks and brass calipers, subtle dust motes in a single warm desk lamp beam',
      'examining a folded linen blueprint spread across the workbench, fingertips hovering over geometric coil diagrams, soft sparks reflecting on glass tubes in the background',
      'observing a glowing brass electromagnetic resonator humming on the wooden table while gauges quiver slightly in shallow depth of field',
      'closing a heavy iron clasp on a worn dark trunk filled with numbered paper folders, warm amber key light carving sharp shadows across the stone wall',
      'standing silently beside a tall arched window looking out into dark rain-slicked dusk, brass coil resting quietly on the bench behind him',
    ],
    seoTitlePt: 'Os Arquivos Desaparecidos de 1943: O Que Realmente Sumiu do Quarto 3327? (Parte 2)',
    pinnedQuestion: 'Você acha que esconderam uma tecnologia de energia ou foi só medo de perder o controle das contas? Comente abaixo.',
    hashtags: ['#MisteriosDaHistoria', '#Ciencia', '#Inventores', '#Energia', '#LegiaoOficial', '#Shorts'],
  },
  {
    keywords: ['grebennikov'],
    hook2s: 'Um entomologista russo olhou a asa de um besouro no microscópio — e disse ter encontrado um campo invisível.',
    bodyPoints: [
      {
        title: 'O efeito de cavidade',
        narration:
          'Ele não começou falando de máquinas impossíveis. Tudo nasceu estudando ninhos de abelhas e a geometria repetida das estruturas naturais em escala microscópica.',
      },
      {
        title: 'A sensação sobre a bancada',
        narration:
          'Ao empilhar placas de quitina com padrões específicos, ele relatou queda de temperatura, zumbido sutil e uma pressão física estranha na palma da mão.',
      },
      {
        title: 'Por que a discussão voltou',
        narration:
          'Hoje a ciência investiga metamateriais e superfícies estruturadas capazes de manipular ondas acústicas e eletromagnéticas com geometria pura.',
      },
    ],
    cherryOnTop:
      'O que mantém esse caso vivo não é fantasia: é a pergunta que continua aberta nos laboratórios modernos — o que a natureza resolveu em milhões de anos que a gente ainda está tentando copiar?',
    anchorPt:
      'Pesquisador sênior de cabelos grisalhos curtos, óculos redondos de aro fino, jaleco escuro de campo sobre camisa bege, bancada de madeira com microscópio de latão antigo e lâminas de vidro sob luz verde-esmeralda suave e abajur dourado.',
    anchorEn:
      'unnamed late 20th century naturalist researcher, short graying hair, thin round eyeglasses, dark olive utility jacket over beige shirt, wooden field laboratory desk with vintage brass microscope, glass specimen slides, warm gold lamp and deep emerald ambient shadows',
    coverLine1: 'A ASA QUE',
    coverLine2: 'DESAFIA A FÍSICA',
    coverSubtitle: 'Efeito de cavidade · Parte 2',
    coverBg: 'tesla',
    sceneVisualsEn: [
      'leaning over a vintage brass microscope inspecting tiny iridescent geometric wing shells resting on a glass slide',
      'steadying a hand slightly above stacked hexagonal cellular grids on the wooden table, dust motes drifting subtly in a golden light beam',
      'checking a handwritten botanical notebook filled with fine ink sketches of repeating micro-cavities and wave lines',
      'adjusting the brass focus knob while emerald-tinted shadows stretch slowly across shelves of glass jars behind him',
      'pausing thoughtfully looking toward the shadowed specimen shelf beside the softly glowing desk lamp',
    ],
    seoTitlePt: 'O Efeito de Cavidade: O Que o Pesquisador Viu na Asa do Besouro? (Parte 2)',
    pinnedQuestion: 'A geometria da natureza ainda guarda segredos que a engenharia não copiou? Qual sua opinião?',
    hashtags: ['#Misterios', '#Natureza', '#Fisica', '#Ciencia', '#LegiaoOficial', '#Shorts'],
  },
  {
    keywords: ['santos dumont', 'dumont'],
    hook2s: 'O homem que tirou o mundo do chão recusou ganhar um centavo de patente — e poucos entendem o porquê.',
    bodyPoints: [
      {
        title: 'O relógio no pulso',
        narration:
          'Antes mesmo do voo oficial de 1906, ele precisou consultar o tempo sem tirar as mãos dos comandos. Da necessidade prática no ar nasceu um objeto que o mundo inteiro usa até hoje.',
      },
      {
        title: 'Projetos abertos para todos',
        narration:
          'Enquanto rivais trancavam protótipos em hangares fechados com advogados, ele publicava os desenhos técnicos inteiros para qualquer oficina copiar e melhorar.',
      },
      {
        title: 'A dor de ver o céu mudar',
        narration:
          'Quando o avião virou ferramenta de guerra, o mesmo engenheiro que sonhava em aproximar nações sentiu o peso de ver sua obra usada para destruir.',
      },
    ],
    cherryOnTop:
      'Ele não disputou apenas quem decolava primeiro: ele entregou o projeto sem tranca, sem segredo e sem cobrar pedágio da humanidade.',
    anchorPt:
      'Engenheiro brasileiro elegante do início do século XX, bigode fino clássico, chapéu de feltro escuro apoiado na mesa, terno escuro com colete cinza e relógio de pulso de couro, oficina de madeira e lona com plantas aeronáuticas.',
    anchorEn:
      'unnamed early 20th century South American aviation pioneer, slim classic mustache, tailored dark suit with gray waistcoat and leather wristwatch, sunlit-to-dusk timber hangar workshop with canvas wing ribs, brass instruments, rolled blueprints, subtle emerald shadows and warm tungsten light',
    coverLine1: 'ELE RECUSOU',
    coverLine2: 'FICAR BILIONÁRIO',
    coverSubtitle: 'A escolha que mudou a aviação',
    coverBg: 'studio',
    sceneVisualsEn: [
      'glancing down at a simple leather-strap wristwatch beside rolled linen aircraft blueprints on a heavy timber workbench',
      'running fingers gently along a taut bamboo and cream canvas wing frame inside a quiet vintage wooden hangar',
      'signing an open technical drawing book with a brass fountain pen, leaving every measurement clearly visible under warm lamp light',
      'looking sideways through wide wooden hangar doors toward twilight clouds catching faint gold horizon light',
      'placing a small brass compass calmly atop the open drawings as the workshop dims into deep emerald dusk',
    ],
    seoTitlePt: 'Por Que Ele Nunca Patenteou Suas Invenções? A Verdadeira História da Aviação',
    pinnedQuestion: 'Você teria coragem de liberar sua maior criação de graça para o mundo? Deixa sua visão nos comentários.',
    hashtags: ['#SantosDumont', '#HistoriaDoBrasil', '#Inventores', '#Aviacao', '#LegiaoOficial', '#Shorts'],
  },
  {
    keywords: ['antikythera', 'anticítera', 'anticitera'],
    hook2s: 'Mergulhadores acharam uma pedra enferrujada no mar em 1901 — e dentro dela havia engrenagens impossíveis para a época.',
    bodyPoints: [
      {
        title: 'O naufrágio esquecido',
        narration:
          'Por meses a peça ficou parada em um museu entre estátuas de bronze, até rachar e revelar dentes de metal cortados com precisão matemática.',
      },
      {
        title: 'Um computador de 2 mil anos',
        narration:
          'Com tomografias modernas, pesquisadores descobriram mais de trinta engrenagens acopladas capazes de prever eclipses, fases da lua e ciclos inteiros do calendário astronômico.',
      },
      {
        title: 'A pergunta sem resposta',
        narration:
          'Um mecanismo complexo assim não nasce na primeira tentativa. Se ele existiu há dois mil anos, onde foram parar todos os modelos anteriores?',
      },
    ],
    cherryOnTop:
      'Depois dele, a humanidade só voltou a fabricar algo com esse nível de engenharia mecânica mais de mil anos depois — como se alguém tivesse desligado a luz do conhecimento por séculos.',
    anchorPt:
      'Arqueólogo contemporâneo de cabelos castanhos escuros, camisa de linho verde-oliva com mangas dobradas, sala de arquivo escura com lupa iluminada, mesa de carvalho e réplica de engrenagem antiga de bronze oxidado.',
    anchorEn:
      'unnamed modern marine archaeologist, dark hair, olive linen shirt with rolled sleeves, quiet dark museum archive table with warm tungsten magnifying lamp, oxidized bronze ancient gear fragments, technical diagrams, deep emerald shadows',
    coverLine1: 'ENGENHARIA',
    coverLine2: 'IMPOSSÍVEL?',
    coverSubtitle: 'O mecanismo de 2.000 anos',
    coverBg: 'studio',
    sceneVisualsEn: [
      'tilting a corroded bronze gear fragment beneath a warm illuminated magnifying glass on a dark museum archive table',
      'tracing concentric circular diagrams on dark parchment beside precisely aligned brass replica teeth',
      'examining an X-ray backlit plate displaying hidden overlapping ancient gear rings inside a stone-like casing',
      'turning a small bronze hand-crank on a cutaway reconstruction wheel as delicate gears interlock smoothly',
      'looking sideways toward the dim glass display cabinet holding the shadowed antique mechanism',
    ],
    seoTitlePt: 'O Computador de Bronze de 2.000 Anos Que Não Deveria Existir',
    pinnedQuestion: 'Quanto conhecimento antigo a humanidade já perdeu em naufrágios e incêndios? Comente o que você acha.',
    hashtags: ['#Antikythera', '#MisteriosAntigos', '#Arqueologia', '#Historia', '#LegiaoOficial'],
  },
  {
    keywords: ['turing'],
    hook2s: 'Antes mesmo de existir computador em casa, um matemático resolveu um código considerado impossível com papel e lógica.',
    bodyPoints: [
      {
        title: 'A corrida contra o relógio',
        narration:
          'Durante um dos momentos mais tensos do século XX, mensagens criptografadas mudavam de chave todos os dias. Nenhuma equipe humana venceria aquilo só no cálculo manual.',
      },
      {
        title: 'A máquina que mudava as regras',
        narration:
          'Em vez de construir um equipamento para uma única tarefa, ele concebeu a ideia de um dispositivo capaz de ler instruções — o embrião direto do celular que está na sua mão.',
      },
      {
        title: 'A pergunta final sobre pensar',
        narration:
          'Em 1950 ele escreveu um artigo curto perguntando: máquinas podem pensar? Mais de setenta anos depois, essa dúvida virou o centro do mundo moderno.',
      },
    ],
    cherryOnTop:
      'O trabalho que encurtou uma guerra mundial ficou guardado em segredo por décadas — e o mundo usou a invenção dele todos os dias antes mesmo de conhecer a dimensão real da história.',
    anchorPt:
      'Matemático britânico jovem-adulto dos anos 1940, cabelo castanho levemente desalinhado, paletó de tweed escuro sobre suéter verde-musgo, sala silenciosa com lousa de giz, folhas quadriculadas e rotores metálicos de cifra.',
    anchorEn:
      'unnamed 1940s British mathematician, slightly tousled brown hair, dark tweed jacket over moss green wool sweater, quiet vintage study room with slate chalkboard formulas, graph paper, brass cipher rotors, warm desk lamp and deep shadow contrast',
    coverLine1: 'A MENTE QUE',
    coverLine2: 'CRIOU A IA',
    coverSubtitle: 'E ficou em segredo por décadas',
    coverBg: 'obsidian',
    sceneVisualsEn: [
      'writing short logical symbols with white chalk across a dark slate board in a quiet 1940s study room',
      'adjusting small notched brass rotating disks arranged on a dark oak desk beside neatly punched paper strips',
      'scanning columns of coded letters under a low green-glass banker lamp, intense calm focus in his eyes',
      'feeding a narrow perforated paper tape gently between two matte steel rollers of an electromechanical cabinet',
      'sitting in profile beside the silent ticking machine as late afternoon shadows lengthen across the desk',
    ],
    seoTitlePt: 'A Máquina de Papel Que Criou a Era da Inteligência Artificial',
    pinnedQuestion: 'Na sua opinião, uma máquina algum dia pensa de verdade ou apenas imita bem? Quero ler seu comentário.',
    hashtags: ['#Tecnologia', '#InteligenciaArtificial', '#Historia', '#Ciencia', '#LegiaoOficial', '#Shorts'],
  },
  {
    keywords: ['marie curie', 'curie'],
    hook2s: 'Até hoje você não pode abrir os cadernos dessa cientista sem assinar um termo de risco e usar proteção.',
    bodyPoints: [
      {
        title: 'O brilho no escuro',
        narration:
          'Num galpão simples e sem conforto, duas pessoas separaram toneladas de minério à mão para isolar uma fração minúscula de um elemento que ninguém entendia.',
      },
      {
        title: 'O preço invisível',
        narration:
          'Naquela época não havia alerta de segurança nem blindagem adequada. Ela carregava frascos luminosos no bolso achando que era apenas um fenômeno belo.',
      },
      {
        title: 'Um marco inédito',
        narration:
          'A descoberta mudou para sempre o diagnóstico médico e abriu uma nova era da física — mas deixou uma assinatura radioativa de mais de mil e quinhentos anos.',
      },
    ],
    cherryOnTop:
      'Os cadernos de laboratório continuam trancados em caixas forradas de chumbo — prova física de que o preço da descoberta dura muito mais que uma vida inteira.',
    anchorPt:
      'Cientista europeia determinada do início do século XX, cabelos castanhos presos em coque baixo, vestido escuro simples de laboratório com avental de tecido grosso, galpão histórico com vidraria, caderno encadernado e brilho âmbar-esmeralda sutil em um frasco.',
    anchorEn:
      'unnamed early 20th century European female physicist, dark hair pinned in a low bun, simple dark laboratory dress with heavy cloth apron, rustic timber brick workshop with antique glass flasks, leather lab notebook, subtle warm emerald-gold luminescence reflecting dimly on tabletop',
    coverLine1: 'O CADERNO',
    coverLine2: 'RADIOATIVO!',
    coverSubtitle: 'Marie Curie · Caixas de chumbo',
    coverBg: 'tesla',
    sceneVisualsEn: [
      'inspecting a small glass vial resting inside a shadowed wooden rack while faint greenish-gold light glows across old glassware',
      'turning the yellowed page of a thick clothbound laboratory notebook with ink annotations and measured numbers',
      'measuring mineral powder carefully on an antique brass balance scale inside a drafty stone workshop',
      'gently closing a heavy dark lead-lined archive box over the aged paper notebook under dim overhead light',
      'standing sideways near a tall dusty workshop window looking quietly toward the glowing tabletop behind',
    ],
    seoTitlePt: 'Por Que Estes Cadernos Ainda Ficam Trancados em Caixas de Chumbo?',
    pinnedQuestion: 'Qual descoberta científica mudou mais o mundo moderno na sua opinião? Deixe aqui embaixo.',
    hashtags: ['#Ciencia', '#Historia', '#Fisica', '#Curiosidades', '#LegiaoOficial', '#Shorts'],
  },
  {
    keywords: ['edison x tesla', 'edison'],
    hook2s: 'A tomada da sua parede foi decidida em uma guerra suja de dinheiro, medo e patentes no século passado.',
    bodyPoints: [
      {
        title: 'Duas visões de mundo',
        narration:
          'De um lado, o empresário que defendia corrente contínua e precisava de usinas a cada poucos quarteirões. Do outro, o inventor que acreditava em corrente alternada viajando por quilômetros.',
      },
      {
        title: 'A batalha pela opinião pública',
        narration:
          'Em vez de ficar só no laboratório, a disputa foi parar nos jornais e em demonstrações públicas feitas para assustar a população e travar contratos.',
      },
      {
        title: 'A virada na feira mundial',
        narration:
          'Quando centenas de milhares de lâmpadas se acenderam de uma só vez com custo muito menor, o mercado finalmente se rendeu à engenharia.',
      },
    ],
    cherryOnTop:
      'Um venceu a batalha dos negócios e virou sinônimo de fábrica. O outro venceu a física — e acendeu as cidades inteiras até hoje.',
    anchorPt:
      'Engenheiro europeu do fim do século XIX de terno escuro com colete, observando dois painéis elétricos diferentes em um salão industrial de tijolos escuros com filamentos âmbar e arcos sutis em contraste esmeralda.',
    anchorEn:
      'unnamed late 19th century electrical engineer in dark three-piece wool suit inside an atmospheric brick power hall, comparing copper switchgear and warm tungsten filament bulbs beside tall alternating current transformer coils, deep emerald shadows',
    coverLine1: 'GUERRA DAS',
    coverLine2: 'CORRENTES',
    coverSubtitle: 'Quem realmente venceu?',
    coverBg: 'tesla',
    sceneVisualsEn: [
      'observing two contrasting glowing glass bulbs on a dark copper switchboard inside a brick industrial power hall',
      'examining thick black telegraph cables and printed broadsheet diagrams spread over a dark mahogany desk',
      'adjusting a heavy brass knife-switch as rows of warm tungsten lamps gradually brighten in the deep background',
      'walking slowly sideways along a tall steel transformer aisle humming quietly in low emerald-gold shadows',
      'pausing beside an illuminated iron grid overlooking a glowing evening cityscape below',
    ],
    seoTitlePt: 'A Guerra das Correntes: Como Decidiram a Energia Que Chega na Sua Casa',
    pinnedQuestion: 'Visão de negócio ou genialidade técnica: o que pesa mais para mudar o mundo?',
    hashtags: ['#Energia', '#Historia', '#Inventores', '#Ciencia', '#LegiaoOficial'],
  },
  {
    keywords: ['dobra', 'espaço-tempo', 'alcubierre', 'warp'],
    hook2s: 'Você não precisa quebrar a velocidade da luz para cruzar a galáxia — a física encontrou uma brecha.',
    bodyPoints: [
      {
        title: 'O limite que parece uma parede',
        narration:
          'Nada com massa consegue acelerar através do espaço mais rápido que a luz. Esse limite parecia encerrar qualquer sonho interestelar.',
      },
      {
        title: 'Encolher o caminho em vez de correr',
        narration:
          'Em 1994 um físico propôs uma equação ousada: criar uma bolha onde o próprio espaço se comprime à frente da nave e se expande atrás dela.',
      },
      {
        title: 'O obstáculo real hoje',
        narration:
          'O papel aceita a geometria. O desafio brutal continua sendo a energia exótica e a estabilidade necessária para manter essa bolha aberta sem desmoronar.',
      },
    ],
    cherryOnTop:
      'O mais impressionante é que a matemática original nem precisava de ficção — só esperava uma engenharia energética que ainda pode levar décadas, mas já saiu do zero.',
    anchorPt:
      'Físico teórico moderno em sala escura minimalista com projeção sutil de grade gravitacional dourada e esmeralda, jaleco escuro discreto sobre camisa preta, mesa de alumínio escovado com anotações matemáticas.',
    anchorEn:
      'unnamed modern theoretical physicist in matte dark shirt inside a shadowed research room, subtle gold and deep emerald curved spacetime torus geometry reflected on glass panel, realistic documentary astrophotography lighting, moody contrast',
    coverLine1: 'ATALHO NO',
    coverLine2: 'ESPAÇO-TEMPO',
    coverSubtitle: 'A brecha que a física aceitou',
    coverBg: 'warp',
    sceneVisualsEn: [
      'observing a subtle glowing geometric grid bending gently around a dark metallic ring projected on laboratory glass',
      'sketching a smooth wave equation on dark translucent paper illuminated from the side by a warm amber lamp',
      'viewing a sleek brushed titanium torus vessel suspended quietly across a dark curved starfield frame',
      'adjusting a precision dial as parallel light lines bend softly forward and expand behind the silent vessel model',
      'standing in profile looking at the calm deep-space projection fading into obsidian shadow',
    ],
    seoTitlePt: 'Máquina de Dobra: A Brecha Matemática Que Contorna a Velocidade da Luz',
    pinnedQuestion: 'Você acha que veremos um teste real de dobra espacial ainda neste século? Comenta aí.',
    hashtags: ['#Fisica', '#EspacoTempo', '#Ciencia', '#Astronomia', '#LegiaoOficial', '#Shorts'],
  },
  {
    keywords: ['brasil tem saída', 'brasil', 'política', 'bolso', 'família'],
    hook2s: 'Quando a conta do mercado sobe e o salário não acompanha, muita gente pensa em desistir — mas o jogo ainda não acabou.',
    bodyPoints: [
      {
        title: 'O que pesa no bolso real',
        narration:
          'Quem acorda cedo para sustentar a família sente na pele cada imposto escondido, cada fila longa e cada promessa que nunca vira comida na mesa.',
      },
      {
        title: 'A força que nunca parou',
        narration:
          'O Brasil não depende de milagre vindo de fora. A saída sempre começou onde ninguém olha: no trabalhador honesto, no pequeno empreendedor e na família que protege seus filhos.',
      },
      {
        title: 'O primeiro passo concreto',
        narration:
          'Informação clara vence desespero. Quando a gente entende para onde vai cada real do imposto e cobra resultado com firmeza, a conversa deixa de ser torcida e vira futuro.',
      },
    ],
    cherryOnTop:
      'Esperança de verdade não é cruzar os braços esperando salvação: é gente comum unida, acordada e decidida a construir um país que cabe no bolso de quem trabalha.',
    anchorPt:
      'Apresentador brasileiro comum e respeitoso em varanda urbana no crepúsculo dourado com a cidade iluminada ao fundo, camisa polo verde-escuro discreta, câmera lateral cinematográfica sem encarar a lente.',
    anchorEn:
      'unnamed ordinary Brazilian father in dark emerald polo shirt standing in profile on a dusk urban balcony overlooking glowing golden city avenues transitioning into deep emerald night sky, dignified documentary realism, soft wind, no direct eye contact with camera',
    coverLine1: 'BRASIL',
    coverLine2: 'TEM SAÍDA',
    coverSubtitle: 'Estreia segunda 28/12 · 18h',
    coverBg: 'brasil',
    sceneVisualsEn: [
      'standing in profile overlooking glowing golden metropolitan avenues at twilight from a quiet concrete balcony',
      'a close lateral shot of hands gently organizing simple household paper bills beside a warm ceramic coffee cup on a wooden kitchen table',
      'early morning Brazilian street market vendors opening stalls under warm amber sunrise light with deep emerald shadows',
      'a quiet family dinner table lit by a warm pendant lamp, silhouette of parents listening attentively to their children',
      'wide sweeping evening skyline glowing warmly under a deep emerald night sky with steady hopeful light',
    ],
    seoTitlePt: 'Brasil Tem Saída: O Que Ninguém Fala Sobre o Seu Bolso e a Sua Família',
    pinnedQuestion: 'O que mais tem pesado no bolso da sua família hoje? Escreve aqui nos comentários.',
    hashtags: ['#BrasilTemSaida', '#BolsoDaFamilia', '#Brasil', '#Familia', '#LegiaoOficial', '#Reels'],
  },
];

export function matchBlueprint(theme: string, channel: Channel): ThemeBlueprint {
  const lower = theme.toLowerCase();
  const found = BLUEPRINTS.find((bp) => bp.keywords.some((kw) => lower.includes(kw)));
  if (found) return found;

  if (channel === 'instagram') {
    return {
      keywords: [],
      hook2s: `Quase ninguém está fazendo essa conta sobre "${theme}" — mas é o seu bolso que sente o impacto primeiro.`,
      bodyPoints: [
        {
          title: 'O impacto direto',
          narration: `Quando o assunto é ${theme}, o debate costuma virar barulho e briga. Mas no dia a dia da família brasileira, a pergunta é simples: quem paga essa conta no fim do mês?`,
        },
        {
          title: 'O que está escondido nos números',
          narration:
            'Entre anúncios bonitos e manchetes rápidas, os detalhes que realmente mudam a vida de quem trabalha passam despercebidos pela maioria das pessoas.',
        },
        {
          title: 'O caminho prático',
          narration:
            'Entender o básico, acompanhar com calma e cobrar resultado direto é o que protege sua casa e o futuro dos seus filhos.',
        },
      ],
      cherryOnTop:
        'A maior mudança nunca começa lá em cima: começa quando quem trabalha decide parar de engolir resposta pronta e passa a exigir conta clara.',
      anchorPt:
        'Cidadão brasileiro comum de meia-idade, camisa verde-escuro simples, mesa de madeira de cozinha ou varanda urbana ao entardecer com iluminação dourada quente e sombras escuras.',
      anchorEn:
        'unnamed everyday Brazilian adult wearing dark emerald casual shirt in a warm dusk urban kitchen overlooking golden city lights, authentic documentary film lighting, subtle depth of field',
      coverLine1: theme.toUpperCase().slice(0, 16) || 'ATENÇÃO',
      coverLine2: 'NA SUA CONTA',
      coverSubtitle: 'O que pesa no bolso da família',
      coverBg: 'brasil',
      sceneVisualsEn: [
        'standing in profile near a dusk balcony looking out over warm golden city avenues',
        'examining folded household bills and a simple notebook on a timber table lit by a warm amber lamp',
        'walking along a quiet early-evening neighborhood street with golden shop lights casting soft shadows',
        'pausing calmly beside a kitchen window in deep emerald twilight with warm interior glow',
        'wide steady lateral shot of a glowing Brazilian city skyline settling calmly into night',
      ],
      seoTitlePt: `${theme}: O Que Isso Muda no Bolso da Sua Família?`,
      pinnedQuestion: `Como "${theme}" tem afetado sua rotina hoje? Deixe seu relato com respeito nos comentários.`,
      hashtags: ['#Brasil', '#BolsoDaFamilia', '#Familia', '#LegiaoOficial', '#Reels'],
    };
  }

  return {
    keywords: [],
    hook2s: `Existe um detalhe pouco contado sobre "${theme}" que muda tudo o que você aprendeu até hoje.`,
    bodyPoints: [
      {
        title: 'A pergunta inicial',
        narration: `Quando você pesquisa sobre ${theme}, a versão resumida parece simples demais. Mas basta olhar os registros originais para perceber que faltava uma peça.`,
      },
      {
        title: 'A peça que sumiu',
        narration:
          'Entre experimentos incompletos, disputas de interesse e arquivos guardados por décadas, a história real ficou escondida longe dos livros comuns.',
      },
      {
        title: 'O que isso significa hoje',
        narration:
          'Revisitar esse caso com olhar crítico revela como a ciência, a tecnologia e a ambição humana sempre andaram lado a lado.',
      },
    ],
    cherryOnTop:
      'E o mais curioso não é o que aconteceu no passado: é perceber que exatamente essa mesma dúvida continua sem resposta nos laboratórios modernos.',
    anchorPt:
      'Pesquisador de documentário sem nome famoso, roupa escura atemporal de lã, bancada de madeira com instrumentos de latão, documentos antigos e iluminação dourada lateral sobre fundo verde-esmeralda profundo.',
    anchorEn:
      'unnamed historical researcher wearing timeless dark charcoal wool coat, dimly lit archive room with oak desk, vintage brass instruments, weathered notebooks, warm golden tungsten side light and deep emerald shadows',
    coverLine1: 'O MISTÉRIO DE',
    coverLine2: (theme.split(' ').slice(0, 2).join(' ') || 'REVELADO').toUpperCase(),
    coverSubtitle: 'O detalhe que ninguém te contou',
    coverBg: 'tesla',
    sceneVisualsEn: [
      'inspecting weathered archival pages spread across a shadowed wooden workbench under a single warm tungsten beam',
      'examining a vintage brass scientific instrument with intense restrained focus from a clean side profile',
      'slowly tracing lines on an aged technical diagram beside dark shelves of glass jars and bound journals',
      'closing a dark linen folder gently as golden dust motes drift across deep emerald shadows',
      'pausing silently in profile beside a tall arched window opening onto dim twilight',
    ],
    seoTitlePt: `${theme}: O Detalhe Escondido Que Quase Ninguém Nota`,
    pinnedQuestion: `Você já conhecia esse lado de "${theme}"? Comente qual mistério quer ver na próxima parte.`,
    hashtags: ['#Misterios', '#Tecnologia', '#Ciencia', '#Historia', '#LegiaoOficial', '#Shorts'],
  };
}

export function getCtaText(channel: Channel): string {
  if (channel === 'youtube') {
    return 'Se esse mistério abriu sua mente, inscreva-se agora no Legião Oficial para não perder a próxima parte.';
  }
  return 'Segue e compartilhe para mais conteúdos como este.';
}

export function generateLocalScript(
  theme: string,
  channel: Channel,
  format: VideoFormat,
  shortDuration: ShortDuration
): ScriptData {
  const bp = matchBlueprint(theme, channel);
  const cta = getCtaText(channel);

  if (format === 'long') {
    return {
      source: 'local',
      hook2s: bp.hook2s,
      voiceDirection:
        'Narração masculina pt-BR, tom documental grave e próximo, ritmo 1.20x nos cortes e 1 pausa seca antes de cada virada de capítulo. Sem exagerar na entonação.',
      bodySections: [
        {
          id: 'cap-1',
          timecode: '00:00 – 01:10',
          title: 'Capítulo 1 · Abertura e pergunta central',
          narration: `${bp.hook2s} Nos próximos minutos você vai ver as provas, o contexto escondido e o detalhe final que explica por que esse tema ainda intriga tanta gente.`,
        },
        {
          id: 'cap-2',
          timecode: '01:10 – 03:00',
          title: `Capítulo 2 · ${bp.bodyPoints[0].title}`,
          narration: bp.bodyPoints[0].narration + ' Aqui a narrativa ganha fôlego: mostrar o ambiente original, as limitações da época e a motivação humana por trás do registro.',
        },
        {
          id: 'cap-3',
          timecode: '03:00 – 05:15',
          title: `Capítulo 3 · ${bp.bodyPoints[1].title}`,
          narration: bp.bodyPoints[1].narration + ' Vale reforçar datas verificáveis e separar claramente fato documentado de hipótese aberta — isso constrói confiança com quem assiste até o fim.',
        },
        {
          id: 'cap-4',
          timecode: '05:15 – 07:30',
          title: `Capítulo 4 · ${bp.bodyPoints[2].title}`,
          narration: bp.bodyPoints[2].narration + ' Conecte o passado ao impacto real de hoje para manter retenção alta na metade final do vídeo.',
        },
        {
          id: 'cap-5',
          timecode: '07:30 – 08:45',
          title: 'Capítulo 5 · Síntese e ponte para a revelação',
          narration: 'Juntando todas as peças sobre a mesa, uma pergunta fica impossível de ignorar — e a resposta mora no último detalhe que quase sempre cortam do resumo.',
        },
      ],
      cherryOnTop: bp.cherryOnTop,
      cta,
    };
  }

  const is3Min = format === 'short' && shortDuration === '3min';

  return {
    source: 'local',
    hook2s: bp.hook2s,
    voiceDirection:
      'Narração masculina pt-BR, ritmo firme 1.25x com exatamente 1 pausa dramática de 0,6s antes da cereja do bolo. Áudio tratado no Muse fora do app.',
    bodySections: [
      {
        id: 'sec-1',
        timecode: is3Min ? '00:02 – 00:45' : '00:02 – 00:18',
        title: bp.bodyPoints[0].title,
        narration: bp.bodyPoints[0].narration,
      },
      {
        id: 'sec-2',
        timecode: is3Min ? '00:45 – 01:40' : '00:18 – 00:34',
        title: bp.bodyPoints[1].title,
        narration: bp.bodyPoints[1].narration,
      },
      {
        id: 'sec-3',
        timecode: is3Min ? '01:40 – 02:28' : '00:34 – 00:48',
        title: bp.bodyPoints[2].title,
        narration: bp.bodyPoints[2].narration,
      },
    ],
    cherryOnTop: bp.cherryOnTop,
    cta,
  };
}

export function sanitizeFamousNames(text: string): string {
  let clean = text;
  const sorted = [...FAMOUS_NAMES_BLOCKLIST].sort((a, b) => b.length - a.length);
  for (const name of sorted) {
    const regex = new RegExp(`\\b${name.replace(/\s+/g, '\\s+')}\\b`, 'gi');
    clean = clean.replace(regex, 'unnamed inventor');
  }
  return clean;
}

export function findFamousNames(text: string): string[] {
  const lower = text.toLowerCase();
  const hits: string[] = [];
  for (const name of FAMOUS_NAMES_BLOCKLIST) {
    const regex = new RegExp(`\\b${name.replace(/\s+/g, '\\s+')}\\b`, 'i');
    if (regex.test(lower)) {
      hits.push(name);
    }
  }
  return Array.from(new Set(hits));
}

export function generateLocalScenes(
  theme: string,
  channel: Channel,
  format: VideoFormat,
  shortDuration: ShortDuration,
  script: ScriptData | null,
  creditsPerScene: number
): { characterAnchor: string; scenes: SceneItem[] } {
  const bp = matchBlueprint(theme, channel);
  const aspect = format === 'long' ? '16:9 horizontal widescreen' : '9:16 vertical frame';
  const sceneCount = format === 'long' ? 5 : shortDuration === '3min' ? 5 : 5;

  const lines: { label: string; timecode: string; emotion: string; pauseCue: string; voiceLine: string }[] = [
    {
      label: 'Cena 1 · Gancho 2s',
      timecode: '00:00 – 00:06',
      emotion: 'Tensão contida e curiosidade silenciosa',
      pauseCue: 'Sem pausa inicial — ataque imediato',
      voiceLine: script?.hook2s || bp.hook2s,
    },
    {
      label: 'Cena 2 · Contexto',
      timecode: format === 'long' ? '00:06 – 02:10' : '00:06 – 00:19',
      emotion: 'Foco analítico nos olhos',
      pauseCue: 'Ritmo constante 1.25x',
      voiceLine: script?.bodySections[0]?.narration || bp.bodyPoints[0].narration,
    },
    {
      label: 'Cena 3 · Evidência',
      timecode: format === 'long' ? '02:10 – 04:40' : '00:19 – 00:34',
      emotion: 'Gravidade calma, sobrancelha neutra',
      pauseCue: 'Ritmo constante 1.25x',
      voiceLine: script?.bodySections[1]?.narration || bp.bodyPoints[1].narration,
    },
    {
      label: 'Cena 4 · Virada',
      timecode: format === 'long' ? '04:40 – 07:10' : '00:34 – 00:48',
      emotion: 'Inquietação sutil sem arregalar os olhos',
      pauseCue: '1 pausa dramática de 0,6s antes da frase final',
      voiceLine: script?.cherryOnTop || bp.cherryOnTop,
    },
    {
      label: 'Cena 5 · Fechamento & CTA',
      timecode: format === 'long' ? '07:10 – 08:45' : '00:48 – 00:60',
      emotion: 'Serenidade firme e convicção',
      pauseCue: 'Ritmo 1.25x encerrando limpo',
      voiceLine: script?.cta || getCtaText(channel),
    },
  ];

  const scenes: SceneItem[] = lines.slice(0, sceneCount).map((line, i) => {
    const visual = sanitizeFamousNames(bp.sceneVisualsEn[i] || bp.sceneVisualsEn[0]);
    const continuityClause =
      i === 0
        ? 'Opening establishing frame anchoring character face, clothing, props, and lighting for all subsequent scenes.'
        : `CRITICAL CONTINUITY: Begin directly from the EXACT last frame of Scene ${i} (same face, same clothing, same room, same props, identical lighting).`;

    const prompt = [
      `[${aspect}, cinematic documentary realism, Leica 35mm film grain, obsidian shadows with deep emerald and warm gold accents]`,
      `SUBJECT (NO famous real-person names): ${sanitizeFamousNames(bp.anchorEn)}.`,
      `ACTION: ${visual}.`,
      continuityClause,
      `CAMERA: Subtle slow lateral dolly/pan movement only (steady horizon, no sudden zooms, no whip pans).`,
      `GAZE & EXPRESSION: Character NEVER looks at the camera lens — profile or three-quarter gaze directed strictly toward the object or horizon. Restrained emotion conveyed only in the eyes, NO wide-eyed staring, NO exaggerated facial expressions.`,
      `VOICEOVER (pt-BR male narration): Tone follows "${line.emotion}", pace 1.25x with exactly 1 dramatic pause (${line.pauseCue}).`,
      `NEGATIVE: No direct eye contact with camera, no cartoon look, no text overlays, no watermarks, no neon magenta/cyan, no morphing clothes or faces.`,
    ].join(' ');

    return {
      id: `scene-${i + 1}-${Date.now()}`,
      index: i + 1,
      label: line.label,
      timecode: line.timecode,
      emotion: line.emotion,
      pauseCue: line.pauseCue,
      voiceLine: line.voiceLine,
      flowPrompt: prompt,
      creditsCost: creditsPerScene,
      generatedInFlow: false,
    };
  });

  return {
    characterAnchor: bp.anchorPt,
    scenes,
  };
}

export function generateDefaultCover(theme: string, channel: Channel, format: VideoFormat): CoverData {
  const bp = matchBlueprint(theme, channel);
  const lower = theme.toLowerCase();
  let accentLabel = '';
  let showAccentBadge = false;

  if (lower.includes('parte 2')) {
    accentLabel = 'PARTE 2';
    showAccentBadge = true;
  } else if (lower.includes('marie curie') || lower.includes('curie') || lower.includes('radioativ')) {
    accentLabel = '☢';
    showAccentBadge = true;
  }

  return {
    line1White: bp.coverLine1,
    line2Yellow: bp.coverLine2,
    subtitle: bp.coverSubtitle,
    signature: '◎ hevert_pereira',
    bgKey: bp.coverBg,
    orientation: format === 'long' ? 'horizontal' : 'vertical',
    showAccentBadge,
    accentLabel,
    checklist: {
      legibleOnMobile: false,
      noSpellingErrors: false,
      blueElectricRays: true,
      profileNoEyeContact: true,
      signatureVisible: true,
      firstVideoFrame: false,
    },
  };
}

export function generateLocalPublish(
  theme: string,
  channel: Channel,
  format: VideoFormat,
  script: ScriptData | null
): PublishData {
  const bp = matchBlueprint(theme, channel);
  const cta = getCtaText(channel);
  const hook = script?.hook2s || bp.hook2s;

  const description = [
    hook,
    '',
    script?.cherryOnTop || bp.cherryOnTop,
    '',
    cta,
    '',
    format === 'long'
      ? 'Capítulos:\n00:00 Abertura\n01:10 Contexto histórico\n03:00 Os registros\n05:15 Impacto atual\n07:30 Revelação final'
      : '',
    'Produção: Legião Oficial · Hevert Pereira',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  const translations: TranslationItem[] = [
    {
      code: 'EN',
      language: 'Inglês',
      title: `${bp.coverLine1} ${bp.coverLine2} — ${theme}`,
      description: `Documentary deep dive into ${theme}. Watch until the final twist.`,
    },
    {
      code: 'ES',
      language: 'Espanhol',
      title: `${theme}: El detalle oculto que casi nadie nota`,
      description: `Investigación directa sobre ${theme}. Quédate hasta la revelación final.`,
    },
    {
      code: 'FR',
      language: 'Francês',
      title: `${theme} : le détail caché que peu de gens connaissent`,
      description: `Un regard documentaire sur ${theme}. La révélation arrive dans les dernières secondes.`,
    },
    {
      code: 'DE',
      language: 'Alemão',
      title: `${theme}: Das verborgene Detail, das kaum jemand bemerkt`,
      description: `Kurzdoku über ${theme}. Bleib bis zur entscheidenden Wendung am Ende dran.`,
    },
    {
      code: 'IT',
      language: 'Italiano',
      title: `${theme}: il dettaglio nascosto che quasi nessuno nota`,
      description: `Approfondimento documentario su ${theme}. Guarda fino al finale.`,
    },
    {
      code: 'JA',
      language: 'Japonês',
      title: `${theme}：ほとんどの人が見落としている隠された真実`,
      description: `${theme}に関する短編ドキュメンタリー。最後の意外な結末までご覧ください。`,
    },
    {
      code: 'ZH',
      language: 'Chinês',
      title: `${theme}：几乎没人注意到的隐藏细节`,
      description: `关于${theme}的纪录短片。看到最后，揭晓最关键的反转。`,
    },
  ];

  const checklist: ApprovalChecklist = {
    hookStrong: false,
    ctaCorrect: false,
    museEdited: false,
    flowRulesChecked: false,
    coverTeslaReady: false,
    seoAndPinnedReady: false,
    hevertFinalOk: false,
  };

  return {
    seoTitle: bp.seoTitlePt,
    description,
    hashtags: bp.hashtags,
    pinnedComment: bp.pinnedQuestion,
    translations,
    checklist,
  };
}

export function checkYoutubeForbiddenSegue(text: string): boolean {
  return /\b(segue|seguir|me siga|siga)\b/i.test(text);
}
