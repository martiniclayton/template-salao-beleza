import { REVIEWS } from "./content";
import { GoogleReviews, Stars } from "./google-reviews";
import { revealDelay } from "./reveal";
import { CONTAINER, SectionHeading } from "./section-heading";

export function Testimonials() {
  return (
    <section id="avaliacoes" className="scroll-mt-4 border-y border-border bg-card py-12 md:py-16">
      <div className={CONTAINER}>
        <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="AVALIAÇÕES" title="Prova real no Google">
            Conheça a avaliação pública do Studio Aura no Google.
          </SectionHeading>

          <GoogleReviews />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:mt-14">
          {REVIEWS.map((review, index) => (
            <article
              key={`${review.name}-${review.date}`}
              className="aura-card reveal flex flex-col gap-5 rounded-[20px] border border-border bg-background p-6"
              style={revealDelay(index * 80)}
            >
              <Stars />
              <p className="type-body text-muted-foreground">{review.text}</p>
              <footer className="mt-auto flex flex-col gap-1">
                <span className="type-title text-foreground">{review.name}</span>
                <span className="type-small text-muted-foreground">
                  {review.service} · {review.date}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
