import { Star } from 'lucide-react'
import { salon, reviews } from '@/lib/salon'
import { Reveal } from '@/components/reveal'

function Stars({ label }: { label: string }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-accent text-accent" aria-hidden="true" />
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section id="opiniones" className="bg-secondary px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5">
          <p className="w-fit rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">Opiniones</p>
          <div className="flex items-end gap-3">
            <span className="font-serif text-8xl leading-none font-medium">{salon.rating}</span>
            <div className="flex flex-col gap-1 pb-2">
              <Stars label={`${salon.rating} de 5 estrellas`} />
              <span className="text-base md:text-sm text-muted-foreground">
                +{salon.reviewCount} reseñas en Google
              </span>
            </div>
          </div>
          <p className="font-serif text-2xl italic text-pretty">“Un lugar para volver a ti.”</p>
        </div>

        <ul className="flex flex-col gap-4 md:col-span-7">
          {reviews.map((review, index) => (
            <li key={`${review.author}-${index}`}>
              <Reveal delay={index * 80}>
                <figure className="flex flex-col gap-5 rounded-2xl border border-transparent bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-foreground/5 md:p-9">
                  <Stars label="5 de 5 estrellas" />
                  <blockquote className="text-lg leading-relaxed text-pretty">
                    {`“${review.text}”`}
                  </blockquote>
                  <figcaption className="flex items-center gap-3 text-base md:text-sm">
                    <span
                      className="flex size-10 items-center justify-center rounded-full bg-muted font-serif text-lg"
                      aria-hidden="true"
                    >
                      {review.author.charAt(0)}
                    </span>
                    <span className="flex flex-col">
                      <span className="font-medium">{review.author}</span>
                      <span className="text-muted-foreground">Cliente de Llum Estilistes</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
