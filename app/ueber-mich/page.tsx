import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ventures } from '@/lib/ventures'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'Über mich — Jan Luca Nehrbass',
  description:
    'Jan Luca Nehrbass — Unternehmer und Ökonom aus dem Rhein-Main-Gebiet. Warum ich Unternehmen baue, die wirtschaftlich tragen und gesellschaftlich etwas bewegen.',
}

const principles = [
  {
    title: 'Verantwortung',
    text: 'Wirtschaftlicher Erfolg und gesellschaftlicher Nutzen sind für mich kein Widerspruch, sondern Bedingung füreinander.',
  },
  {
    title: 'Nachhaltigkeit',
    text: 'Ich messe Entscheidungen von heute an den Generationen von morgen – ökologisch, sozial und ökonomisch.',
  },
  {
    title: 'Machen',
    text: 'Ich übernehme lieber operative Verantwortung und setze Ideen in tragfähige Strukturen um, statt nur zu beraten.',
  },
  {
    title: 'Langfristigkeit',
    text: 'Ich baue an Werten, die Bestand haben, statt an kurzfristigen Effekten ohne Substanz.',
  },
]

const path = [
  {
    period: 'Heute',
    text: 'Ich baue und führe mehrere Unternehmen – von einer Schwimmschule über nachhaltige Rohstoffe bis zu Naturkapital im Wald.',
  },
  {
    period: 'Finanzwelt',
    text: 'Stationen im Asset Management (DekaBank), im Venture Capital (Rentenbank) und in der Immobilien­beratung haben mir beigebracht, wie Kapital und Werte wirklich entstehen.',
  },
  {
    period: 'Anfang',
    text: 'Mit unter 20 habe ich mein erstes eigenes Unternehmen gegründet – und gemerkt, dass mich das Gestalten mehr reizt als das Verwalten.',
  },
]

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <main>
        {/* Intro */}
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-44">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <Reveal>
              <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">
                Über mich
              </p>
              <h1 className="font-serif text-4xl font-semibold leading-[1.02] tracking-tight text-balance md:text-6xl">
                Ich baue Unternehmen, die tragen – wirtschaftlich und für die Gesellschaft.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
                Mein Name ist Jan Luca Nehrbass. Ich bin Unternehmer und Ökonom
                aus dem Rhein-Main-Gebiet. Am liebsten arbeite ich an Ideen, die
                sich anfangs unmöglich anfühlen – und die am Ende Menschen,
                Natur und Wirtschaft gleichzeitig weiterbringen.
              </p>
              <Link
                href="/#kontakt"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Kontakt aufnehmen
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about.webp"
                  alt="Person blickt über eine nachhaltige grüne Landschaft im Morgenlicht"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Persönliche Geschichte */}
        <section className="border-y border-border bg-secondary/40">
          <div className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl">
                Warum ich das mache.
              </h2>
              <div className="mt-8 flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground text-pretty">
                <p>
                  Angefangen hat alles mit einer einfachen Beobachtung: Vieles,
                  worüber in Meetings und Berichten gesprochen wird, wird nie
                  wirklich umgesetzt. Genau da wollte ich hin – nicht in die
                  Analyse, sondern in die Umsetzung.
                </p>
                <p>
                  Während des Studiums der Volkswirtschaftslehre habe ich in der
                  Finanzwelt gelernt, wie Kapital, Risiko und Werte
                  zusammenhängen. Parallel habe ich eigene Unternehmen aufgebaut
                  und dabei erlebt, was es heißt, Verantwortung für Menschen und
                  Ergebnisse zu tragen.
                </p>
                <p>
                  Heute verbinde ich beides. Ob Kinder schwimmen lernen,
                  Nutzhanf zu CO₂-negativen Rohstoffen wird oder Wälder als
                  Naturkapital neu gedacht werden – mich treibt die Frage an, wie
                  aus einer guten Idee etwas wird, das bleibt.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Prinzipien */}
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal className="mb-14 max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-balance md:text-5xl">
              Woran ich mich orientiere.
            </h2>
          </Reveal>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="flex flex-col gap-3">
                  <span className="font-serif text-3xl font-semibold text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg font-medium">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Mein Weg — verschlankt */}
        <section className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-4xl px-5 py-20 md:px-8 md:py-28">
            <Reveal className="mb-12 max-w-2xl">
              <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">
                Mein Weg
              </p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-balance md:text-5xl">
                Zwischen Finanzwelt und Unternehmertum.
              </h2>
            </Reveal>
            <div className="flex flex-col gap-px overflow-hidden rounded-2xl border border-border">
              {path.map((p, i) => (
                <Reveal key={p.period} delay={i * 90}>
                  <div className="grid gap-3 bg-card p-7 md:grid-cols-[140px_1fr] md:gap-8 md:p-9">
                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary md:pt-1">
                      {p.period}
                    </span>
                    <p className="text-base leading-relaxed text-muted-foreground text-pretty">
                      {p.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={120}>
              <p className="mt-8 text-sm leading-relaxed text-muted-foreground text-pretty">
                Studium der Economics an der Goethe-Universität Frankfurt.
                Ehrenamtlich als DLRG-Rettungsschwimmer und in der Kommunalpolitik
                aktiv.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Bereiche entdecken */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
            <h2 className="mb-8 font-serif text-2xl font-semibold tracking-tight md:text-3xl">
              Meine Bereiche
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ventures.map((v) => (
                <Link
                  key={v.id}
                  href={`/projekte/${v.id}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {v.category}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold tracking-tight">
                      {v.name}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
