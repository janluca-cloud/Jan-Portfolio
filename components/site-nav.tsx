'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { ventures } from '@/lib/ventures'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Start', href: '/#start' },
  { label: 'Bereiche', href: '/#bereiche' },
  ...ventures.map((v) => ({ label: v.name, href: `/projekte/${v.id}` })),
  { label: 'Über mich', href: '/ueber-mich' },
  { label: 'Kontakt', href: '/#kontakt' },
]

const desktopLinks = [
  { label: 'Bereiche', href: '/#bereiche' },
  { label: 'Über mich', href: '/ueber-mich' },
  { label: 'Kontakt', href: '/#kontakt' },
]

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-border/60 bg-background/80 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Jan Luca Nehrbass — Startseite"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-serif text-sm font-semibold text-primary-foreground">
            N
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:block">
            Jan Luca Nehrbass
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {desktopLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'text-sm transition-colors',
                  scrolled
                    ? 'text-muted-foreground hover:text-foreground'
                    : 'text-white/80 hover:text-white',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/#kontakt"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 md:inline-block"
          >
            Kontakt
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={cn(
          'fixed inset-0 top-[72px] z-40 origin-top bg-background transition-all duration-300 lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <ul className="flex flex-col gap-1 px-5 py-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-border/60 py-4 font-serif text-2xl tracking-tight text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
