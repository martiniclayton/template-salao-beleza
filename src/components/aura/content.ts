import { TREATMENT_DATA, type TreatmentCategory } from "@/config/clinica";

export type { TreatmentCategory } from "@/config/clinica";

export const PROCEDURES_STRIP = [
  "Nanofios",
  "Lash Lifting",
  "Duo Lash",
  "Blush Lips",
  "Design de Sobrancelhas",
  "Cuidados com a Pele",
] as const;

export const TREATMENTS = TREATMENT_DATA;

export const CATEGORY_LABEL: Record<TreatmentCategory, string> = {
  "sobrancelhas-cilios": "Sobrancelhas & Cílios",
  "labios-pele": "Lábios & Pele",
};

export const STEPS = [
  {
    title: "Escolha e agendamento",
    description:
      "Você escolhe o serviço ou tira dúvidas e reserva seu horário com facilidade.",
  },
  {
    title: "Análise e alinhamento",
    description:
      "Conversamos sobre o resultado desejado, formato, cor ou protocolo ideal para você.",
  },
  {
    title: "Procedimento e cuidados",
    description:
      "Realizamos o serviço com precisão e entregamos todas as orientações pós-atendimento.",
  },
] as const;

export const DIFFERENTIALS = [
  "Análise individualizada de traços e necessidades antes de iniciar.",
  "Atendimento com hora marcada e ambiente tranquilo.",
  "Orientações claras sobre preparo e cuidados após cada procedimento.",
  "Acompanhamento e orientações de manutenção quando necessário.",
] as const;

export const FAQS = [
  {
    question: "Como funciona o atendimento inicial?",
    answer:
      "Avaliamos seus traços, fios ou pele e alinhamos o formato, tonalidade ou protocolo mais indicado para o seu objetivo.",
  },
  {
    question: "Como posso agendar meu horário?",
    answer:
      "Você pode agendar diretamente pelo botão de agendamento ou pelo WhatsApp do studio.",
  },
  {
    question: "Qual a diferença entre Lash Lifting e Duo Lash?",
    answer:
      "O Lash Lifting curva e realça os seus cílios naturais; o Duo Lash adiciona fios leves para dar volume e definição ao olhar.",
  },
  {
    question: "Como ficam os resultados de Nanofios e Blush Lips?",
    answer:
      "Ambos buscam naturalidade: Nanofios cria fios finos integrados às sobrancelhas e Blush Lips entrega efeito corado suave nos lábios.",
  },
  {
    question: "Preciso de cuidados após o procedimento?",
    answer:
      "Sim, entregamos orientações simples e objetivas sobre hidratação, higienização e o que evitar nos primeiros dias para melhor fixação e durabilidade.",
  },
  {
    question: "Como funciona o retorno ou manutenção?",
    answer:
      "Conforme o serviço realizado, orientamos o prazo ideal para retoque ou manutenção e mantemos o acompanhamento do resultado.",
  },
] as const;

export const TESTIMONIALS = {
  featured: {
    name: "Camila Rezende",
    treatment: "Nanofios",
    tag: "Nanofios",
    date: "há 2 semanas",
    quote:
      "Tinha receio de as sobrancelhas ficarem marcadas, mas o resultado em nanofios ficou super natural e delicado. O atendimento foi calmo e muito atencioso.",
  },
  // TROCAR: o tratamento de cada paciente abaixo é um exemplo.
  others: [
    {
      name: "Mariana Teixeira",
      treatment: "Lash Lifting",
      tag: "Lash Lifting",
      date: "há 1 mês",
      quote:
        "Fiz lash lifting e a diferença no olhar é incrível no dia a dia. Acordo pronta sem depender de curvex ou rímel.",
    },
    {
      name: "Beatriz Moura",
      treatment: "Blush Lips",
      tag: "Blush Lips",
      date: "há 3 semanas",
      quote:
        "O blush lips deixou meus lábios com uma cor saudável e natural, do jeito que eu queria. Ambiente super agradável e pontual.",
    },
  ],
} as const;

// Esteira "Resultados reais": cada foto leva o nome do procedimento.
// TROCAR: substitua pelas fotos reais de resultados do studio.
export const RESULTS_GALLERY = [
  {
    src: "/media/nanofios.jpeg",
    caption: "Nanofios",
    alt: "Resultado de nanofios em sobrancelhas",
  },
  {
    src: "/media/design-sobrancelhas.jpeg",
    caption: "Design de Sobrancelhas",
    alt: "Design e alinhamento de sobrancelhas",
  },
  {
    src: "/media/lash-lifting.jpeg",
    caption: "Lash Lifting",
    alt: "Resultado de lash lifting nos cílios",
  },
  {
    src: "/media/duo-lash.jpeg",
    caption: "Duo Lash",
    alt: "Olhar realçado com Duo Lash",
  },
  {
    src: "/media/blush-lips.jpeg",
    caption: "Blush Lips",
    alt: "Lábios com cor suave e natural",
  },
  {
    src: "/media/pele-glow.jpeg",
    caption: "Cuidados com a Pele",
    alt: "Pele revitalizada com acabamento luminoso",
  },
] as const;

