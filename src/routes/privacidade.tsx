import { createFileRoute } from "@tanstack/react-router";

import { BookingProvider } from "@/components/aura/booking";
import { LegalPage } from "@/components/aura/legal-page";
import { useScrollReveal } from "@/components/aura/reveal";
import { CLINIC } from "@/config/clinica";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: `Política de Privacidade | ${CLINIC.name}` },
      {
        name: "description",
        content: `Informações sobre dados pessoais, formulário de agendamento e direitos do titular na ${CLINIC.name}.`,
      },
    ],
  }),
  component: PrivacyRoute,
});

function PrivacyRoute() {
  useScrollReveal();

  return (
    <BookingProvider>
      <LegalPage
        eyebrow="Privacidade"
        title="Política de Privacidade"
        intro="Entenda como seus dados são utilizados para responder ao seu contato e organizar o agendamento."
        sections={[
          {
            title: "Dados coletados",
            paragraphs: [
              "O formulário de agendamento coleta nome, WhatsApp, serviço de interesse, profissional preferido e mensagem opcional. Esses dados são informados voluntariamente por você.",
            ],
          },
          {
            title: "Finalidade",
            paragraphs: [
              "Os dados são utilizados para responder ao seu contato, organizar a solicitação de agendamento e enviar informações relacionadas ao atendimento.",
            ],
          },
          {
            title: "Compartilhamento",
            paragraphs: [
              "A solicitação é direcionada ao WhatsApp do studio. O envio ocorre no aplicativo escolhido por você, que pode ter suas próprias regras de privacidade.",
            ],
          },
          {
            title: "Direitos do titular",
            paragraphs: [
              "Você pode solicitar confirmação de atendimento, acesso, correção, atualização ou exclusão dos dados, quando aplicável, além de outras informações previstas na LGPD.",
            ],
          },
          {
            title: "Contato",
            paragraphs: [
              `Para exercer direitos ou tirar dúvidas sobre privacidade, entre em contato pelo WhatsApp ${CLINIC.phone}.`,
            ],
          },
        ]}
      />
    </BookingProvider>
  );
}
