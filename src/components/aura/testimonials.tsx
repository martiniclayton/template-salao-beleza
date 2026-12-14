import { GoogleReviews } from "./google-reviews";
import { CONTAINER, SectionHeading } from "./section-heading";

export function Testimonials() {
  return (
    <section
      id="avaliacoes"
      className="scroll-mt-24 border-y border-border bg-card py-16 md:py-24"
    >
      <div className={CONTAINER}>
        <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="AVALIAÇÕES" title="Prova real no Google">
            Conheça a avaliação pública da Beauty Clinic & Academy no Google.
          </SectionHeading>

          <GoogleReviews />
        </div>

        <div className="reveal mt-10 md:mt-14">
          <GoogleReviews />
        </div>
      </div>
    </section>
  );
}
