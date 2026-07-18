import { useCallback, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Flag, LineChart, CalendarClock, Languages } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useMotion } from '../motion/MotionProvider'
import { usePhoneJourney } from '../components/phone/PhoneJourneyContext'
import { Screenshot } from '../components/Screenshot'
import { ScaledPhone } from '../components/PhoneFrame'
import { DashboardScreen } from '../components/phone/screens/DashboardScreen'
import { FlaggedScreen } from '../components/phone/screens/FlaggedScreen'
import { TrendsScreen } from '../components/phone/screens/TrendsScreen'
import { EASE, STAGGER, REVEAL_Y } from '../motion/eases'

const FEATURES = [
  { icon: Flag, text: 'Every flagged word, with the disguised form it matched' },
  { icon: LineChart, text: 'Severity trends across the week' },
  { icon: CalendarClock, text: 'Per-day risk at a glance' },
  { icon: Languages, text: 'English and Filipino, including obfuscated spellings' },
]

/** The parent's side. The persistent phone lands here and hands off. */
export function Dashboard() {
  const sectionRef = useRef<HTMLElement>(null)
  const { motionOK } = useMotion()
  const { setSlot } = usePhoneJourney()
  const dashSlotRef = useCallback(
    (el: HTMLDivElement | null) => setSlot('dashboard', el),
    [setSlot],
  )

  useGSAP(
    () => {
      if (!motionOK || !sectionRef.current) return
      gsap.from(sectionRef.current.querySelectorAll('[data-dash-reveal]'), {
        y: REVEAL_Y,
        autoAlpha: 0,
        duration: 0.85,
        ease: EASE.reveal,
        stagger: STAGGER,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      })
    },
    { dependencies: [motionOK], revertOnUpdate: true, scope: sectionRef },
  )

  return (
    <section id="dashboard" ref={sectionRef} className="relative px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h2
          data-dash-reveal
          className="max-w-2xl font-display text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.12] text-ink"
        >
          Everything a parent needs, at a glance.
        </h2>

        <div className="mt-16 grid items-start gap-14 lg:grid-cols-[auto_1fr] lg:gap-20">
          {/* the landing pad for the persistent phone */}
          <div ref={dashSlotRef} className="mx-auto w-[300px] shrink-0">
            <div data-inflow-phone>
              <ScaledPhone width={300}>
                <DashboardScreen />
              </ScaledPhone>
            </div>
          </div>

          <div className="space-y-12">
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2" data-dash-reveal>
              {FEATURES.map((f) => (
                <li key={f.text} className="flex items-start gap-3">
                  <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-blue-text" aria-hidden />
                  <span className="text-[15px] leading-relaxed text-ink-soft">{f.text}</span>
                </li>
              ))}
            </ul>

            <div className="grid gap-8 sm:grid-cols-2">
              <figure data-dash-reveal>
                <Screenshot
                  src={siteConfig.assets.screenFlagged}
                  alt="OverSee flagged-words screen listing each disguised word and what it matched"
                  className="w-full border border-hairline shadow-[0_24px_60px_-30px_rgba(28,43,51,0.3)]"
                  fallback={
                    <ScaledPhone width={250} className="mx-auto">
                      <FlaggedScreen />
                    </ScaledPhone>
                  }
                />
                <figcaption className="mt-4 text-sm leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">Flagged words.</span> The disguised
                  form, the match, and the score — nothing hidden.
                </figcaption>
              </figure>
              <figure data-dash-reveal>
                <Screenshot
                  src={siteConfig.assets.screenTrends}
                  alt="OverSee severity trends screen with flags per day stacked by severity"
                  className="w-full border border-hairline shadow-[0_24px_60px_-30px_rgba(28,43,51,0.3)]"
                  fallback={
                    <ScaledPhone width={250} className="mx-auto">
                      <TrendsScreen />
                    </ScaledPhone>
                  }
                />
                <figcaption className="mt-4 text-sm leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">Severity trends.</span> Patterns over
                  time, so one bad day isn't treated like a crisis.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
