import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CLINIC, TREATMENT_DATA, type Treatment } from "@/config/clinica";

import { BeforeAfter } from "./before-after";
import { useBooking } from "./booking";
import { Footer } from "./footer";
import { PillButton, pillButtonVariants } from "./pill-button";
import { revealDelay } from "./reveal";
import { CONTAINER, SectionHeading } from "./section-heading";
import { SiteNav } from "./site-nav";

const GENERIC_COMPARISON = {
  beforeSrc: "/media/resultado-antes-novo.jpeg",
  afterSrc: "/media/resultado-depois-novo.jpeg",
  beforeAlt: "Imagem ilustrativa antes do realce",
  afterAlt: "Imagem ilustrativa depois do realce",
} as const;

function EvaluationCondition() {
  return <p className="type-small text-center text-muted-foreground">{CLINIC.avaliacaoTexto}</p>;
}

function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <article className="aura-card group relative isolate flex aspect-[4/5] h-full flex-col overflow-hidden rounded-[20px] bg-muted">
      <img
        src={treatment.image}
        alt={treatment.imageAlt}
        loading="lazy"
        className="aura-card-img absolute inset-0 -z-20 size-full object-cover"
      />
      <div aria-hidden="true" className="bg-scrim-card absolute inset-0 -z-10" />
      <div className="mt-auto flex flex-col gap-2 p-6 text-primary-foreground">
        <h3 className="type-title">{treatment.title}</h3>
        <p className="type-small text-primary-foreground/85">{treatment.description}</p>
        {CLINIC.mostrarPrecos ? (
          <span className="text-sm font-medium">{treatment.price}</span>
        ) : null}
        <Link
          to="/servicos/$slug"
          params={{ slug: treatment.slug }}
          className={pillButtonVariants({ variant: "glass" }) + " mt-2 h-11 self-start px-5"}
        >
          Saiba mais
          <ArrowRight className="aura-arrow size-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function TreatmentPage({ treatment }: { treatment: Treatment }) {
  const { openBooking } = useBooking();
  const whatsappMessage = `Olá! Quero agendar um horário para ${treatment.title}.`;
  const whatsappUrl = `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const others = TREATMENT_DATA.filter((item) => item.slug !== treatment.slug);

  return (
    <>
      <SiteNav />
      <main>
        <section className="px-3 pt-3 sm:px-5 sm:pt-5">
          <div className="relative isolate mx-auto flex min-h-[560px] w-full max-w-[1400px] items-end overflow-hidden rounded-[20px]">
            <img
              src={treatment.image}
              alt={treatment.imageAlt}
              width={1200}
              height={900}
              className="hero-zoom absolute inset-0 -z-20 size-full object-cover"
            />
            <div aria-hidden="true" className="bg-scrim-strong absolute inset-0 -z-10" />
            <div className="flex w-full flex-col gap-6 px-6 py-14 text-primary-foreground sm:px-10 sm:py-16 md:px-16">
              <Link
                to="/"
                hash="servicos"
                className="aura-link type-small flex w-fit items-center gap-2 text-primary-foreground/85 [@media(hover:hover)_and_(pointer:fine)]:hover:text-primary-foreground"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Voltar aos serviços
              </Link>
              <div className="max-w-3xl">
                <h1
                  className="type-display hero-rise mt-5 text-primary-foreground"
                  style={revealDelay(80)}
                >
                  {treatment.title}
                </h1>
                <p
                  className="type-body hero-rise mt-5 max-w-2xl text-primary-foreground/85"
                  style={revealDelay(160)}
                >
                  {treatment.shortPhrase}
                </p>
                <div
                  className="hero-rise mt-7 flex flex-col items-start gap-3"
                  style={revealDelay(240)}
                >
                  <PillButton
                    variant="glass"
                    onClick={() => openBooking(treatment.title)}
                    aria-label={`Agendar horário para ${treatment.title}`}
                  >
                    Agendar horário
                  </PillButton>
                  <span className="type-small text-primary-foreground/85">
                    {CLINIC.avaliacaoTexto}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <SectionHeading
              eyebrow="O que é"
              title={treatment.title}
              className="reveal lg:col-span-5"
            >
              Uma visão geral do cuidado, para você chegar à avaliação com mais clareza.
            </SectionHeading>
            <div className="reveal flex flex-col gap-5 lg:col-span-7" style={revealDelay(80)}>
              {treatment.whatIs.map((paragraph) => (
                <p key={paragraph} className="type-body text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
            <SectionHeading
              eyebrow="Antes e depois"
              title="Comparação ilustrativa"
              className="reveal lg:col-span-5"
            >
              Imagens ilustrativas. Os resultados variam conforme a avaliação e o acompanhamento
              individual, sem promessa de resultado idêntico.
            </SectionHeading>
            <div className="reveal lg:col-span-7" style={revealDelay(80)}>
              <BeforeAfter {...(treatment.comparison ?? GENERIC_COMPARISON)} />
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <div className="reveal lg:col-span-5">
              <SectionHeading
                eyebrow="Para quem é indicado"
                title="Quando este cuidado faz sentido"
              >
                A indicação definitiva é alinhada individualmente no atendimento.
              </SectionHeading>
              <ul className="mt-8 flex flex-col gap-4">
                {treatment.indications.map((item) => (
                  <li key={item} className="flex gap-3 text-foreground">
                    <Check className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} />
                    <span className="type-small">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={CONTAINER}>
            <SectionHeading eyebrow="Como funciona" title="Etapas do cuidado" className="reveal">
              Um processo claro, com avaliação, planejamento e acompanhamento.
            </SectionHeading>
            <ol className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
              {treatment.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="aura-card reveal rounded-[20px] border border-border p-6"
                  style={revealDelay(index * 80)}
                >
                  <span className="type-eyebrow text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="type-title mt-5">{step.title}</h3>
                  <p className="type-small mt-3 text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-border bg-card py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <div className="reveal lg:col-span-5">
              <SectionHeading eyebrow="Duração e cuidados" title="Informações para o atendimento">
                A duração e os cuidados são confirmados no agendamento.
              </SectionHeading>
              <dl className="mt-8">
                <div className="rounded-[20px] border border-border p-5">
                  <dt className="type-eyebrow text-muted-foreground">Duração</dt>
                  <dd className="type-title mt-3">{treatment.duration}</dd>
                </div>
              </dl>
            </div>
            <div className="reveal grid gap-4 sm:grid-cols-2 lg:col-span-7" style={revealDelay(80)}>
              <div className="rounded-[20px] border border-border p-6">
                <h3 className="type-title">Cuidados antes</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {treatment.careBefore.map((item) => (
                    <li key={item} className="type-small text-muted-foreground">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[20px] border border-border p-6">
                <h3 className="type-title">Cuidados depois</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {treatment.careAfter.map((item) => (
                    <li key={item} className="type-small text-muted-foreground">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {CLINIC.mostrarPrecos ? (
          <section className="py-16 md:py-24">
            <div className={CONTAINER}>
              <div className="reveal flex flex-col gap-6 rounded-[20px] border border-border bg-card p-7 sm:p-10 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="type-eyebrow text-muted-foreground">Valores</span>
                  <p className="type-headline mt-4 text-foreground">{treatment.price}</p>
                </div>
                <p className="type-small max-w-lg text-muted-foreground">
                  O valor final depende da avaliação.
                </p>
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t border-border pt-8 pb-12 md:pt-12 md:pb-16">
          <div className={CONTAINER}>
            <div className="reveal flex flex-col items-center gap-5 rounded-[20px] bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
              <span className="type-eyebrow text-primary-foreground/75">Próximo passo</span>
              <h2 className="type-headline max-w-2xl">Agende um horário para {treatment.title}</h2>
              <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
                <PillButton
                  variant="glass"
                  onClick={() => openBooking(treatment.title)}
                  aria-label={`Agendar horário para ${treatment.title}`}
                >
                  Agendar horário
                </PillButton>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={pillButtonVariants({ variant: "glass" })}
                >
                  Conversar no WhatsApp
                </a>
              </div>
              <EvaluationCondition />
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card py-16 md:py-24">
          <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <div className="reveal lg:col-span-5">
              <SectionHeading eyebrow="Dúvidas frequentes" title="Sobre este serviço">
                Informações gerais para apoiar sua conversa com a equipe.
              </SectionHeading>
            </div>
            <Accordion
              type="single"
              collapsible
              defaultValue={treatment.faqs[0]?.question}
              className="reveal border-t border-border lg:col-span-7"
              style={revealDelay(80)}
            >
              {treatment.faqs.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="type-title gap-6 py-6 text-foreground hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="type-body pb-7 text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Outros serviços"
              title="Conheça outros serviços"
              className="reveal"
            >
              Explore opções de sobrancelhas, cílios, lábios, pele e laser.
            </SectionHeading>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
              {others.map((item, index) => (
                <div key={item.slug} className="reveal h-full" style={revealDelay(index * 80)}>
                  <TreatmentCard treatment={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
