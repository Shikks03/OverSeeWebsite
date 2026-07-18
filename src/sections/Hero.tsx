import { useCallback, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ChevronDown } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useMotion } from '../motion/MotionProvider'
import { usePhoneJourney } from '../components/phone/PhoneJourneyContext'
import { ScaledPhone } from '../components/PhoneFrame'
import { DashboardScreen } from '../components/phone/screens/DashboardScreen'
import { EASE, STAGGER, REVEAL_Y } from '../motion/eases'

export function Hero() {
  const { motionOK, journeyOK } = useMotion()
  const { setSlot } = usePhoneJourney()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollTo } = useMotion()
  // Stable identity — an inline ref callback would detach/reattach every render
  // and thrash the slot registry.
  const heroSlotRef = useCallback(
    (el: HTMLDivElement | null) => setSlot('hero', el),
    [setSlot],
  )

  useGSAP(
    () => {
      if (!motionOK || !sectionRef.current) return
      gsap.from(sectionRef.current.querySelectorAll('[data-hero-reveal]'), {
        y: REVEAL_Y,
        autoAlpha: 0,
        duration: 0.9,
        ease: EASE.reveal,
        stagger: STAGGER,
        clearProps: 'all',
      })
    },
    { dependencies: [motionOK], revertOnUpdate: true, scope: sectionRef },
  )

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-svh items-center overflow-x-clip"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-24 pt-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-16">
        {/* left column */}
        <div className="max-w-xl">
          <h1
            data-hero-reveal
            className="font-display text-[clamp(2.6rem,6vw,4.3rem)] font-medium leading-[1.04] tracking-[-0.01em] text-ink"
          >
            Catches the words filters&nbsp;miss.
          </h1>
          <p data-hero-reveal className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink-soft">
            Parental monitoring that detects and scores inappropriate language on your child's
            device — in English and Filipino.
          </p>
          <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.driveApkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-gradient px-7 py-3.5 text-base font-bold text-navy-deep shadow-[0_14px_36px_-12px_rgba(91,203,255,0.7)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Download for Android
            </a>
            <button
              onClick={() => scrollTo('#how-it-works')}
              className="rounded-full border border-hairline px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:border-ink-soft"
            >
              See how it works
            </button>
          </div>
          <p data-hero-reveal className="mt-7 text-sm text-ink-soft">
            Validated in a formal research study — {siteConfig.stats.accuracy}% detection accuracy.
          </p>
        </div>

        {/* right column — the phone (or its slot, when the persistent phone owns it) */}
        <div className="relative flex justify-center lg:justify-end">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gradient opacity-25 blur-3xl"
          />
          <div
            ref={heroSlotRef}
            data-hero-reveal
            className="w-[300px] xl:w-[320px]"
            style={{ aspectRatio: '300 / 650' }}
          >
            {!journeyOK && (
              <div
                style={
                  motionOK ? { animation: 'phone-bob 6s ease-in-out infinite' } : undefined
                }
              >
                <ScaledPhone width={300} className="mx-auto xl:w-[320px]">
                  <DashboardScreen />
                </ScaledPhone>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div
        aria-hidden
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-ink-soft sm:flex"
      >
        <span className="text-[11px] font-medium tracking-wide">scroll</span>
        <ChevronDown className="h-4 w-4" style={{ animation: 'cue-drop 1.8s ease-in-out infinite' }} />
      </div>
    </section>
  )
}
