import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ShieldCheck, CircleCheck } from 'lucide-react'
import { detect, type Detection } from '../lib/detect'
import { useMotion } from '../motion/MotionProvider'

const SEV_COLOR: Record<string, string> = {
  Low: 'var(--color-sev-low)',
  Mid: 'var(--color-sev-mid)',
  High: 'var(--color-sev-high)',
  Severe: 'var(--color-sev-severe)',
}

const EXAMPLES = ['sh1t', 'f*ck', 'g@go', 's h i t', 'kite']
const STATIC_PLACEHOLDER = 'try sh1t, f*ck, or g@go…'

/** Type a word, watch it get caught and scored — the "it actually works" moment. */
export function DemoWidget() {
  const { motionOK } = useMotion()
  const [input, setInput] = useState('')
  const [result, setResult] = useState<Detection | null>(null)
  const [placeholder, setPlaceholder] = useState(STATIC_PLACEHOLDER)
  const [focused, setFocused] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!input.trim()) {
      setResult(null)
      return
    }
    const id = setTimeout(() => setResult(detect(input)), 140)
    return () => clearTimeout(id)
  }, [input])

  // A quick, satisfying pop when the verdict changes.
  useEffect(() => {
    if (!result || !motionOK || !resultRef.current) return
    gsap.fromTo(
      resultRef.current,
      { scale: 0.96, autoAlpha: 0.4 },
      { scale: 1, autoAlpha: 1, duration: 0.25, ease: 'power2.out' },
    )
  }, [result, motionOK])

  // Typewriter placeholder — only when motionOK, unfocused, and no user input.
  useEffect(() => {
    if (!motionOK || focused || input.length > 0) {
      setPlaceholder(STATIC_PLACEHOLDER)
      return
    }

    let cancelled = false
    let wordIdx = 0

    function schedule(fn: () => void, ms: number) {
      timerRef.current = setTimeout(() => {
        if (!cancelled) fn()
      }, ms)
    }

    function typeWord(word: string, charIdx: number) {
      setPlaceholder(word.slice(0, charIdx))
      if (charIdx < word.length) {
        schedule(() => typeWord(word, charIdx + 1), 95)
      } else {
        schedule(() => deleteWord(word, word.length), 1600)
      }
    }

    function deleteWord(word: string, charIdx: number) {
      setPlaceholder(word.slice(0, charIdx))
      if (charIdx > 0) {
        schedule(() => deleteWord(word, charIdx - 1), 45)
      } else {
        wordIdx = (wordIdx + 1) % EXAMPLES.length
        schedule(() => typeWord(EXAMPLES[wordIdx], 0), 200)
      }
    }

    typeWord(EXAMPLES[wordIdx], 0)

    return () => {
      cancelled = true
      if (timerRef.current) clearTimeout(timerRef.current)
      setPlaceholder(STATIC_PLACEHOLDER)
    }
  }, [motionOK, focused, input])

  return (
    <section id="demo" className="relative px-5 py-28 sm:px-8" aria-label="Live demo">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-display text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.12] text-ink">
          Try to sneak a word past it.
        </h2>
        <p className="mx-auto mt-4 max-w-[52ch] text-center text-lg leading-relaxed text-ink-soft">
          Type a disguised word the way a kid would — symbols, numbers, spaces — and watch it get
          caught and scored.
        </p>

        <div className="mx-auto mt-12 max-w-2xl rounded-3xl bg-navy-deep p-7 shadow-[0_40px_90px_-40px_rgba(15,58,82,0.55)] sm:p-9">
          <label htmlFor="demo-input" className="text-sm font-semibold text-brand-blue-light">
            Type something
          </label>
          <input
            id="demo-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            maxLength={40}
            className="mt-3 w-full rounded-2xl border-2 border-transparent bg-white px-5 py-4 text-lg font-semibold text-ink outline-none transition-colors placeholder:font-normal placeholder:text-ink-soft/70 focus:border-brand-blue"
          />

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-white/50">Try one:</span>
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => setInput(ex)}
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-semibold text-white/85 transition-colors hover:border-brand-blue-light hover:text-brand-blue-light"
              >
                {ex}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="mt-7 min-h-[92px]">
            {result && (
              <div
                ref={resultRef}
                className="rounded-2xl bg-white/[0.07] px-5 py-4"
              >
                {result.verdict === 'flagged' ? (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-brand-blue-light" aria-hidden />
                    <p className="text-[15px] text-white/85">
                      <span className="font-bold text-white">Caught.</span> Normalized to{' '}
                      <span className="font-mono font-semibold text-brand-blue-light">
                        {result.normalized}
                      </span>{' '}
                      → matched <span className="font-bold text-white">"{result.term}"</span>
                    </p>
                    <span
                      className="ml-auto rounded-full px-3.5 py-1.5 text-sm font-bold text-white"
                      style={{ backgroundColor: SEV_COLOR[result.severity ?? 'Mid'] }}
                    >
                      {result.severity} · {result.score}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <CircleCheck className="h-5 w-5 shrink-0 text-brand-blue-light" aria-hidden />
                    <p className="text-[15px] text-white/85">
                      <span className="font-bold text-white">Clean.</span> No match in the
                      dictionary — nothing to flag.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-white/40">
            A simplified demonstration of OverSee's real matching logic, running a small demo
            dictionary in your browser. The app itself runs a much larger dictionary on-device.
          </p>
        </div>
      </div>
    </section>
  )
}
