import { CLINIC } from "@/config/clinica";

import { revealDelay } from "./reveal";
import { CONTAINER, SectionHeading } from "./section-heading";

export function Technologies() {
  return (
    <section
      aria-label="Técnicas e cuidado"
      className="border-y border-border bg-card py-16 md:py-24"
    >
      <div className={CONTAINER}>
        <SectionHeading
          eyebrow="TÉCNICAS E CUIDADO"
          title="Precisão e ativos pensados para cada detalhe"
          className="reveal"
        >
          Técnicas atualizadas, pigmentos e produtos selecionados para entregar acabamento natural,
          segurança e durabilidade.
        </SectionHeading>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {CLINIC.technologies.map((technology, index) => (
            <li
              key={technology.name}
              className="aura-card reveal rounded-[20px] border border-border bg-background p-6"
              style={revealDelay(index * 80)}
            >
              <span className="type-eyebrow text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="type-title mt-5 text-foreground">{technology.name}</h3>
              <p className="type-small mt-3 text-muted-foreground">{technology.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
