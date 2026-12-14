const whatsappNumber = "5511999990000";
const instagramUser = "studio";

export type TreatmentCategory = "sobrancelhas-cilios" | "labios-pele";

export type Treatment = {
  slug: string;
  title: string;
  category: TreatmentCategory;
  description: string;
  image: string;
  imageAlt: string;
  shortPhrase: string;
  whatIs: readonly string[];
  indications: readonly string[];
  contraindications?: readonly string[];
  steps: ReadonlyArray<{ title: string; description: string }>;
  sessions: string;
  duration: string;
  careBefore: readonly string[];
  careAfter: readonly string[];
  technology: string;
  protocol?: string;
  price: string;
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  comparison?: {
    beforeSrc: string;
    afterSrc: string;
    beforeAlt: string;
    afterAlt: string;
  };
};

export const CLINIC = {
  name: "STUDIO AURA",
  phone: "(11) 99999-0000",
  phoneHref: `tel:+${whatsappNumber}`,
  whatsappNumber,
  email: "contato@studioaura.com.br",
  instagramUser,
  instagramUrl: `https://www.instagram.com/${instagramUser}/`,
  hours: "Segunda a sexta, 9h às 19h · Sábado, 9h às 13h",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Studio+Aura",
  avaliacaoGratuita: true,
  avaliacaoTexto: "Avaliação e visagismo sem compromisso",
  mostrarPrecos: true,
  parcelamento: "Parcele conforme condições do studio",
  googleReviews: {
    rating: "5,0",
    stars: 5,
    count: 128,
  },
  technologies: [
    { name: "Nanofios & Visagismo", description: "Traços delicados e simetria respeitando a estrutura natural do seu rosto." },
    { name: "Lash Lifting & Duo Lash", description: "Curvatura e volume na medida certa, valorizando os cílios com leveza." },
    { name: "Blush Lips", description: "Cor translúcida e uniforme com acabamento suave para o dia a dia." },
    { name: "Cuidados com a Pele", description: "Hidratação, renovação e viço para preparar e valorizar a pele." },
  ],
} as const;

