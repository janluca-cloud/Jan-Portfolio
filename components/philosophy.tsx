import { Leaf, Compass, Users, Sprout } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { CountUp } from '@/components/count-up'

const values = [
  {
    icon: Leaf,
    title: 'Nachhaltigkeit',
    text: 'Ökologische Verantwortung ist kein Zusatz, sondern Ausgangspunkt jeder Entscheidung.',
  },
  {
    icon: Compass,
    title: 'Weitblick',
    text: 'Langfristige Wertschöpfung statt kurzfristiger Effekte – im Einklang mit kommenden Generationen.',
  },
  {
    icon: Users,
    title: 'Gemeinschaft',
    text: 'Fortschritt entsteht im Zusammenspiel von Wirtschaft, Politik und Gesellschaft.',
  },
  {
    icon: Sprout,
    title: 'Wachstum',
    text: 'Intelligente Strukturen, die Menschen, Ideen und Ressourcen sinnvoll verbinden.',
  },
]

const stats = [
  { value: '7', label: 'Geschäftsbereiche' },
  { value: '100%', label: 'Fokus auf Nachhaltigkeit' },
  { value: '∞', label: 'Denken in Kreisläufen' },
]

export function Philosophy() {
  return (
    <section id="haltung" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary-foreground/60">
            Die Haltung
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
            Fortschritt im Einklang mit Natur und Gesellschaft.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/75 text-pretty">
            Was alle Unternehmungen verbindet, ist eine klare Überzeugung:
            Wirtschaftlicher Erfolg und Verantwortung sind keine Gegensätze,
            sondern Voraussetzung füreinander.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <Reveal
              key={value.title}
              delay={i * 90}
              className="bg-primary p-8"
            >
              <value.icon className="h-7 w-7 text-accent" strokeWidth={1.5} />
              <h3 className="mt-6 font-serif text-2xl font-semibold">
                {value.title}
              </h3>
              <p className="mt-3 leading-relaxed text-primary-foreground/70">
                {value.text}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-8 border-t border-primary-foreground/15 pt-16 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 120} className="text-center">
              <p className="font-serif text-6xl font-semibold tracking-tight md:text-7xl">
                <CountUp value={stat.value} />
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.15em] text-primary-foreground/60">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
