export const salon = {
  name: 'Llum Estilistes',
  tagline: 'Peluquería y Estética · Coloración, Corte y Tratamientos Capilares',
  phoneDisplay: '600 00 00 00',
  phoneHref: 'tel:+34600000000',
  instagramHandle: '@llumestilistes',
  instagramUrl: 'https://www.instagram.com/llumestilistes/',
  address: 'Carrer de Exemple, 24',
  city: '08912 Badalona',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Carrer+de+Exemple%2C+24%2C+08912+Badalona',
  rating: '4,9',
  reviewCount: 120,
}

export const WHATSAPP_PHONE = '34600000000'

export type DaySchedule = {
  label: string
  open: string | null
  close: string | null
}

// Indexed by JavaScript's Date.getDay(): 0 = domingo … 6 = sábado
export const scheduleByWeekday: Record<number, DaySchedule> = {
  0: { label: 'Domingo', open: null, close: null },
  1: { label: 'Lunes', open: null, close: null },
  2: { label: 'Martes', open: '9:30', close: '20:00' },
  3: { label: 'Miércoles', open: '9:30', close: '20:00' },
  4: { label: 'Jueves', open: '9:30', close: '20:00' },
  5: { label: 'Viernes', open: '9:30', close: '20:00' },
  6: { label: 'Sábado', open: '9:00', close: '14:30' },
}

export const weekOrder = [1, 2, 3, 4, 5, 6, 0]

export const services = [
  {
    id: 'corte-peinado',
    title: 'Corte y Peinado',
    audience: 'Corte',
    duration: '45–60 min',
    description:
      'Un corte pensado para ti, con asesoramiento de estilo y un acabado que acompaña tu día a día.',
  },
  {
    id: 'recogidos-eventos',
    title: 'Recogidos y Eventos',
    audience: 'Styling',
    duration: '45–75 min',
    description:
      'Peinados especiales con atención al detalle, pensados para acompañarte en cada celebración.',
  },
  {
    id: 'cejas-pestanas',
    title: 'Diseño de Cejas y Pestañas',
    audience: 'Estética',
    duration: '30–45 min',
    description:
      'Un diseño sutil y personalizado para realzar tu mirada respetando tus rasgos naturales.',
  },
] as const

export const reviews = [
  {
    author: 'Laura M.',
    text: 'Me asesoraron con mucha calma antes de decidir el color. El balayage quedó precioso y muy natural; ya tengo ganas de volver.',
  },
  {
    author: 'Carla G.',
    text: 'Un trato muy cercano y un espacio precioso. Salí encantada con el corte y con consejos fáciles para cuidar mi pelo en casa.',
  },
  {
    author: 'Marc R.',
    text: 'Pedí cita para un corte y fue todo muy fácil. Puntuales, atentos y el resultado justo como lo había explicado.',
  },
]

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}`

export function toMinutes(time: string) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function formatMinutes(total: number) {
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${h}:${m.toString().padStart(2, '0')}`
}