// ---------------------------------------------------------------------------
// TROCAR: preços, tecnologias, protocolos e condições comerciais são exemplos
// substituíveis pelo studio. Revise antes de publicar.
// ---------------------------------------------------------------------------
export const TREATMENT_DATA: readonly Treatment[] = [
  {
    slug: "design-de-sobrancelhas",
    title: "Design de Sobrancelhas",
    category: "sobrancelhas-cilios",
    description:
      "Mapeamento e alinhamento com pinça, linha ou navalha para valorizar a expressão natural do rosto sem afinar em excesso.",
    image: "/media/design-sobrancelhas.jpeg",
    imageAlt: "Design e alinhamento natural das sobrancelhas",
    shortPhrase: "Design personalizado, fios alinhados e harmonia respeitando o formato do seu rosto.",
    whatIs: [
      "O design de sobrancelhas combina mapeamento, alinhamento e retirada precisa dos fios.",
      "A técnica é ajustada ao formato do rosto, à densidade das sobrancelhas e ao efeito desejado.",
    ],
    indications: [
      "Perda gradual de firmeza e elasticidade",
      "Pele com aspecto mais fino ou pouco viço",
      "Suporte de contorno em áreas selecionadas",
    ],
    contraindications: [
      "Gestação e amamentação devem ser avaliadas individualmente",
      "Infecções ativas ou alterações de pele no local",
      "Algumas condições exigem orientação prévia",
    ],
    steps: [
      { title: "Avaliação", description: "Análise da pele, do contorno e dos objetivos." },
      { title: "Planejamento", description: "Definição de pontos, técnica e cronograma." },
      {
        title: "Aplicação",
        description: "Procedimento realizado com orientação e cuidados prévios.",
      },
      {
        title: "Acompanhamento",
        description: "Reavaliação para acompanhar a resposta ao protocolo.",
      },
    ],
    sessions: "3 a 4 sessões",
    duration: "40 min por sessão",
    careBefore: [
      "Evite exposição solar intensa no dia anterior.",
      "Informe medicamentos, alergias e condições de saúde.",
      "Siga as orientações específicas entregues na avaliação.",
    ],
    careAfter: [
      "Evite pressão intensa e calor excessivo no primeiro dia.",
      "Use protetor solar e siga a rotina indicada.",
      "Procure o studio diante de qualquer sinal incomum.",
    ],
    technology: "Bioestimulador de colágeno",
    protocol: "Protocolo Aura Glow",
    price: "A partir de R$ [valor]",
    faqs: [
      {
        question: "Quando os efeitos começam a aparecer?",
        answer:
          "A resposta é gradual e varia conforme o protocolo, a pele e a resposta individual. O planejamento é explicado durante a avaliação.",
      },
      {
        question: "O procedimento dói?",
        answer:
          "Há desconforto variável. A equipe orienta sobre anestesia tópica e medidas de conforto adequadas ao caso.",
      },
      {
        question: "Posso voltar às atividades no mesmo dia?",
        answer:
          "Geralmente há retorno breve às atividades, respeitando os cuidados entregues e evitando esforço ou calor excessivo no início.",
      },
    ],
    comparison: {
      beforeSrc: "/media/resultado-antes.jpg",
      afterSrc: "/media/resultado-depois.jpg",
      beforeAlt: "Imagem ilustrativa antes do cuidado",
      afterAlt: "Imagem ilustrativa depois do cuidado",
    },
  },
  {
    slug: "nanofios",
    title: "Nanofios",
    category: "sobrancelhas-cilios",
    description:
      "Técnica de micropigmentação com traços ultrafinos que imitam os fios naturais, preenchendo falhas com suavidade e sem efeito chapado.",
    image: "/media/nanofios.jpeg",
    imageAlt: "Sobrancelhas preenchidas com técnica de nanofios",
    shortPhrase: "Traços ultrafinos e preenchimento suave para sobrancelhas naturalíssimas.",
    whatIs: [
      "Os nanofios são desenhados para acompanhar a direção dos fios naturais e reconstruir áreas com falhas.",
      "A escolha de cor, espessura e definição é feita após análise individual das sobrancelhas.",
    ],
    indications: [
      "Desejo de equilíbrio entre regiões do rosto",
      "Definição suave de contorno ou projeção",
      "Tratamento de áreas selecionadas com resultado natural",
    ],
    contraindications: [
      "Gestação e amamentação exigem avaliação específica",
      "Processos infecciosos ou inflamatórios ativos",
      "Reações alérgicas conhecidas devem ser informadas",
    ],
    steps: [
      { title: "Escuta", description: "Conhecimento dos objetivos e das expectativas." },
      { title: "Análise", description: "Avaliação de proporções, pele e movimentos." },
      { title: "Planejamento", description: "Definição das áreas e técnicas possíveis." },
      { title: "Revisão", description: "Acompanhamento da resposta e dos cuidados." },
    ],
    sessions: "1 sessão",
    duration: "60 min por sessão",
    careBefore: [
      "Evite álcool e medicamentos que aumentam sangramento, se orientado.",
      "Informe procedimentos anteriores e medicamentos em uso.",
      "Chegue sem maquiagem na região a ser tratada.",
    ],
    careAfter: [
      "Evite pressão intensa e calor no primeiro dia.",
      "Não massageie a área sem orientação.",
      "Use protetor solar e siga as recomendações da equipe.",
    ],
    technology: "MD Codes",
    protocol: "Protocolo Aura Equilíbrio",
    price: "A partir de R$ [valor]",
    faqs: [
      {
        question: "A harmonização deixa o rosto artificial?",
        answer:
          "A abordagem sutil busca respeitar os traços e proporções naturais. A indicação e a quantidade são definidas após avaliação.",
      },
      {
        question: "Quanto tempo dura o efeito?",
        answer:
          "A duração varia conforme a técnica, a área tratada e a resposta individual. Isso é explicado no plano de cuidado.",
      },
      {
        question: "Há necessidade de revisão?",
        answer:
          "A revisão pode fazer parte do acompanhamento, especialmente para avaliar resposta e orientar próximos passos.",
      },
    ],
  },
  {
    slug: "lash-lifting",
    title: "Lash Lifting",
    category: "sobrancelhas-cilios",
    description:
      "Curvatura, alinhamento e tratamento nutritivo dos cílios naturais desde a raiz, entregando olhar aberto e definido por várias semanas.",
    image: "/media/lash-lifting.jpeg",
    imageAlt: "Cílios naturais curvados com lash lifting",
    shortPhrase: "Cílios naturais curvados desde a raiz para um olhar mais aberto.",
    whatIs: [
      "O Lash Lifting realça a curvatura dos cílios naturais com técnica segura e resultado duradouro.",
      "O serviço inclui alinhamento dos fios e cuidados que valorizam o olhar sem alongamentos artificiais.",
    ],
    indications: [
      "Linhas de expressão na testa ou região dos olhos",
      "Padrões de movimento que geram marcas repetidas",
      "Suavização de linhas sem perder expressão",
    ],
    contraindications: [
      "Gestação e amamentação exigem avaliação específica",
      "Infecções ou inflamações na região",
      "Algumas condições neuromusculares demandam avaliação prévia",
    ],
    steps: [
      { title: "Avaliação", description: "Análise das linhas em repouso e em movimento." },
      { title: "Mapeamento", description: "Definição dos pontos e da dose adequada." },
      { title: "Aplicação", description: "Procedimento breve, com cuidados orientados." },
      { title: "Reavaliação", description: "Conferência da resposta em retorno programado." },
    ],
    sessions: "1 sessão",
    duration: "30 min por sessão",
    careBefore: [
      "Informe medicamentos e condições de saúde relevantes.",
      "Evite álcool e atividade física intensa no dia anterior.",
      "Chegue com a pele limpa na região tratada.",
    ],
    careAfter: [
      "Evite deitar e massagear a região por algumas horas.",
      "Não pratique atividade intensa no mesmo dia.",
      "Siga as orientações de retorno da equipe.",
    ],
    technology: "Toxina botulínica",
    protocol: "Protocolo Aura Expressão",
    price: "A partir de R$ [valor]",
    faqs: [
      {
        question: "Quando o efeito aparece?",
        answer:
          "A resposta costuma ser gradual. O prazo e a avaliação de retorno são informados durante o atendimento.",
      },
      {
        question: "Vou ficar sem expressão?",
        answer:
          "O objetivo é suavizar linhas preservando movimentos naturais. A dose e os pontos são planejados para o seu caso.",
      },
      {
        question: "Quanto tempo dura?",
        answer:
          "A duração varia de pessoa para pessoa e depende da área tratada, da dose e de fatores individuais.",
      },
    ],
  },
  {
    slug: "duo-lash",
    title: "Duo Lash",
    category: "sobrancelhas-cilios",
    description:
      "Aplicação de fios leves e estratégicos para dar volume equilibrado, comprimento e definição ao olhar com conforto no dia a dia.",
    image: "/media/duo-lash.jpeg",
    imageAlt: "Olhar realçado com aplicação de Duo Lash",
    shortPhrase: "Volume leve e estratégico para um olhar definido e natural.",
    whatIs: [
      "O Duo Lash utiliza fios leves posicionados conforme o formato dos olhos e a densidade dos cílios naturais.",
      "O resultado é personalizado para equilibrar volume, comprimento e conforto.",
    ],
    indications: [
      "Flacidez leve ou moderada em áreas selecionadas",
      "Pele com perda de firmeza ou elasticidade",
      "Melhora da textura em abdômen, braços ou glúteos",
    ],
    contraindications: [
      "Gestação e amamentação exigem avaliação específica",
      "Lesões, infecções ou inflamações na área",
      "Condicionantes clínicos devem ser informados na avaliação",
    ],
    steps: [
      { title: "Análise", description: "Análise da saúde dos fios e do formato dos olhos." },
      { title: "Plano", description: "Escolha de técnica, ativos e frequência." },
      { title: "Sessões", description: "Aplicação conforme o protocolo definido." },
      { title: "Acompanhamento", description: "Reavaliação da resposta ao longo do plano." },
    ],
    sessions: "3 a 5 sessões",
    duration: "50 min por sessão",
    careBefore: [
      "Informe medicamentos e condições de saúde.",
      "Evite exposição solar intensa na área.",
      "Siga as orientações do protocolo antes da sessão.",
    ],
    careAfter: [
      "Evite calor e esforço intenso no mesmo dia.",
      "Hidrate a pele conforme orientação.",
      "Use proteção solar em áreas expostas.",
    ],
    technology: "Aplicação de fios leves",
    protocol: "Protocolo Aura Corpo",
    price: "A partir de R$ [valor]",
    faqs: [
      {
        question: "Em quantas sessões vejo mudanças?",
        answer:
          "A resposta é gradual e depende da área, da pele e do protocolo. O cronograma é definido na avaliação.",
      },
      {
        question: "Serve para qualquer área?",
        answer:
          "A indicação depende da anatomia e da qualidade da pele. Algumas regiões podem precisar de técnicas diferentes.",
      },
      {
        question: "Há afastamento das atividades?",
        answer:
          "Em geral o retorno é breve, mas os cuidados específicos podem variar conforme o protocolo.",
      },
    ],
  },
  {
    slug: "blush-lips",
    title: "Blush Lips",
    category: "labios-pele",
    description:
      "Revitalização e pigmentação suave nos lábios para devolver cor saudável, melhorar o contorno e criar efeito corado natural.",
    image: "/media/blush-lips.jpeg",
    imageAlt: "Lábios com cor suave e natural",
    shortPhrase: "Cor translúcida e contorno suave para lábios naturalmente iluminados.",
    whatIs: [
      "O Blush Lips combina preparação, pigmentação suave e cuidado com o contorno dos lábios.",
      "A tonalidade é escolhida para harmonizar com o tom de pele e o estilo da cliente.",
    ],
    indications: [
      "Flacidez localizada em regiões selecionadas",
      "Desejo de sustentação tecidual sem cirurgia",
      "Melhora do contorno em áreas avaliadas",
    ],
    contraindications: [
      "Implantes ou dispositivos na área exigem avaliação",
      "Gestação e amamentação devem ser avaliadas",
      "Infecções, lesões ou alterações de pele no local",
    ],
    steps: [
      { title: "Avaliação", description: "Análise da pele, flacidez e área de interesse." },
      { title: "Mapeamento", description: "Definição de profundidades e pontos." },
      { title: "Aplicação", description: "Realização do protocolo com a tecnologia indicada." },
      { title: "Retorno", description: "Avaliação da resposta e orientação para continuidade." },
    ],
    sessions: "1 a 2 sessões",
    duration: "60 min por sessão",
    careBefore: [
      "Informe implantes, medicamentos e condições de saúde.",
      "Evite exposição solar intensa na área.",
      "Siga as orientações de preparo da pele.",
    ],
    careAfter: [
      "Evite calor intenso e atividade vigorosa no mesmo dia.",
      "Use protetor solar em áreas expostas.",
      "Acompanhe os sinais e mantenha o retorno indicado.",
    ],
    technology: "Ultraformer MPT",
    protocol: "Protocolo Aura Lift",
    price: "A partir de R$ [valor]",
    faqs: [
      {
        question: "O ultrassom microfocado é invasivo?",
        answer:
          "É uma tecnologia não invasiva. A profundidade e os pontos são definidos conforme a avaliação.",
      },
      {
        question: "Quando a melhora é percebida?",
        answer:
          "A resposta é progressiva e varia conforme a área e a pele. O prazo é explicado no plano de cuidado.",
      },
      {
        question: "Quantas sessões são necessárias?",
        answer: "Pode haver uma ou duas sessões, conforme o protocolo e a resposta individual.",
      },
    ],
  },
  {
    slug: "cuidados-com-a-pele",
    title: "Cuidados com a Pele",
    category: "labios-pele",
    description:
      "Protocolos de limpeza, hidratação e revitalização facial para devolver viço, maciez, luminosidade e conforto à pele.",
    image: "/media/pele-glow.jpeg",
    imageAlt: "Pele revitalizada com acabamento luminoso",
    shortPhrase:     "Cuidado leve, personalizado e atento às necessidades da pele.",
    whatIs: [
      "Os cuidados faciais são definidos pela textura da pele, pelas necessidades atuais e pelo resultado desejado.",
      "Cada protocolo combina limpeza, hidratação e ativos para estimular conforto e luminosidade.",
    ],
    indications: [
      "Sensação de retenção ou peso em regiões selecionadas",
      "Pele com textura irregular ou pouco uniforme",
      "Desejo de cuidado com a pele com foco em bem-estar",
    ],
    contraindications: [
      "Trombose, processos infecciosos ou inflamatórios ativos",
      "Gestação exige avaliação específica",
      "Algumas condições de saúde exigem orientação prévia",
    ],
    steps: [
      { title: "Análise", description: "Conversa sobre objetivos e necessidades da pele." },
      { title: "Seleção", description: "Definição de ativos e técnicas adequadas." },
      { title: "Sessão", description: "Aplicação com ritmo e pressão personalizados." },
      { title: "Orientação", description: "Cuidados e frequência indicados pela equipe." },
    ],
    sessions: "4 a 6 sessões",
    duration: "60 min por sessão",
    careBefore: [
      "Informe condições circulatórias e medicamentos.",
      "Evite refeições muito pesadas imediatamente antes.",
      "Hidrate-se conforme orientação da equipe.",
    ],
    careAfter: [
      "Mantenha hidratação e siga a orientação de rotina.",
      "Evite esforço intenso logo após a sessão.",
      "Comunique qualquer sinal incomum ao studio.",
    ],
    technology: "Hidratação e revitalização facial",
    protocol: "Protocolo Aura Fluxo",
    price: "A partir de R$ [valor]",
    faqs: [
      {
        question: "A drenagem é indicada para todas as pessoas?",
        answer:
          "Não. Algumas condições exigem orientação prévia ou impedem o procedimento. Isso é verificado antes do atendimento.",
      },
      {
        question: "Quantas sessões são recomendadas?",
        answer:
          "A frequência é definida conforme os objetivos e a resposta individual. A indicação de quatro a seis sessões é apenas uma referência.",
      },
      {
        question: "A sessão é dolorosa?",
        answer:
          "A pressão é ajustada ao conforto e às necessidades da pessoa. A equipe orienta sobre qualquer sensação incomum.",
      },
    ],
  },
] as const;

export const LOCATION = {
  street: "[preencher]",
  district: "[preencher]",
  zip: "[preencher]",
  fullAddress: "[preencher]",
  mapsQuery: "Studio Aura",
  hours: [
    { days: "[preencher]", time: "[preencher]" },
  ],
} as const;

export function mapsEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(LOCATION.mapsQuery)}&z=16&output=embed`;
}

export function mapsDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LOCATION.mapsQuery)}`;
}

export function mapsPlaceUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION.mapsQuery)}`;
}
