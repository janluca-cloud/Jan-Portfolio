interface Bar {
  label: string
  value: number
}

export function Co2Chart({
  bars,
  unit,
}: {
  bars: Bar[]
  unit: string
}) {
  const max = Math.max(...bars.map((b) => b.value))
  const min = Math.min(...bars.map((b) => b.value))
  const span = max - min || 1
  // Position of the zero line as a percentage from the left of the track.
  const zeroPct = (Math.max(0, -min) / span) * 100

  return (
    <div className="w-full">
      <div className="flex flex-col gap-5">
        {bars.map((bar) => {
          const isNegative = bar.value < 0
          const widthPct = (Math.abs(bar.value) / span) * 100
          return (
            <div key={bar.label} className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-foreground">
                  {bar.label}
                </span>
                <span
                  className={
                    isNegative
                      ? 'font-serif text-lg font-semibold text-primary'
                      : 'font-serif text-lg font-semibold text-foreground/70'
                  }
                >
                  {bar.value > 0 ? '+' : ''}
                  {bar.value.toLocaleString('de-DE', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="relative h-8 w-full rounded-md bg-secondary/70">
                {/* zero baseline */}
                <div
                  aria-hidden
                  className="absolute inset-y-0 z-10 w-px bg-border"
                  style={{ left: `${zeroPct}%` }}
                />
                <div
                  className={
                    isNegative
                      ? 'absolute inset-y-1 rounded bg-primary'
                      : 'absolute inset-y-1 rounded bg-accent'
                  }
                  style={
                    isNegative
                      ? { right: `${100 - zeroPct}%`, width: `${widthPct}%` }
                      : { left: `${zeroPct}%`, width: `${widthPct}%` }
                  }
                />
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-5 flex items-center gap-6 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-primary" />
          CO₂-Senke (negativ)
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
          CO₂-Emission (positiv)
        </span>
        <span className="ml-auto hidden sm:block">{unit}</span>
      </div>
    </div>
  )
}
