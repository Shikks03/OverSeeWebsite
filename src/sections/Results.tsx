import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { siteConfig } from '../config/siteConfig'
import { useMotion } from '../motion/MotionProvider'
import { EASE } from '../motion/eases'
import { ResearchLinks } from '../components/PaperLink'

interface Stat {
  id: string
  format: (p: number) => string
  final: string
  label: string
}

const { stats } = siteConfig

const STATS: Stat[] = [
  {
    id: 'accuracy',
    format: (p) => `${(stats.accuracy * p).toFixed(2)}%`,
    final: `${stats.accuracy}%`,
    label: 'overall detection accuracy',
  },
  {
    id: 'obfuscated',
    format: (p) => `${(stats.obfuscated * p).toFixed(2)}%`,
    final: `${stats.obfuscated}%`,
    label: 'extraction accuracy on obfuscated, stylized text — 180 test cases',
  },
  {
    id: 'eval',
    format: (p) => `${(stats.evalLow * p).toFixed(2)}–${(stats.evalHigh * p).toFixed(2)}`,
    final: `${stats.evalLow}–${stats.evalHigh}`,
    label: 'user evaluation by 45 IT professionals & guardians — "Strongly Agree"',
  },
  {
    id: 'ocr',
    format: (p) => `${Math.round(stats.ocrBaseline * p)}%`,
    final: `${stats.ocrBaseline}%`,
    label: 'baseline OCR character recognition',
  },
]

export function Results() {
  const sectionRef = useRef<HTMLElement>(null)
  const { motionOK } = useMotion()

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!motionOK || !section) return
      section.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
        const stat = STATS.find((s) => s.id === el.dataset.counter)
        if (!stat) return
        el.textContent = stat.format(0)
        const state = { p: 0 }
        gsap.to(state, {
          p: 1,
          duration: 1.6,
          ease: EASE.counter,
          onUpdate: () => {
            el.textContent = stat.format(state.p)
          },
          onComplete: () => {
            el.textContent = stat.final
          },
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
      })
    },
    { dependencies: [motionOK], revertOnUpdate: true, scope: sectionRef },
  )

  return (
    <section id="results" ref={sectionRef} className="relative px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-xl font-display text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.12] text-ink">
          Not a promise. A measured result.
        </h2>

        <dl className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.id} className={`flex flex-col ${i % 2 === 1 ? 'lg:translate-y-8' : ''}`}>
              <dt className="order-2 mt-3 max-w-[24ch] text-[15px] leading-relaxed text-ink-soft">
                {s.label}
              </dt>
              <dd
                data-counter={s.id}
                style={{ minWidth: `${s.final.length}ch` }}
                className="order-1 inline-block whitespace-nowrap font-display text-[clamp(2.6rem,5vw,3.9rem)] font-medium leading-none tracking-tight text-ink tabular-nums"
              >
                {s.final}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-16 max-w-2xl text-sm leading-relaxed text-ink-soft">
          Validated in a formal research study at {siteConfig.institution} — 160 detection test
          cases across Facebook and Instagram, and all eight ISO/IEC 25010 quality characteristics
          passed ({siteConfig.iso.cpu} average CPU, {siteConfig.iso.ram} RAM,{' '}
          {siteConfig.iso.battery} battery on the child's device).
        </p>
        <ResearchLinks className="mt-3" />
      </div>
    </section>
  )
}
