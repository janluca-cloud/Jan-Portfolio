'use client'

import { useState } from 'react'
import { Reveal } from '@/components/reveal'
import { ventures } from '@/lib/ventures'

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="kontakt" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">
            Kontakt
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
            Lassen Sie uns über die Zukunft sprechen.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            Ob Kooperation, Investment oder Austausch – schreiben Sie uns. Wir
            freuen uns auf Impulse, die Verantwortung und Wachstum verbinden.
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                E-Mail
              </dt>
              <dd className="mt-1 text-lg">
                <a
                  href="mailto:jan@nehrbass.com"
                  className="transition-colors hover:text-primary"
                >
                  jan@nehrbass.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Standort
              </dt>
              <dd className="mt-1 text-lg">Deutschland</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120}>
          {sent ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center">
              <h3 className="font-serif text-2xl font-semibold">Vielen Dank!</h3>
              <p className="mt-3 text-muted-foreground text-pretty">
                Ihre Nachricht ist eingegangen. Wir melden uns in Kürze bei
                Ihnen.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="rounded-2xl border border-border bg-card p-6 md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" required />
                <Field label="E-Mail" name="email" type="email" required />
              </div>
              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium" htmlFor="topic">
                  Bereich
                </label>
                <select
                  id="topic"
                  name="topic"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                >
                  <option value="">Allgemeine Anfrage</option>
                  {ventures.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-5">
                <label
                  className="mb-2 block text-sm font-medium"
                  htmlFor="message"
                >
                  Nachricht
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Nachricht senden
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
      />
    </div>
  )
}
