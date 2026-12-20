'use client'

import { useEffect, useState } from 'react'
import { formatMinutes, scheduleByWeekday, toMinutes } from '@/lib/salon'

type Status = { isOpen: true } | { isOpen: false; nextOpening: string }

function getStatus(now: Date): Status {
  const today = scheduleByWeekday[now.getDay()]
  const currentMinutes = now.getHours() * 60 + now.getMinutes()

  if (today.open && today.close) {
    const opening = toMinutes(today.open)
    const closing = toMinutes(today.close)
    if (currentMinutes >= opening && currentMinutes < closing) return { isOpen: true }
  }

  for (let offset = 0; offset < 7; offset += 1) {
    const date = new Date(now)
    date.setDate(now.getDate() + offset)
    const schedule = scheduleByWeekday[date.getDay()]
    if (!schedule.open) continue

    const opening = toMinutes(schedule.open)
    if (offset > 0 || opening > currentMinutes) {
      const dayLabel = offset === 0
        ? 'hoy'
        : date.toLocaleDateString('es-ES', { weekday: 'long' })
      return { isOpen: false, nextOpening: `Abre ${dayLabel} a las ${formatMinutes(opening)}` }
    }
  }

  return { isOpen: false, nextOpening: 'Consulta nuestro horario' }
}

export function HoursStatus() {
  const [status, setStatus] = useState<Status | null>(null)

  useEffect(() => {
    const update = () => setStatus(getStatus(new Date()))
    update()
    const interval = window.setInterval(update, 60_000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <p
      aria-live="polite"
      aria-atomic="true"
      className="inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-sm text-muted-foreground"
    >
      {status?.isOpen ? (
        <>
          <span className="size-2 rounded-full bg-emerald-600 animate-pulse" aria-hidden="true" />
          <span className="font-medium text-foreground">Abierto ahora</span>
        </>
      ) : (
        <>
          <span className="size-2 rounded-full bg-muted-foreground/50" aria-hidden="true" />
          <span className="font-medium text-foreground">Cerrado</span>
          <span>{status ? `· ${status.nextOpening}` : '· Horario del salón'}</span>
        </>
      )}
    </p>
  )
}
