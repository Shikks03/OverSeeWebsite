import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Camera } from 'lucide-react'
import { FeedScreen, EXTRACTED_WORDS } from '../components/phone/screens/FeedScreen'

/** Inner screen dimensions (PhoneFrame minus bezel padding). */
const SCREEN_W = 280

interface Box {
  left: number
  top: number
  width: number
  height: number
}

/**
 * Measures the feed's `[data-ocr]` lines at runtime so the OCR boxes snap
 * exactly around real rendered text (scale-aware — works inside the
 * transformed persistent phone and the scaled fallback cards alike).
 */
function useOcrBoxes(rootRef: React.RefObject<HTMLDivElement | null>) {
  const [boxes, setBoxes] = useState<Box[]>([])
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    let raf = 0
    const measure = () => {
      const layer = root.querySelector<HTMLElement>('[data-feed-layer]')
      if (!layer) return
      const base = layer.getBoundingClientRect()
      if (base.width === 0) return
      const scale = base.width / SCREEN_W
      const next = Array.from(layer.querySelectorAll<HTMLElement>('[data-ocr]')).map((t) => {
        const r = t.getBoundingClientRect()
        return {
          left: (r.left - base.left) / scale - 4,
          top: (r.top - base.top) / scale - 3,
          width: r.width / scale + 8,
          height: r.height / scale + 6,
        }
      })
      setBoxes(next)
    }
    raf = requestAnimationFrame(measure)
    document.fonts?.ready.then(() => requestAnimationFrame(measure))
    return () => cancelAnimationFrame(raf)
  }, [rootRef])
  return boxes
}

const HIDDEN: CSSProperties = { opacity: 0, visibility: 'hidden' }
const SHOWN: CSSProperties = { opacity: 1, visibility: 'visible' }

/**
 * All four beat states of the phone screen, layered. In animated mode
 * (no `staticBeat`) every layer starts CSS-hidden except the feed and the
 * Pipeline's GSAP timeline drives them. With `staticBeat`, renders that
 * beat's END state for the stacked mobile / reduced-motion fallback.
 */
