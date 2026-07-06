import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ventures } from '@/lib/ventures'
import { Reveal } from '@/components/reveal'

export function Ventures() {
  const [featured, ...rest] = ventures

  return (
    <section
      id="bereiche"
      className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32"
    >
      <Reveal className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">
            Die Bereiche
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
            Sieben Unternehmungen, ein gemeinsames Fundament.
          </h2>
        </div>
        <p className="max-w-sm text-lg leading-relaxed text-muted-foreground text-pretty md:pb-2">
          Jeder Bereich steht für sich – und doch verbindet sie derselbe
          Anspruch: Werte schaffen, die über den wirtschaftlichen Erfolg
          hinausreichen.
        </p>
      </Reveal>

      {/* Featured venture */}
      <Reveal>
        <Link
          href={`/projekte/${featured.id}`}
          className="group relative grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2"
        >
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
            <Image
              src={featured.image || '/placeholder.svg'}
              alt={featured.imageAlt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-background/90 font-serif text-lg font-semibold text-primary backdrop-blur">
              {featured.index}
            </span>
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent-foreground/70">
              {featured.category}
            </p>
            <h3 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-balance md:text-5xl">
              {featured.name}
            </h3>
            <p className="mt-5 text-lg font-medium text-primary text-pretty">
              {featured.tagline}
            </p>
            <p className="mt-5 leading-relaxed text-muted-foreground text-pretty">
              {featured.description}
            </p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
              Mehr erfahren
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </span>
          </div>
        </Link>
      </Reveal>

      {/* Grid of remaining ventures */}
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((venture, i) => (
          <Reveal key={venture.id} delay={(i % 3) * 90}>
            <Link
              href={`/projekte/${venture.id}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={venture.image || '/placeholder.svg'}
                  alt={venture.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
                <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 font-serif text-sm font-semibold text-primary backdrop-blur">
                  {venture.index}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-accent-foreground/70">
                  {venture.category}
                </p>
                <h3 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-balance">
                  {venture.name}
                </h3>
                <p className="mt-3 text-sm font-medium text-primary text-pretty">
                  {venture.tagline}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                  Mehr erfahren
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
