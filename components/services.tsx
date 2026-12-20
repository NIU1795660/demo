import { services } from '@/lib/salon'
import { Reveal } from '@/components/reveal'

export function Services() {
  return (
    <section id="servicios" className="bg-secondary px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <p className="w-fit rounded-full border border-border bg-background/70 px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">Servicios</p>
            <h2 className="font-serif text-4xl font-medium tracking-tight text-balance md:text-5xl">
              Un ritual para cada momento
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-pretty text-muted-foreground">
            Cada servicio empieza escuchándote. Diagnosticamos las necesidades de tu cabello y
            recomendamos el cuidado y los productos más adecuados para ti.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.id}>
              <Reveal delay={Math.min(index * 70, 350)} className="h-full">
                <article className="group flex h-full flex-col gap-4 rounded-2xl border border-transparent bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-foreground/5 md:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-fit rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                      {service.audience}
                    </span>
                    <span className="text-xs tabular-nums text-muted-foreground">{service.duration}</span>
                  </div>
                  <h3 className="font-serif text-2xl leading-tight font-medium text-balance transition-colors group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground md:text-sm">{service.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-6 rounded-2xl bg-primary p-7 text-primary-foreground">
            <p className="font-serif text-2xl leading-tight italic text-balance">
              {'¿No sabes qué necesita tu cabello? Empezamos con un diagnóstico personalizado.'}
            </p>
            <a
              href="#cita"
              className="inline-flex min-h-13 w-fit items-center rounded-full bg-background px-6 py-3.5 text-base md:text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Reserva tu diagnóstico
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