export function PipelineScreens({
  staticBeat,
  onBoxesReady,
}: {
  staticBeat?: 1 | 2 | 3 | 4
  /** Fired once the measured OCR boxes are in the DOM — the pinned timeline rebuilds to pick them up. */
  onBoxesReady?: () => void
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const boxes = useOcrBoxes(rootRef)
  const isStatic = staticBeat !== undefined

  useLayoutEffect(() => {
    if (boxes.length > 0) onBoxesReady?.()
  }, [boxes.length, onBoxesReady])

  // Per-layer style resolution for static mode; animated mode leaves GSAP in charge.
  const layer = (visibleIn: number[], animatedDefault: CSSProperties = HIDDEN): CSSProperties =>
    isStatic ? (visibleIn.includes(staticBeat) ? SHOWN : HIDDEN) : animatedDefault

  const feedDim: CSSProperties =
    isStatic && staticBeat === 2 ? { opacity: 0.45, filter: 'saturate(0.25)' } : {}

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden bg-white">
      {/* ── feed (beats 1–2) ─────────────────────────────────────────── */}
      <div
        data-feed-layer
        className="pp-feed absolute inset-0"
        style={{ ...layer([1, 2], SHOWN), ...feedDim }}
      >
        <FeedScreen live={!isStatic} />
      </div>

      {/* shutter flash */}
      <div className="pp-flash pointer-events-none absolute inset-0 z-10 bg-white" style={HIDDEN} />

      {/* capture frame + badge (beat 1 end) */}
      <div className="pp-capframe pointer-events-none absolute inset-2 z-10 rounded-[28px] border-2 border-brand-blue-light" style={layer([1])} />
      <div
        className="pp-badge absolute right-4 top-12 z-10 flex items-center gap-1.5 rounded-full bg-navy-deep/85 px-2.5 py-1 backdrop-blur-sm"
        style={layer([1])}
      >
        <Camera className="h-3 w-3 text-brand-blue-light" aria-hidden />
        <span className="text-[9.5px] font-bold tracking-wide text-white">Captured</span>
      </div>

      {/* ── OCR boxes + extracted sheet (beat 2) ─────────────────────── */}
      <div className="absolute inset-0 z-10">
        {boxes.map((b, i) => (
          <div
            key={i}
            className="pp-box absolute rounded-md border-[1.5px] border-brand-blue shadow-[0_0_14px_rgba(91,203,255,0.55)]"
            style={{ ...b, position: 'absolute', ...layer([2]) }}
          />
        ))}
      </div>
      <div
        className="pp-sheet absolute inset-x-0 bottom-0 z-20 rounded-t-3xl bg-navy-deep px-4 pb-5 pt-4"
        style={layer([2])}
      >
        <p className="text-[10px] font-bold tracking-wide text-brand-blue-light">TEXT FOUND ON SCREEN</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {EXTRACTED_WORDS.map((w) => (
            <span
              key={w}
              className="rounded-lg bg-white/10 px-2 py-1 text-[10.5px] font-medium text-white"
            >
              {w}
            </span>
          ))}
        </div>
      </div>

      {/* ── match view (beat 3) ──────────────────────────────────────── */}
      <div className="pp-match absolute inset-0 z-20 flex flex-col bg-cream px-5 pb-6 pt-14" style={layer([3])}>
        <p className="text-[11px] font-bold text-ink-soft">Fuzzy match</p>
        <p className="mt-1 text-[10px] leading-snug text-ink-soft">
          Levenshtein compares the disguised word to known terms.
        </p>
        <div className="flex flex-1 flex-col items-center justify-center pb-16">
          <div className="flex w-full items-center justify-center gap-6">
            <span
              className="pp-flagged rounded-xl border-2 px-4 py-2.5 text-[19px] font-bold tracking-wide text-ink"
              style={{ borderColor: 'var(--color-sev-high)' }}
            >
              sh1t
            </span>
            <span className="pp-clean rounded-xl border-2 border-hairline bg-white px-4 py-2.5 text-[19px] font-bold tracking-wide text-ink" style={layer([3])}>
              shit
            </span>
          </div>
          {/* the 1 → i edit */}
          <svg className="mt-4 h-10 w-40 overflow-visible" viewBox="0 0 160 40" aria-hidden>
            <path
              className="pp-connector"
              d="M 40 4 C 40 26, 120 26, 120 4"
              fill="none"
              stroke="var(--color-brand-blue)"
              strokeWidth="2"
              strokeDasharray="140"
              strokeDashoffset={isStatic ? 0 : 140}
              style={layer([3], SHOWN)}
            />
          </svg>
          <span className="pp-edit rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ink shadow-sm" style={layer([3])}>
            1 <span className="text-ink-soft">→</span> i · edit distance 1
          </span>
          <span
            className="pp-matchtag mt-7 rounded-full px-4 py-1.5 text-[12px] font-bold text-navy-deep"
            style={{ background: 'var(--brand-gradient)', ...layer([3]) }}
          >
            MATCH
          </span>
        </div>
      </div>

      {/* ── score view (beat 4) ──────────────────────────────────────── */}
      <div className="pp-score absolute inset-0 z-20 flex flex-col bg-cream px-5 pb-6 pt-14" style={layer([4])}>
        <p className="text-[11px] font-bold text-ink-soft">Severity score</p>
        <div className="flex flex-1 flex-col items-center justify-center pb-10">
          <div className="relative">
            <span className="text-[30px] font-bold tracking-wide text-ink">shit</span>
            <span
              className="pp-chip absolute -right-14 -top-7 rounded-xl px-3 py-1.5 text-[13px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(232,102,60,0.7)]"
              style={{ backgroundColor: 'var(--color-sev-high)', ...layer([4]) }}
            >
              High · 8
            </span>
          </div>
          <p className="pp-note mt-10 max-w-[24ch] text-center text-[11px] leading-relaxed text-ink-soft" style={layer([4])}>
            Fixed rules, visible scores — the same word always scores the same.
          </p>
        </div>
      </div>
    </div>
  )
}

export const BEATS = [
  {
    n: 1,
    title: 'Capture',
    caption: 'OverSee quietly captures the screen at set intervals.',
  },
  {
    n: 2,
    title: 'Read',
    caption: 'Google ML Kit reads the text off the screen — even inside images.',
  },
  {
    n: 3,
    title: 'Match',
    caption: 'The Levenshtein algorithm catches disguised spellings, not just exact words.',
  },
  {
    n: 4,
    title: 'Score',
    caption: 'Every match is scored by severity — rule-based and transparent.',
  },
] as const
