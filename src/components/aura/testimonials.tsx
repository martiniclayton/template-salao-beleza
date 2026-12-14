import { GoogleReviews } from "./google-reviews";
import { CONTAINER, SectionHeading } from "./section-heading";

export function Testimonials() {
  return (
    <section id="avaliacoes" className="scroll-mt-4 border-y border-border bg-card py-12 md:py-16">
      <div className={CONTAINER}>
        <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="AVALIAÇÕES" title="Prova real no Google">
            Conheça a avaliação pública da Beauty Clinic & Academy no Google.
          </SectionHeading>

          <GoogleReviews />
        </div>
      </div>
    </section>
  );
}
