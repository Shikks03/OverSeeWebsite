import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Trash2, Database, Smartphone, Scale, Camera } from 'lucide-react'
import { useMotion } from '../motion/MotionProvider'
import { usePhoneJourney } from '../components/phone/PhoneJourneyContext'
import { useBackgroundZone, BG } from '../components/BackgroundLayer'

const PROMISES = [
  {
    icon: Trash2,
    title: 'Screenshots deleted instantly',
    body: 'The capture exists only long enough to be read.',
  },
  {
    icon: Database,
    title: 'Nothing raw is stored',
    body: 'No screenshot library, no message archive — only the flagged words.',
  },
  {
    icon: Smartphone,
    title: 'Short-term, minimized retention',
    body: 'Data retention is deliberately kept minimal.',
  },
  {
    icon: Scale,
    title: 'Transparent scoring',
    body: 'Rule-based severity — the same word always scores the same.',
  },
]

/**
 * The calm answer to "isn't this creepy?" — placed deliberately right after
 * the user watched OverSee read a screen. The captured still from Beat 1
 * visibly dissolves into nothing as it enters view.
 */
export function PrivacyTurn() {
  const sectionRef = useRef<HTMLElement>(null)
  const { motionOK } = useMotion()
  const { setPrivacyEl } = usePhoneJourney()

  useBackgroundZone(sectionRef, BG.navyDeep, BG.cream, { start: 'top 80%', end: 'top 20%' })

  useEffect(() => {
    setPrivacyEl(sectionRef.current)
    return () => setPrivacyEl(null)
  }, [setPrivacyEl])

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!motionOK || !section) return
      const shot = section.querySelector('[data-privacy-shot]')
      const deleted = section.querySelector('[data-privacy-deleted]')
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 55%',
          end: 'center 40%',
          scrub: true,
        },
      })
      tl.fromTo(
        shot,
        { autoAlpha: 1, scale: 1, filter: 'blur(0px)' },
        { autoAlpha: 0, scale: 0.92, y: -14, filter: 'blur(14px)', ease: 'power2.in', duration: 1 },
        0,
      )
      tl.fromTo(
        deleted,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' },
        0.75,
      )
    },
    { dependencies: [motionOK], revertOnUpdate: true, scope: sectionRef },
  )

  return (
    <section ref={sectionRef} className="relative px-5 py-32 sm:px-8" aria-label="Privacy">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* the captured still, dissolving */}
        <div className="relative h-64 w-60">
          <div
            data-privacy-shot
            className="absolute inset-0 overflow-hidden rounded-2xl border border-hairline bg-white shadow-[0_24px_60px_-24px_rgba(28,43,51,0.35)]"
            style={!motionOK ? { opacity: 0.3 } : undefined}
            aria-hidden
          >
            {/* miniature of the captured feed */}
            <div className="p-3">
              <div className="flex items-center gap-1.5">
                <span className="h-4 w-4 rounded-full bg-navy-soft" />
                <span className="h-2 w-14 rounded bg-cream-warm" />
              </div>
              <div className="mt-2 space-y-1.5">
                <span className="block h-2 w-full rounded bg-cream-warm" />
                <span className="block h-2 w-4/5 rounded bg-cream-warm" />
                <span className="block h-2 w-3/5 rounded bg-cream-warm" />
              </div>
              <div className="mt-2 h-12 rounded-lg bg-cream-warm" />
            </div>
            <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-navy-deep/85 px-2 py-0.5">
              <Camera className="h-2.5 w-2.5 text-brand-blue-light" aria-hidden />
              <span className="text-[8px] font-bold text-white">Captured</span>
            </span>
          </div>
          <span
            data-privacy-deleted
            className="absolute inset-x-0 bottom-0 text-sm font-semibold text-ink-soft"
            style={motionOK ? { opacity: 0, visibility: 'hidden' } : undefined}
          >
            deleted.
          </span>
        </div>

        <h2 className="mt-12 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-medium leading-tight text-ink">
          The screenshot is deleted the instant the text is read.
        </h2>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-ink-soft">
          Nothing raw is ever stored. OverSee was designed to balance digital safety with your
          child's privacy — that balance is the whole point.
        </p>
      </div>

      {/* the promises */}
      <div className="mx-auto mt-20 grid max-w-5xl gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map((p) => (
          <div key={p.title} className="text-center sm:text-left">
            <p.icon className="mx-auto h-5 w-5 text-blue-text sm:mx-0" aria-hidden />
            <h3 className="mt-3.5 text-[15px] font-bold text-ink">{p.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.body}</p>
          </div>
        ))}
      </div>

      {/* Compliance note */}
      <p className="mx-auto mt-12 max-w-prose text-center text-sm text-ink-soft">
        Security testing confirmed zero permanent raw screenshots on the device — designed for
        compliance with the Philippine Data Privacy Act (RA 10173).
      </p>
    </section>
  )
}
