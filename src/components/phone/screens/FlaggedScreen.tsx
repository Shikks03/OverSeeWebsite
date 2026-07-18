import { ShieldCheck, ChevronRight } from 'lucide-react'

const ROWS = [
  { word: 'sh1t', match: 'shit', sev: 'High · 8', color: 'var(--color-sev-high)', app: 'Chirp' },
  { word: 'g@go', match: 'gago', sev: 'Mid · 5', color: 'var(--color-sev-mid)', app: 'Chirp' },
  { word: 'p*nyeta', match: 'punyeta', sev: 'High · 7', color: 'var(--color-sev-high)', app: 'Messages' },
  { word: 'b0bo', match: 'bobo', sev: 'Low · 3', color: 'var(--color-sev-low)', app: 'Comments' },
]

/** Flagged-words detail screen — placeholder for screen-flagged.png. */
export function FlaggedScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-cream px-4 pb-4 pt-11 text-ink">
      <div className="flex items-center gap-1.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-gradient">
          <ShieldCheck className="h-3.5 w-3.5 text-navy-deep" aria-hidden />
        </span>
        <span className="text-[13px] font-bold">Flagged words</span>
      </div>
      <p className="mt-1.5 text-[10.5px] text-ink-soft">
        Every match shows the disguised form and what it matched to.
      </p>
      <ul className="mt-3 space-y-1.5">
        {ROWS.map((r) => (
          <li key={r.word} className="rounded-xl bg-white px-3 py-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-bold tracking-wide">{r.word}</span>
              <span
                className="rounded-full px-2 py-0.5 text-[9.5px] font-bold text-white"
                style={{ backgroundColor: r.color }}
              >
                {r.sev}
              </span>
            </div>
            <p className="mt-0.5 text-[10px] text-ink-soft">
              matched “{r.match}” · {r.app}
            </p>
          </li>
        ))}
      </ul>
      <button className="mt-auto flex items-center justify-center gap-1 rounded-xl bg-white py-2 text-[11px] font-semibold text-blue-text">
        See scoring rules <ChevronRight className="h-3 w-3" aria-hidden />
      </button>
    </div>
  )
}
