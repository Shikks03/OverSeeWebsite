import { ShieldCheck, TrendingUp, Bell } from 'lucide-react'

const FLAGGED = [
  { word: 'sh1t', app: 'Chirp · 2:41 PM', sev: 'High', color: 'var(--color-sev-high)' },
  { word: 'g@go', app: 'Chirp · 1:17 PM', sev: 'Mid', color: 'var(--color-sev-mid)' },
  { word: 'p*nyeta', app: 'Messages · 11:02 AM', sev: 'High', color: 'var(--color-sev-high)' },
]

const WEEK = [22, 38, 30, 62, 44, 26, 34]

/** DOM-built parent dashboard — the hero screen and the screenshot placeholder. */
export function DashboardScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-cream px-4 pb-4 pt-11 text-ink">
      {/* app bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-gradient">
            <ShieldCheck className="h-3.5 w-3.5 text-navy-deep" aria-hidden />
          </span>
          <span className="text-[13px] font-bold">OverSee</span>
        </div>
        <Bell className="h-4 w-4 text-ink-soft" aria-hidden />
      </div>

      <p className="mt-4 text-[11px] text-ink-soft">Migo’s phone · today</p>
      <div className="mt-1.5 rounded-2xl bg-white p-3.5 shadow-[0_10px_30px_-18px_rgba(28,43,51,0.35)]">
        <div className="flex items-baseline justify-between">
          <span className="text-[22px] font-bold leading-none">3 flagged</span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
            style={{ backgroundColor: 'var(--color-sev-mid)' }}
          >
            Moderate
          </span>
        </div>
        <p className="mt-1.5 text-[10.5px] leading-snug text-ink-soft">
          2 English · 1 Filipino — all caught in disguised spellings
        </p>
      </div>

      <p className="mt-4 text-[11px] font-semibold">Flagged words</p>
      <ul className="mt-1.5 space-y-1.5">
        {FLAGGED.map((f) => (
          <li
            key={f.word}
            className="flex items-center justify-between rounded-xl bg-white px-3 py-2"
          >
            <div>
              <span className="text-[12px] font-bold tracking-wide">{f.word}</span>
              <p className="text-[9.5px] text-ink-soft">{f.app}</p>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-[9.5px] font-bold text-white"
              style={{ backgroundColor: f.color }}
            >
              {f.sev}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto rounded-2xl bg-white p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold">This week</span>
          <TrendingUp className="h-3.5 w-3.5 text-ink-soft" aria-hidden />
        </div>
        <div className="mt-2 flex h-12 items-end gap-1.5">
          {WEEK.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md"
              style={{
                height: `${h}%`,
                backgroundColor: i === 3 ? 'var(--color-brand-blue)' : 'var(--color-cream-warm)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
