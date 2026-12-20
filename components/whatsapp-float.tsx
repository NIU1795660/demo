import { MessageCircle } from 'lucide-react'
import { WHATSAPP_URL } from '@/lib/salon'

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed bottom-24 right-4 z-40 inline-flex size-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-foreground/10 transition-all duration-300 hover:-translate-y-1 hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:bottom-6 md:right-6"
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-foreground px-3 py-2 text-xs text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
        Escríbenos por WhatsApp
      </span>
    </a>
  )
}