// ---------------------------------------------------------------------------
// TROCAR: formação, especializações, anos de experiência e números são
// EXEMPLOS para o modelo. Substitua pelos dados reais da especialista responsável.
// ---------------------------------------------------------------------------
export const DOCTOR = {
  name: "[Nome da Especialista]",
  specialty: "Especialista em Sobrancelhas, Cílios, Lábios e Estética Facial",
  registration: "",
  photo: "/media/especialista.jpeg",
  bio: "Com [X]+ anos de experiência na área da beleza, [Nome da Especialista] conduz cada atendimento com atenção aos detalhes, técnica apurada e escuta individualizada para realçar seus traços com naturalidade.",
  stats: [
    { value: "[anos]+", label: "anos de experiência" },
    { value: "[número]+", label: "atendimentos realizados" },
  ],
  credentials: [
    "Especialização em Nanofios e Design de Sobrancelhas",
    "Formação em Lash Lifting e técnicas de cílios (Duo Lash)",
    "Especialização em Blush Lips e revitalização labial",
    "Aperfeiçoamento em estética facial e cuidados com a pele",
    "Mapeamento facial e visagismo aplicado à beleza",
  ],
} as const;

// ---------------------------------------------------------------------------
// TROCAR: fotos TEMPORÁRIAS de banco de imagens (Unsplash). Substitua pelas
// Fotos reais do espaço do studio, mantendo os arquivos em public/media.
// ---------------------------------------------------------------------------
export const CLINIC_PHOTOS = [
  {
    src: "/media/espaco-recepcao.jpg",
    caption: "Recepção",
    alt: "Recepção ampla e clara, com poltronas e um jardim interno",
  },
  {
    src: "/media/espaco-entrada.jpg",
    caption: "Entrada",
    alt: "Hall de entrada com poltronas e portas de vidro",
  },
  {
    src: "/media/espaco-avaliacao.jpg",
    caption: "Sala de Atendimento",
    alt: "Sala de atendimento organizada e acolhedora",
  },
  {
    src: "/media/espaco-atendimento.jpg",
    caption: "Estúdio de Sobrancelhas e Cílios",
    alt: "Espaço reservado para atendimento de sobrancelhas e cílios",
  },
  {
    src: "/media/espaco-facial.jpg",
    caption: "Espaço de Lábios e Pele",
    alt: "Ambiente reservado para cuidados com lábios e pele",
  },
  {
    src: "/media/espaco-corporal.jpg",
    caption: "Sala de Atendimento",
    alt: "Sala reservada para procedimentos de beleza",
  },
  {
    src: "/media/espaco-lounge.jpg",
    caption: "Sala de espera",
    alt: "Ambiente de espera com poltrona e bancada",
  },
  {
    src: "/media/espaco-coffee.jpg",
    caption: "Coffee",
    alt: "Cantinho do café com máquina e xícaras",
  },
] as const;

// Rodapé
export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Especialidades", href: "#procedimentos" },
  { label: "Resultados reais", href: "#resultados-reais" },
  { label: "Quem cuida de você", href: "#quem-cuida" },
  { label: "Conheça o studio", href: "#conheca" },
  { label: "Como Funciona", href: "#clinica" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas Frequentes", href: "#faq" },
  { label: "Localização", href: "#localizacao" },
] as const;

// Menu do topo, na ordem da página. `inline` = aparece na barra em telas
// largas; todos aparecem no menu aberto pelo botão.
export const HEADER_LINKS = [
  { label: "Antes e depois", href: "#resultados", inline: true },
  { label: "Especialidades", href: "#procedimentos", inline: true },
  { label: "Resultados reais", href: "#resultados-reais", inline: true },
  { label: "Quem cuida de você", href: "#quem-cuida", inline: true },
  { label: "Conheça o studio", href: "#conheca", inline: true },
  { label: "Como Funciona", href: "#clinica", inline: false },
  { label: "Depoimentos", href: "#depoimentos", inline: false },
  { label: "FAQ", href: "#faq", inline: true },
  { label: "Localização", href: "#localizacao", inline: true },
] as const;
