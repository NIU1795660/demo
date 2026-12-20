'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { salon } from '@/lib/salon'
import { Reveal } from '@/components/reveal'

const questions = [
  {
    question: '¿Cómo reservo cita?',
    answer:
      'Puedes solicitarla desde el formulario de esta página o escribirnos directamente por WhatsApp. Te confirmaremos disponibilidad y los detalles de tu servicio.',
  },
  {
    question: '¿Con qué antelación puedo cancelar?',
    answer:
      'Si necesitas cambiar o cancelar tu cita, avísanos con al menos 24 horas de antelación para que podamos ofrecer ese espacio a otra persona.',
  },
  {
    question: '¿Trabajáis con todo tipo de cabello?',
    answer:
      'Sí. Adaptamos el diagnóstico, la técnica y los productos a las necesidades de cada cabello. Si tienes dudas, cuéntanoslo al solicitar tu cita.',
  },
  {
    question: '¿Dónde está el salón?',
    answer: `${salon.address}, ${salon.city}. Puedes consultar la ubicación y cómo llegar desde el enlace a Google Maps.`,
  },
]

export function Faq() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0)

  return (
    <section id="preguntas" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12 md:gap-16">
        <Reveal className="flex flex-col gap-4 md:col-span-4">
          <p className="w-fit rounded-full border border-border px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Preguntas frecuentes
          </p>
          <h2 className="font-serif text-4xl font-medium tracking-tight text-balance md:text-5xl">
            Antes de tu visita
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            ¿Tienes alguna duda? Aquí encontrarás la información más útil para preparar tu cita.
          </p>
        </Reveal>

        <div className="md:col-span-8">
          <div className="divide-y divide-border border-y border-border">
            {questions.map((item, index) => {
              const isOpen = openQuestion === index
              const panelId = `faq-answer-${index}`
              return (
                <Reveal key={item.question} delay={index * 70}>
                  <div className="py-1">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenQuestion(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-5 py-5 text-left font-serif text-xl font-medium transition-colors hover:text-primary md:text-2xl"
                      >
                        {item.question}
                        <ChevronDown
                          className={`size-5 shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      className="faq-panel"
                      data-open={isOpen}
                      aria-hidden={!isOpen}
                    >
                      <div>
                        <p className="max-w-2xl pb-5 pr-8 leading-relaxed text-muted-foreground">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
