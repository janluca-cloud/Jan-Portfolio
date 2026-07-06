'use client'

import Image from 'next/image'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section id="start" className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.webp"
          alt="Nachhaltige Landschaft mit Solaranlagen, Wald und Windrädern im Abendlicht"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/45 to-foreground/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-5 pb-10 pt-32 md:px-8 md:pt-40">
        <div className="max-w-4xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Unternehmen für eine nachhaltige Zukunft
          </p>
          <h1 className="font-serif text-[13vw] font-semibold leading-[0.95] tracking-tight text-white text-balance sm:text-7xl md:text-8xl lg:text-[7.5rem]">
            Jan Luca
            <br />
            Nehrbass
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/85 text-pretty md:text-xl">
            Unternehmerisches Denken im Einklang mit Natur, Gesellschaft und
            Fortschritt. Sieben Bereiche, eine Haltung: Verantwortung schafft
            Wert.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#swim-for-kids"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
            >
              Bereiche entdecken
            </a>
            <a
              href="#kontakt"
              className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Kontakt aufnehmen
            </a>
          </div>
        </div>

        <div className="mt-16 flex items-center gap-3 text-white/70">
          <ArrowDown className="h-4 w-4 animate-bounce" />
          <span className="text-xs uppercase tracking-[0.2em]">Scrollen</span>
        </div>
      </div>
    </section>
  )
}
