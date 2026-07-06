import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react'
import { ventures, getVenture, type VentureSection } from '@/lib/ventures'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { Reveal } from '@/components/reveal'
import { Co2Chart } from '@/components/co2-chart'

const shell = 'mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24'
const heading =
  'font-serif text-3xl font-semibold tracking-tight text-balance md:text-4xl'

function gridColsClass(count: number) {
  if (count >= 4) return 'sm:grid-cols-2 lg:grid-cols-4'
  if (count === 3) return 'md:grid-cols-3'
  return 'md:grid-cols-2'
}

function VentureSectionBlock({
  section,
  zebra,
}: {
  section: VentureSection
  zebra: boolean
}) {
  const band = zebra ? 'border-t border-border bg-secondary/40' : 'border-t border-border'

  if (section.kind === 'intro') {
    return (
      <section className={band}>
        <div className={shell}>
          <Reveal>
            {section.eyebrow && (
              <p className="text-xs uppercase tracking-[0.25em] text-primary">
                {section.eyebrow}
              </p>
            )}
            <h2 className={`mt-4 max-w-3xl ${heading}`}>{section.title}</h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground/80 text-pretty">
              {section.body}
            </p>
          </Reveal>
          {section.stats && (
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {section.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-border bg-card p-7">
                    <p className="font-serif text-4xl font-semibold tracking-tight text-primary md:text-5xl">
                      {s.value}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    )
  }

  if (section.kind === 'columns') {
    return (
      <section className={band}>
        <div className={shell}>
          <Reveal>
            <h2 className={`max-w-2xl ${heading}`}>{section.title}</h2>
            {section.intro && (
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground/80 text-pretty">
                {section.intro}
              </p>
            )}
          </Reveal>
          <div className={`mt-12 grid gap-6 ${gridColsClass(section.columns.length)}`}>
            {section.columns.map((col, i) => (
              <Reveal key={col.heading} delay={(i % 4) * 100}>
                <div
                  className={
                    col.accent
                      ? 'flex h-full flex-col gap-4 rounded-2xl border border-primary/25 bg-primary/5 p-7'
                      : 'flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7'
                  }
                >
                  <p
                    className={
                      col.accent
                        ? 'text-xs uppercase tracking-[0.2em] text-primary'
                        : 'text-xs uppercase tracking-[0.2em] text-muted-foreground'
                    }
                  >
                    {col.heading}
                  </p>
                  {col.items.map((item) => (
                    <div key={item.title}>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (section.kind === 'chart') {
    return (
      <section className={band}>
        <div className={shell}>
          <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-center md:gap-16">
            <Reveal>
              <div>
                <h2 className={heading}>{section.title}</h2>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {section.note}
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-2xl border border-border bg-card p-7 md:p-8">
                <Co2Chart bars={section.bars} unit={section.unit} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    )
  }

  if (section.kind === 'table') {
    return (
      <section className={band}>
        <div className={shell}>
          <Reveal>
            {section.eyebrow && (
              <p className="text-xs uppercase tracking-[0.25em] text-primary">
                {section.eyebrow}
              </p>
            )}
            <h2 className={`mt-4 max-w-2xl ${heading}`}>{section.title}</h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-border">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-secondary/60">
                    {section.head.map((h) => (
                      <th
                        key={h}
                        className="px-6 py-4 text-xs uppercase tracking-[0.15em] text-muted-foreground"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.rows.map((row) => (
                    <tr
                      key={row.cells[0]}
                      className={
                        row.highlight
                          ? 'border-t border-border bg-primary/10'
                          : 'border-t border-border bg-card'
                      }
                    >
                      {row.cells.map((cell, ci) => (
                        <td
                          key={ci}
                          className={
                            ci === 0
                              ? row.highlight
                                ? 'px-6 py-4 font-medium text-primary'
                                : 'px-6 py-4 font-medium text-foreground'
                              : 'px-6 py-4 font-serif text-lg text-foreground'
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          {section.note && (
            <Reveal>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground text-pretty">
                {section.note}
              </p>
            </Reveal>
          )}
        </div>
      </section>
    )
  }

  if (section.kind === 'steps') {
    return (
      <section className={band}>
        <div className={shell}>
          <Reveal>
            {section.eyebrow && (
              <p className="text-xs uppercase tracking-[0.25em] text-primary">
                {section.eyebrow}
              </p>
            )}
            <h2 className={`mt-4 ${heading}`}>{section.title}</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {section.steps.map((step, i) => (
              <Reveal key={step.index} delay={(i % 5) * 90}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  <span className="font-serif text-3xl font-semibold text-accent">
                    {step.index}
                  </span>
                  <p className="mt-3 font-medium text-foreground">{step.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (section.kind === 'features') {
    return (
      <section className={band}>
        <div className={shell}>
          <Reveal>
            {section.eyebrow && (
              <p className="text-xs uppercase tracking-[0.25em] text-primary">
                {section.eyebrow}
              </p>
            )}
            <h2 className={`mt-4 ${heading}`}>{section.title}</h2>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 90}>
                <div className="flex h-full flex-col bg-card p-7">
                  {item.index ? (
                    <span className="font-serif text-2xl font-semibold text-accent">
                      {item.index}
                    </span>
                  ) : (
                    <span className="h-1.5 w-8 rounded-full bg-accent" />
                  )}
                  <p className="mt-3 font-medium text-foreground">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
            {section.highlight && (
              <Reveal delay={180}>
                <div className="flex h-full flex-col justify-center bg-primary p-7 text-primary-foreground">
                  <p className="font-serif text-xl font-semibold leading-snug text-balance">
                    {section.highlight.title}
                  </p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {section.highlight.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm leading-relaxed text-primary-foreground/90"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    )
  }

  // contact
  return (
    <section className={band}>
      <div className={shell}>
        <Reveal>
          <div className="grid gap-10 rounded-3xl border border-border bg-card p-8 md:grid-cols-[1.4fr_1fr] md:p-12">
            <div>
              <h2 className={heading}>{section.title}</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/80 text-pretty">
                {section.body}
              </p>
              {(section.phone || section.location) && (
                <div className="mt-6 flex flex-col gap-3 text-sm">
                  {section.phone && (
                    <a
                      href={`tel:${section.phone.replace(/\s/g, '')}`}
                      className="inline-flex items-center gap-2.5 text-foreground transition-colors hover:text-primary"
                    >
                      <Phone className="h-4 w-4 text-primary" />
                      {section.phone}
                    </a>
                  )}
                  {section.location && (
                    <span className="inline-flex items-center gap-2.5 text-muted-foreground">
                      <MapPin className="h-4 w-4 text-primary" />
                      {section.location}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4 rounded-2xl bg-secondary/60 p-7">
              {section.contacts.map((c) => (
                <div key={c.email}>
                  <p className="font-serif text-lg font-semibold tracking-tight">
                    {c.name}
                  </p>
                  {c.role && (
                    <p className="mt-0.5 text-sm text-muted-foreground">{c.role}</p>
                  )}
                  <a
                    href={`mailto:${c.email}`}
                    className="mt-1.5 inline-flex items-center gap-2.5 text-sm text-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="h-4 w-4 text-primary" />
                    {c.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function generateStaticParams() {
  return ventures.map((v) => ({ slug: v.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const venture = getVenture(slug)
  if (!venture) return { title: 'Bereich nicht gefunden' }
  return {
    title: `${venture.name} — Jan Luca Nehrbass`,
    description: venture.tagline,
  }
}

export default async function VenturePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const venture = getVenture(slug)
  if (!venture) notFound()

  const others = ventures.filter((v) => v.id !== venture.id)

  return (
    <>
      <SiteNav />
      <main>
        {/* Hero */}
        <section className="relative flex min-h-[70vh] items-end overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={venture.image || '/placeholder.svg'}
              alt={venture.imageAlt}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/45 to-foreground/50" />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-32 md:px-8 md:pb-20">
            <Link
              href="/#bereiche"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Alle Bereiche
            </Link>
            <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/75">
              <span className="font-serif text-base text-accent">
                {venture.index}
              </span>
              {venture.category}
            </p>
            <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-white text-balance md:text-7xl">
              {venture.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 text-pretty md:text-xl">
              {venture.tagline}
            </p>
          </div>
        </section>

        {/* Detail */}
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
            <Reveal>
              <div className="space-y-6">
                {venture.detail.map((p, i) => (
                  <p
                    key={i}
                    className="text-lg leading-relaxed text-foreground/80 text-pretty"
                  >
                    {p}
                  </p>
                ))}
                <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
                  {venture.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-2xl border border-border bg-card p-7 md:p-8">
                <h2 className="font-serif text-2xl font-semibold tracking-tight">
                  Im Fokus
                </h2>
                <ul className="mt-6 flex flex-col gap-6">
                  {venture.highlights.map((h) => (
                    <li key={h.title}>
                      <p className="flex items-center gap-2 font-medium text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {h.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {h.text}
                      </p>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#kontakt"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Kontakt aufnehmen
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Erweiterte Inhalte aus den Onepagern */}
        {venture.extended?.sections.map((section, si) => (
          <VentureSectionBlock key={si} section={section} zebra={si % 2 === 0} />
        ))}

        {/* Weitere Bereiche */}
        <section className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
            <h2 className="mb-8 font-serif text-2xl font-semibold tracking-tight md:text-3xl">
              Weitere Bereiche
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <Link
                  key={o.id}
                  href={`/projekte/${o.id}`}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={o.image || '/placeholder.svg'}
                      alt={o.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {o.category}
                      </p>
                      <p className="mt-1 font-serif text-lg font-semibold tracking-tight">
                        {o.name}
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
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
