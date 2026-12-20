'use client'

import { X } from 'lucide-react'
import { useState } from 'react'

export function DemoBanner() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <aside className="relative bg-primary px-10 py-2 text-center text-xs leading-relaxed tracking-wide text-primary-foreground md:text-sm">
      Demo de muestra · Los colores, fotos, horarios y textos se adaptan por completo a tu salón
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Cerrar aviso de demostración"
        className="absolute right-2 top-1.5 inline-flex size-7 items-center justify-center rounded-full text-primary-foreground/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </aside>
  )
}
