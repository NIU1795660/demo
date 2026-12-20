import Image from 'next/image'
import { Reveal } from '@/components/reveal'

const values = [
  {
    title: 'Diagnóstico personalizado',
    text: 'Te escuchamos y analizamos tu cabello para recomendarte el cuidado que mejor se adapta a ti.',
  },
  {
    title: 'Productos de origen natural',
    text: 'Elegimos fórmulas y productos de calidad que cuidan tu cabello y respetan su equilibrio.',
  },
  {
    title: 'Confianza en cada visita',
    text: 'Te asesoramos con cercanía y transparencia para que disfrutes del resultado y del proceso.',
  },
]

export function About() {
  return (
    <section id="salon" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
          <Image
            src="/images/salon-detail.png"
            alt="Estilista peinando una melena ondulada con balayage en el salón"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="w-fit rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">El salón</p>
            <h2 className="font-serif text-4xl font-medium tracking-tight text-balance md:text-5xl">
              Tu cabello, en buenas manos
            </h2>
            <p className="leading-relaxed text-pretty text-muted-foreground">
              En Llum Estilistes creemos que cuidar el cabello empieza por entenderlo. Te ofrecemos
              asesoramiento cercano, técnicas cuidadas y productos seleccionados para que cada
              visita se sienta hecha para ti.
            </p>
          </div>

          <dl className="flex flex-col divide-y divide-border border-y border-border">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col gap-1 py-5">
                <dt className="font-serif text-xl font-medium">{value.title}</dt>
                <dd className="text-base md:text-sm leading-relaxed text-muted-foreground">{value.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
