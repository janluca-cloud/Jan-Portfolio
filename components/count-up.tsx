'use client'

import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  value: string
  duration?: number
  className?: string
}

/**
 * Zählt eine führende Zahl beim Sichtbarwerden hoch und behält
 * Präfix/Suffix (z. B. "%") sowie nicht-numerische Werte (z. B. "∞") bei.
 */
export function CountUp({ value, duration = 1600, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  const match = value.match(/^(\D*)(\d+)(.*)$/)
  const prefix = match?.[1] ?? ''
  const target = match ? Number.parseInt(match[2], 10) : null
  const suffix = match?.[3] ?? ''

  useEffect(() => {
    if (target === null) return
    const node = ref.current
    if (!node) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReduced) {
      setDisplay(`${prefix}${target}${suffix}`)
      return
    }

    let raf = 0
    let started = false

    const animate = (start: number) => {
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplay(`${prefix}${Math.round(target * eased)}${suffix}`)
        if (progress < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true
          animate(performance.now())
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, prefix, suffix, duration])

  return (
    <span ref={ref} className={className}>
      {target === null ? value : display}
    </span>
  )
}
