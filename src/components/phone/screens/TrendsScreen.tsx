import { ShieldCheck } from 'lucide-react'

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const SERIES = [
  { day: 0, low: 2, mid: 1, high: 0 },
  { day: 1, low: 1, mid: 2, high: 1 },
  { day: 2, low: 2, mid: 0, high: 0 },
  { day: 3, low: 3, mid: 2, high: 2 },
  { day: 4, low: 1, mid: 1, high: 0 },
  { day: 5, low: 0, mid: 1, high: 0 },
  { day: 6, low: 1, mid: 0, high: 0 },
]

/** Severity trends screen — placeholder for screen-trends.png. */
export function TrendsScreen() {
  const max = 7
  return (
    <div className="flex h-full w-full flex-col bg-cream px-4 pb-4 pt-11 text-ink">
      <div className="flex items-center gap-1.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-gradient">
          <ShieldCheck className="h-3.5 w-3.5 text-navy-deep" aria-hidden />
        </span>
        <span className="text-[13px] font-bold">Severity trends</span>
      </div>
      <p className="mt-1.5 text-[10.5px] text-ink-soft">Flags per day, stacked by severity.</p>

      <div className="mt-4 rounded-2xl bg-white p-3.5">
        <div className="flex h-36 items-end gap-2">
          {SERIES.map((d) => {
            const total = d.low + d.mid + d.high
            return (
              <div key={d.day} className="flex h-full flex-1 flex-col justify-end gap-[2px]">
                {d.high > 0 && (
                  <div
                    className="rounded-sm"
                    style={{
                      height: `${(d.high / max) * 100}%`,
                      backgroundColor: 'var(--color-sev-high)',
                    }}
                  />
                )}
                {d.mid > 0 && (
                  <div
                    className="rounded-sm"
                    style={{
                      height: `${(d.mid / max) * 100}%`,
                      backgroundColor: 'var(--color-sev-mid)',
                    }}
                  />
                )}
                <div
                  className="rounded-sm"
                  style={{
                    height: `${Math.max((d.low / max) * 100, total === 0 ? 2 : 4)}%`,
                    backgroundColor: 'var(--color-sev-low)',
                  }}
                />
              </div>
            )
          })}
        </div>
        <div className="mt-1.5 flex gap-2">
          {DAYS.map((d, i) => (
            <span key={i} className="flex-1 text-center text-[9px] text-ink-soft">
              {d}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 flex gap-3 text-[9.5px] text-ink-soft">
        {(
          [
            ['Low', 'var(--color-sev-low)'],
            ['Mid', 'var(--color-sev-mid)'],
            ['High', 'var(--color-sev-high)'],
          ] as const
        ).map(([label, color]) => (
          <span key={label} className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
            {label}
          </span>
        ))}
      </div>

      <div className="mt-auto rounded-2xl bg-white p-3.5">
        <p className="text-[11px] font-semibold">Thursday spike</p>
        <p className="mt-0.5 text-[10px] leading-snug text-ink-soft">
          Most flags came from one group chat between 8–9 PM.
        </p>
      </div>
    </div>
  )
}
