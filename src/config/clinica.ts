const whatsappNumber = "5511999990000";
const instagramUser = "studioaura";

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
  steps: ReadonlyArray<{ title: string; description: string }>;
  duration: string;
  careBefore: readonly string[];
  careAfter: readonly string[];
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
  name: "STUDIO AURA — Beleza & Estética",
  phone: "(11) 99999-0000",
  phoneHref: `tel:+${whatsappNumber}`,
  whatsappNumber,
  whatsappHomeUrl:
    "https://wa.me/5511999990000?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio.",
  instagramUser,
  instagramUrl: `https://www.instagram.com/${instagramUser}/`,
  email: "contato@studioaura.com.br",
  hours: "Segunda a sexta, 9h às 19h · Sábado, 9h às 17h",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=STUDIO+AURA+Beleza+Est%C3%A9tica",
  avaliacaoGratuita: false,
  avaliacaoTexto:
    "Agende seu horário pelo WhatsApp — atendimento com hora marcada",
  mostrarPrecos: true,
  googleReviews: {
    rating: "5,0",
    stars: 5,
    count: 128,
  },
  technologies: [
    {
      name: "Nanopigmentação",
      description:
        "Nanofios para sobrancelhas e pigmentação labial com técnica, cor e acabamento natural.",
    },
    {
      name: "Cílios",
      description:
        "Lash lifting e extensões em fio a fio, volume brasileiro, fox eyes e efeito híbrido.",
    },
    {
      name: "Laser",
      description:
        "Despigmentação e remoção a laser com orientação individualizada.",
    },
    {
      name: "Cursos profissionais",
      description:
        "Formação prática em estética com foco em técnica, segurança e atendimento.",
    },
  ],
} as const;

