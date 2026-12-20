const message =
  'Coloración a medida · Trato cercano · Cita directa por WhatsApp · Sin comisiones · Productos de calidad'

export function Ticker() {
  return (
    <div className="ticker overflow-x-hidden border-y border-border bg-secondary/60 py-4" aria-hidden="true">
      <div className="ticker-track flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground md:text-sm">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
            {message.split(' · ').map((item) => (
              <span key={item} className="flex items-center gap-8">
                {item}
                <span className="text-accent" aria-hidden="true">✳</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
