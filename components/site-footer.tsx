import Link from 'next/link'
import { ventures } from '@/lib/ventures'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-serif text-sm font-semibold text-primary-foreground">
                N
              </span>
              <span className="text-sm font-medium tracking-tight">
                Jan Luca Nehrbass
              </span>
            </div>
            <p className="mt-5 max-w-sm leading-relaxed text-muted-foreground text-pretty">
              Unternehmerisches Denken im Einklang mit Natur, Gesellschaft und
              Fortschritt.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Bereiche
            </h3>
            <ul className="mt-5 space-y-3">
              {ventures.map((v) => (
                <li key={v.id}>
                  <Link
                    href={`/projekte/${v.id}`}
                    className="text-sm transition-colors hover:text-primary"
                  >
                    {v.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/ueber-mich"
                  className="text-sm transition-colors hover:text-primary"
                >
                  Über mich
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Kontakt
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:jan@nehrbass.com"
                  className="transition-colors hover:text-primary"
                >
                  jan@nehrbass.com
                </a>
              </li>
              <li className="text-muted-foreground">Deutschland</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {year} Jan Luca Nehrbass. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-foreground">
              Impressum
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