export const TREATMENT_DATA: readonly Treatment[] = [
  {
    slug: "design-de-sobrancelhas",
    title: "Design de Sobrancelhas",
    category: "sobrancelhas-cilios",
    description:
      "Design personalizado para sobrancelhas femininas e masculinas, com alinhamento e definição que respeitam o formato do rosto.",
    image: "/media/design-sobrancelhas.jpeg",
    imageAlt: "Design personalizado de sobrancelhas",
    shortPhrase:
      "Alinhamento, definição e harmonia para sobrancelhas femininas e masculinas.",
    whatIs: [
      "O design de sobrancelhas avalia o formato do rosto, a densidade dos fios e o equilíbrio entre as sobrancelhas.",
      "O atendimento pode incluir mapeamento, alinhamento e retirada de fios, sempre com uma proposta natural e adequada à sua expressão.",
    ],
    indications: [
      "Quem deseja alinhar e definir o formato das sobrancelhas.",
      "Sobrancelhas com fios desalinhados ou crescimento irregular.",
      "Atendimento feminino ou masculino com resultado natural.",
    ],
    steps: [
      { title: "Conversa", description: "Entendimento do formato desejado e do seu estilo." },
      { title: "Análise", description: "Avaliação do rosto, dos fios e do equilíbrio." },
      { title: "Design", description: "Alinhamento e definição com técnica adequada." },
      { title: "Orientação", description: "Cuidados simples para manter o resultado." },
    ],
    duration: "Duração definida no agendamento",
    careBefore: [
      "Chegue com a região limpa e sem maquiagem.",
      "Informe alergias ou sensibilidades conhecidas.",
    ],
    careAfter: [
      "Evite tocar ou esfregar a região no dia.",
      "Siga as orientações entregues no atendimento.",
    ],
    price: "Consulte valores e horários no agendamento.",
    faqs: [
      {
        question: "O design atende homens?",
        answer:
          "Sim. O atendimento é personalizado para sobrancelhas masculinas e femininas.",
      },
      {
        question: "O resultado fica muito marcado?",
        answer:
          "O objetivo é respeitar o formato natural e entregar um acabamento equilibrado.",
      },
      {
        question: "Como agendar?",
        answer:
          "Use o agendamento pelo WhatsApp para consultar disponibilidade e valores.",
      },
    ],
  },
  {
    slug: "nanofios",
    title: "Nanofios — nanopigmentação de sobrancelhas",
    category: "sobrancelhas-cilios",
    description:
      "Nanopigmentação com técnica nanofios para criar traços finos, preenchimento suave e efeito natural nas sobrancelhas.",
    image: "/media/nanofios.jpeg",
    imageAlt: "Nanopigmentação de sobrancelhas com técnica nanofios",
    shortPhrase:
      "Traços finos e preenchimento suave para sobrancelhas com aspecto natural.",
    whatIs: [
      "Os nanofios são uma técnica de nanopigmentação que desenha traços finos acompanhando a direção dos fios naturais.",
      "Cor, espessura e desenho são definidos a partir das sobrancelhas, do tom de pele e do resultado desejado.",
    ],
    indications: [
      "Sobrancelhas com falhas ou menor densidade de fios.",
      "Quem busca definição suave e aspecto natural.",
      "Pessoas que desejam harmonizar o desenho das sobrancelhas.",
    ],
    steps: [
      { title: "Conversa", description: "Conhecimento das expectativas e do estilo desejado." },
      { title: "Análise", description: "Avaliação das sobrancelhas, do tom e do formato." },
      { title: "Desenho", description: "Planejamento do traço e da cor." },
      { title: "Aplicação", description: "Execução da técnica nanofios com orientação." },
    ],
    duration: "Duração definida no agendamento",
    careBefore: [
      "Chegue com a região limpa e sem maquiagem.",
      "Informe medicamentos, alergias ou atendimentos anteriores.",
    ],
    careAfter: [
      "Siga os cuidados entregues pela especialista.",
      "Evite esfregar ou molhar a região conforme a orientação.",
    ],
    price: "Consulte valores e horários no agendamento.",
    faqs: [
      {
        question: "A técnica nanofios fica natural?",
        answer:
          "A proposta é criar traços finos e integrados ao desenho das sobrancelhas.",
      },
      {
        question: "O desenho é igual para todas?",
        answer:
          "Não. Cor, espessura e formato são planejados para cada pessoa.",
      },
      {
        question: "Como saber o valor e o horário?",
        answer:
          "Consulte valores e disponibilidade pelo WhatsApp no agendamento.",
      },
    ],
  },
  {
    slug: "lash-lifting",
    title: "Lash Lifting",
    category: "sobrancelhas-cilios",
    description:
      "Lash lifting para curvar e realçar os cílios naturais desde a raiz, com um olhar mais aberto e definido.",
    image: "/media/lash-lifting.jpeg",
    imageAlt: "Cílios naturais curvados com lash lifting",
    shortPhrase:
      "Curvatura e definição para realçar os cílios naturais.",
    whatIs: [
      "O lash lifting realça a curvatura dos cílios naturais e ajuda a abrir o olhar.",
      "O atendimento considera o comprimento, a direção e a saúde dos fios para definir a técnica.",
    ],
    indications: [
      "Quem deseja realçar cílios naturais sem alongamento.",
      "Cílios retos ou com curvatura pouco evidente.",
      "Quem busca um olhar definido no dia a dia.",
    ],
    steps: [
      { title: "Avaliação", description: "Análise dos cílios naturais e do efeito desejado." },
      { title: "Preparação", description: "Organização dos fios para o atendimento." },
      { title: "Lifting", description: "Curvatura e acabamento realizados com cuidado." },
      { title: "Orientação", description: "Cuidados e recomendações após o atendimento." },
    ],
    duration: "Duração definida no agendamento",
    careBefore: [
      "Chegue sem máscara ou resíduos de maquiagem nos cílios.",
      "Informe alergias ou sensibilidades conhecidas.",
    ],
    careAfter: [
      "Evite esfregar os olhos conforme a orientação entregue.",
      "Siga os cuidados informados pela lash designer.",
    ],
    price: "Consulte valores e horários no agendamento.",
    faqs: [
      {
        question: "Lash lifting é alongamento?",
        answer:
          "Não. O serviço realça a curvatura dos cílios naturais.",
      },
      {
        question: "Posso usar máscara depois?",
        answer:
          "As orientações de uso são informadas no atendimento.",
      },
      {
        question: "Como agendar?",
        answer:
          "Agende pelo WhatsApp para confirmar horário e valores.",
      },
    ],
  },
  {
    slug: "extensao-de-cilios",
    title: "Extensão de Cílios — fio a fio, volume brasileiro e fox eyes",
    category: "sobrancelhas-cilios",
    description:
      "Extensão de cílios com técnicas fio a fio, volume brasileiro, fox eyes e efeito híbrido/Serena.",
    image: "/media/duo-lash.jpeg",
    imageAlt: "Extensão de cílios com acabamento personalizado",
    shortPhrase:
      "Volume e alongamento personalizados em fio a fio, volume brasileiro, fox eyes ou efeito híbrido.",
    whatIs: [
      "A extensão de cílios adiciona fios leves para criar alongamento, volume e definição conforme o formato dos olhos.",
      "A técnica é escolhida entre fio a fio, volume brasileiro, fox eyes ou efeito híbrido/Serena.",
    ],
    indications: [
      "Quem deseja mais volume ou alongamento nos cílios.",
      "Olhar que pede um acabamento mais aberto ou alongado.",
      "Quem busca uma opção personalizada para o dia a dia.",
    ],
    steps: [
      { title: "Conversa", description: "Escolha do efeito, volume e comprimento desejados." },
      { title: "Análise", description: "Avaliação dos cílios naturais e do formato dos olhos." },
      { title: "Aplicação", description: "Posicionamento dos fios conforme a técnica escolhida." },
      { title: "Finalização", description: "Revisão do acabamento e orientações de cuidados." },
    ],
    duration: "Duração definida no agendamento",
    careBefore: [
      "Chegue sem maquiagem ou resíduos na região dos olhos.",
      "Informe alergias ou sensibilidades conhecidas.",
    ],
    careAfter: [
      "Evite puxar ou esfregar os fios.",
      "Siga a rotina de higienização e cuidados indicada.",
    ],
    price: "Consulte valores e horários no agendamento.",
    faqs: [
      {
        question: "Quais técnicas estão disponíveis?",
        answer:
          "Fio a fio, volume brasileiro, fox eyes e efeito híbrido/Serena.",
      },
      {
        question: "Qual técnica é ideal para mim?",
        answer:
          "A escolha é feita conforme os cílios naturais, o formato dos olhos e o efeito desejado.",
      },
      {
        question: "Como agendar?",
        answer:
          "Use o WhatsApp para consultar valores e disponibilidade.",
      },
    ],
  },
  {
    slug: "nanopigmentacao-labial",
    title: "Nanopigmentação Labial",
    category: "labios-pele",
    description:
      "Nanopigmentação labial para cor suave, contorno definido e acabamento natural.",
    image: "/media/blush-lips.jpeg",
    imageAlt: "Nanopigmentação labial com cor natural",
    shortPhrase:
      "Cor suave e contorno delicado para lábios com aparência natural.",
    whatIs: [
      "A nanopigmentação labial trabalha cor e contorno para realçar a aparência dos lábios.",
      "A tonalidade e o desenho são definidos em conversa com a cliente, considerando tom de pele e efeito desejado.",
    ],
    indications: [
      "Quem deseja uma cor mais uniforme nos lábios.",
      "Lábios que pedem contorno ou definição suave.",
      "Quem busca um efeito corado e natural.",
    ],
    steps: [
      { title: "Conversa", description: "Definição da cor e do efeito desejado." },
      { title: "Análise", description: "Avaliação do tom, contorno e características dos lábios." },
      { title: "Desenho", description: "Planejamento do contorno e da tonalidade." },
      { title: "Aplicação", description: "Execução da nanopigmentação com orientação." },
    ],
    duration: "Duração definida no agendamento",
    careBefore: [
      "Informe alergias, medicamentos e atendimentos anteriores.",
      "Chegue com os lábios limpos e sem maquiagem.",
    ],
    careAfter: [
      "Siga as orientações de cuidados entregues no atendimento.",
      "Evite manipular ou remover qualquer descamação.",
    ],
    price: "Consulte valores e horários no agendamento.",
    faqs: [
      {
        question: "A cor é escolhida individualmente?",
        answer:
          "Sim. A tonalidade é planejada conforme o tom de pele e o efeito desejado.",
      },
      {
        question: "O resultado fica muito intenso?",
        answer:
          "O objetivo é um acabamento suave e natural, alinhado à sua preferência.",
      },
      {
        question: "Como consultar valores?",
        answer:
          "Use o WhatsApp para consultar valores e disponibilidade.",
      },
    ],
  },
  {
    slug: "cuidados-com-a-pele-e-laser",
    title: "Cuidados com a Pele e Laser",
    category: "labios-pele",
    description:
      "Cuidados com a pele, dreno detox e remoção ou despigmentação a laser, conforme indicação e avaliação.",
    image: "/media/pele-glow.jpeg",
    imageAlt: "Cuidados com a pele e laser",
    shortPhrase:
      "Cuidado facial, dreno detox e laser com orientação individualizada.",
    whatIs: [
      "Este serviço reúne cuidados com a pele, dreno detox e remoção ou despigmentação a laser.",
      "A técnica indicada é definida após conversa sobre o objetivo e a condição da pele.",
    ],
    indications: [
      "Quem busca um cuidado facial personalizado.",
      "Pessoas interessadas em dreno detox.",
      "Quem deseja avaliar remoção ou despigmentação a laser.",
    ],
    steps: [
      { title: "Conversa", description: "Entendimento do objetivo e da condição atual da pele." },
      { title: "Avaliação", description: "Definição do cuidado ou da técnica de laser indicada." },
      { title: "Aplicação", description: "Execução do serviço escolhido com orientação." },
      { title: "Cuidados", description: "Orientações para o período após o atendimento." },
    ],
    duration: "Duração definida no agendamento",
    careBefore: [
      "Informe atendimentos anteriores, medicamentos e sensibilidades.",
      "Chegue com a pele limpa, quando o serviço exigir.",
    ],
    careAfter: [
      "Siga as orientações específicas para o cuidado realizado.",
      "Evite exposição ou produtos não indicados até receber novas orientações.",
    ],
    price: "Consulte valores e horários no agendamento.",
    faqs: [
      {
        question: "Quais serviços estão incluídos?",
        answer:
          "Cuidados com a pele, dreno detox e remoção ou despigmentação a laser.",
      },
      {
        question: "Qual serviço é indicado para mim?",
        answer:
          "A indicação é definida na conversa e avaliação antes do atendimento.",
      },
      {
        question: "Como consultar valores?",
        answer:
          "Use o WhatsApp para informar o interesse e consultar disponibilidade.",
      },
    ],
  },
] as const;

export const LOCATION = {
  street: "Av. Paulista, 1000",
  district: "Bela Vista",
  zip: "São Paulo/SP, CEP 01310-100",
  fullAddress: "Av. Paulista, 1000, Bela Vista, São Paulo/SP, CEP 01310-100",
  mapsQuery: "Av. Paulista, 1000, Bela Vista, São Paulo/SP, CEP 01310-100",
  hours: [
    { days: "Segunda a sexta", time: "9h às 19h" },
    { days: "Sábado", time: "9h às 17h" },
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
