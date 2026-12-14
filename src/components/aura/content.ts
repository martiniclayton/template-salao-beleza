import { TREATMENT_DATA, type TreatmentCategory } from "@/config/clinica";

export type { TreatmentCategory } from "@/config/clinica";

export const PROCEDURES_STRIP = [
  "Design de Sobrancelhas",
  "Nanofios — nanopigmentação",
  "Lash Lifting",
  "Extensão de Cílios",
  "Nanopigmentação Labial",
  "Cuidados com a Pele e Laser",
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
      "Conversamos sobre o resultado desejado, formato, cor ou técnica ideal para você.",
  },
  {
    title: "Atendimento e cuidados",
    description:
      "Realizamos o serviço com precisão e entregamos todas as orientações de cuidado.",
  },
] as const;

export const DIFFERENTIALS = [
  "Análise individualizada de traços e necessidades antes de iniciar.",
  "Atendimento com hora marcada e ambiente tranquilo.",
  "Orientações claras sobre preparo e cuidados após cada atendimento.",
  "Acompanhamento e orientações de manutenção quando necessário.",
] as const;

export const FAQS = [
  {
    question: "Como funciona o atendimento inicial?",
    answer:
      "Avaliamos seus traços, fios ou pele e alinhamos o formato, tonalidade ou técnica mais indicada para o seu objetivo.",
  },
  {
    question: "Como posso agendar meu horário?",
    answer:
      "Você pode agendar diretamente pelo botão de agendamento ou pelo WhatsApp do studio.",
  },
  {
    question: "Qual a diferença entre Lash Lifting e extensão de cílios?",
    answer:
      "O Lash Lifting curva e realça os cílios naturais; a extensão adiciona fios leves para volume e definição.",
  },
  {
    question: "Como ficam os resultados de Nanofios e nanopigmentação labial?",
    answer:
      "Ambos buscam naturalidade: Nanofios cria traços finos nas sobrancelhas e a nanopigmentação labial entrega cor suave nos lábios.",
  },
  {
    question: "Preciso de cuidados após o atendimento?",
    answer:
      "Sim, entregamos orientações simples e objetivas sobre hidratação, higienização e o que evitar nos primeiros dias para melhor fixação e durabilidade.",
  },
  {
    question: "Como funciona o retorno ou manutenção?",
    answer:
      "Conforme o serviço realizado, orientamos o prazo ideal para retoque ou manutenção e mantemos o acompanhamento do resultado.",
  },
] as const;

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
    caption: "Extensão de Cílios",
    alt: "Olhar realçado com extensão de cílios",
  },
  {
    src: "/media/blush-lips.jpeg",
    caption: "Nanopigmentação Labial",
    alt: "Lábios com cor suave e natural",
  },
  {
    src: "/media/pele-glow.jpeg",
    caption: "Cuidados com a Pele",
    alt: "Pele revitalizada com acabamento luminoso",
  },
] as const;

export const DOCTOR = {
  name: "Ana Paula",
  specialty: "Fundadora e especialista em nanopigmentação",
  registration: "Atendimento personalizado e orientação individual",
  photo: "/media/especialista.jpeg",
  bio: "Ana Paula conduz o Studio Aura com foco em técnica, sofisticação e resultados naturais.",
  stats: [],
  credentials: [
    "Juliana — designer de sobrancelhas. Especialista em desenho, alinhamento e harmonia para cada formato de rosto.",
    "Mariana — lash designer. Cuida de cílios naturais e alongamentos com técnicas personalizadas.",
  ],
} as const;

export const REVIEWS = [
  {
    name: "Camila R.",
    service: "Nanofios",
    date: "12/10/2026",
    text: "A análise foi muito cuidadosa e o resultado ficou leve, natural e exatamente como eu queria.",
  },
  {
    name: "Beatriz L.",
    service: "Lash Lifting",
    date: "05/10/2026",
    text: "Meu olhar ficou mais aberto e definido. O atendimento foi tranquilo e todas as orientações foram claras.",
  },
  {
    name: "Fernanda S.",
    service: "Nanopigmentação Labial",
    date: "28/09/2026",
    text: "A cor foi escolhida com muita atenção ao meu tom de pele. O acabamento ficou suave e muito bonito.",
  },
] as const;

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
    alt: "Sala reservada para atendimentos de beleza",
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
  { label: "Serviços", href: "#servicos" },
  { label: "Resultados reais", href: "#resultados-reais" },
  { label: "Quem cuida de você", href: "#quem-cuida" },
  { label: "Conheça o studio", href: "#conheca" },
  { label: "Como Funciona", href: "#clinica" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Dúvidas Frequentes", href: "#faq" },
  { label: "Localização", href: "#localizacao" },
] as const;

// Menu do topo, na ordem da página. `inline` = aparece na barra em telas
// largas; todos aparecem no menu aberto pelo botão.
export const HEADER_LINKS = [
  { label: "Antes e depois", href: "#resultados", inline: true },
  { label: "Serviços", href: "#servicos", inline: true },
  { label: "Resultados reais", href: "#resultados-reais", inline: true },
  { label: "Quem cuida de você", href: "#quem-cuida", inline: true },
  { label: "Conheça o studio", href: "#conheca", inline: true },
  { label: "Como Funciona", href: "#clinica", inline: false },
  { label: "Avaliações", href: "#avaliacoes", inline: false },
  { label: "FAQ", href: "#faq", inline: true },
  { label: "Localização", href: "#localizacao", inline: true },
] as const;
