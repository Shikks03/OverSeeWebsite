import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useMotion } from '../motion/MotionProvider'
import { usePhoneJourney } from '../components/phone/PhoneJourneyContext'
import { useBackgroundZone, BG } from '../components/BackgroundLayer'
import { ScaledPhone } from '../components/PhoneFrame'
import { PipelineScreens, BEATS } from './PipelineBeats'
import { EASE, STAGGER, REVEAL_Y } from '../motion/eases'

/**
 * ⭐ The centerpiece. Desktop + motion: the section pins for 400vh while a
 * scrubbed timeline advances the persistent phone's screen through the four
 * beats (works in both scroll directions, with holds so each end-state is
 * readable). Touch / reduced-motion: a stacked reveal of the same four beats.
 */
export function Pipeline() {
  const { journeyOK, motionOK } = useMotion()
  const { setPipelineEl, beatsLayerEl } = usePhoneJourney()
  const sectionRef = useRef<HTMLElement>(null)
  const [boxesReady, setBoxesReady] = useState(false)
  const pinned = journeyOK && beatsLayerEl !== null

  useBackgroundZone(sectionRef, BG.navyDeeper, BG.navyDeep, { start: 'top 90%', end: 'top 40%' })

  useEffect(() => {
    setPipelineEl(sectionRef.current)
    return () => setPipelineEl(null)
  }, [setPipelineEl])

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!pinned || !section || !beatsLayerEl) return
      const q = (sel: string) => beatsLayerEl.querySelectorAll(sel)
      const one = (sel: string) => beatsLayerEl.querySelector(sel)
      const captions = section.querySelectorAll<HTMLElement>('[data-beat-caption]')
      const dots = section.querySelectorAll<HTMLElement>('[data-beat-dot]')

      // Initial screen state — feed alive, everything else waiting.
      gsap.set(one('.pp-feed'), { autoAlpha: 1, filter: 'saturate(1)' })
      gsap.set(
        ['.pp-flash', '.pp-capframe', '.pp-badge', '.pp-sheet', '.pp-match', '.pp-score'].map(one),
        { autoAlpha: 0 },
      )
      gsap.set(q('.pp-box'), { autoAlpha: 0, scale: 0.7, transformOrigin: '50% 50%' })
      gsap.set(one('.pp-sheet'), { yPercent: 100 })
      gsap.set(one('.pp-badge'), { y: -8 })
      gsap.set([one('.pp-clean'), one('.pp-edit'), one('.pp-matchtag')], { autoAlpha: 0 })
      gsap.set(one('.pp-clean'), { x: 26 })
      gsap.set(one('.pp-chip'), { autoAlpha: 0, scale: 1.6, rotate: -8, transformOrigin: '50% 50%' })
      gsap.set(one('.pp-note'), { autoAlpha: 0, y: 10 })
      gsap.set(captions, { autoAlpha: 0, y: 18 })

      const tl = gsap.timeline({
        defaults: { ease: EASE.scrub },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=400%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: [0, 0.2, 0.46, 0.74, 0.98],
            duration: { min: 0.15, max: 0.5 },
            delay: 0.05,
            ease: 'power1.inOut',
          },
          onUpdate: (self) => {
            const beat = Math.min(3, Math.floor(self.progress * 4))
            dots.forEach((d, i) => d.classList.toggle('beat-active', i === beat))
            // Freeze feed idle animations after the shutter flash (scrub-reversible).
            // Flash peaks at timeline ~0.15/6 ≈ progress 0.025; freeze slightly after.
            const feedEl = beatsLayerEl?.querySelector<HTMLElement>('.pp-feed')
            feedEl?.classList.toggle('feed-frozen', self.progress > 0.04)
          },
        },
      })

      const caption = (i: number, at: number) => {
        tl.to(captions[i], { autoAlpha: 1, y: 0, duration: 0.35 }, at)
        if (i < 3) tl.to(captions[i], { autoAlpha: 0, y: -14, duration: 0.3 }, at + 1.1)
      }

      // ── Beat 1 · Capture (0 – 1.5) ──
      caption(0, 0.05)
      tl.to(one('.pp-flash'), { autoAlpha: 0.95, duration: 0.1, ease: 'power1.in' }, 0.15)
      tl.to(one('.pp-flash'), { autoAlpha: 0, duration: 0.3, ease: 'power2.out' }, 0.27)
      tl.to(one('.pp-feed'), { filter: 'saturate(0.8)', duration: 0.3 }, 0.3)
      tl.to(one('.pp-capframe'), { autoAlpha: 1, duration: 0.25 }, 0.35)
      tl.to(one('.pp-badge'), { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 0.45)
      // hold to 1.5

      // ── Beat 2 · Read (1.5 – 3) ──
      caption(1, 1.5)
      tl.to(one('.pp-capframe'), { autoAlpha: 0, duration: 0.25 }, 1.5)
      tl.to(one('.pp-badge'), { autoAlpha: 0, duration: 0.25 }, 1.5)
      tl.to(one('.pp-feed'), { autoAlpha: 0.45, filter: 'saturate(0.2)', duration: 0.4 }, 1.55)
      tl.to(
        q('.pp-box'),
        { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power2.out', stagger: 0.09 },
        1.7,
      )
      tl.to(one('.pp-sheet'), { autoAlpha: 1, yPercent: 0, duration: 0.4, ease: 'power2.out' }, 1.95)
      // hold to 3

      // ── Beat 3 · Match (3 – 4.5) ──
      caption(2, 3)
      tl.to([one('.pp-feed'), one('.pp-sheet')], { autoAlpha: 0, duration: 0.3 }, 3)
      tl.to(q('.pp-box'), { autoAlpha: 0, duration: 0.2 }, 3)
      tl.to(one('.pp-match'), { autoAlpha: 1, duration: 0.3 }, 3.15)
      tl.to(one('.pp-clean'), { autoAlpha: 1, x: 0, duration: 0.35, ease: 'power2.out' }, 3.45)
      tl.to(one('.pp-connector'), { strokeDashoffset: 0, duration: 0.4 }, 3.65)
      tl.to(one('.pp-edit'), { autoAlpha: 1, duration: 0.25 }, 3.85)
      tl.to(one('.pp-matchtag'), { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power2.out' }, 4.05)
      // hold to 4.5

      // ── Beat 4 · Score (4.5 – 6) ──
      caption(3, 4.5)
      tl.to(one('.pp-match'), { autoAlpha: 0, duration: 0.3 }, 4.5)
      tl.to(one('.pp-score'), { autoAlpha: 1, duration: 0.3 }, 4.65)
      tl.to(
        one('.pp-chip'),
        { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.4, ease: 'power3.out' },
        4.95,
      )
      tl.to(one('.pp-note'), { autoAlpha: 1, y: 0, duration: 0.3 }, 5.3)
      tl.to({}, { duration: 0.5 }, 5.5) // end hold so Score stays readable before release

      // The pin adds 400vh of scroll distance. Triggers created before this
      // (background zones, phone journey phases) computed their positions
      // without it. sort() puts the pin trigger first in processing order so
      // refresh() propagates the spacer offset to all downstream triggers.
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    },
    { dependencies: [pinned, beatsLayerEl, boxesReady], revertOnUpdate: true, scope: sectionRef },
  )

  // Stacked fallback reveals (touch / reduced motion — skip entirely when reduced).
  useGSAP(
    () => {
      const section = sectionRef.current
      if (pinned || !motionOK || !section) return
      section.querySelectorAll<HTMLElement>('[data-beat-card]').forEach((card) => {
        gsap.from(card, {
          y: REVEAL_Y,
          autoAlpha: 0,
          duration: 0.8,
          ease: EASE.reveal,
          stagger: STAGGER,
          scrollTrigger: { trigger: card, start: 'top 82%', toggleActions: 'play none none none' },
        })
      })
    },
    { dependencies: [pinned, motionOK], revertOnUpdate: true, scope: sectionRef },
  )

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="dark-static-deep relative"
      aria-label="How OverSee works"
    >
      {pinned ? (
        <div className="relative flex h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_340px_1fr] items-center px-8">
            {/* captions — left of the centered phone */}
            <div className="relative mr-6 h-56">
              {BEATS.map((b) => (
                <div key={b.n} data-beat-caption className="absolute inset-0 flex flex-col justify-center">
                  <p className="text-sm font-bold text-brand-blue-light">
                    {b.n} · {b.title}
                  </p>
                  <p className="mt-3 max-w-[30ch] font-display text-[1.65rem] font-medium leading-snug text-white">
                    {b.caption}
                  </p>
                </div>
              ))}
            </div>
            {/* the persistent phone floats here (fixed, centered) */}
            <div aria-hidden />
            {/* beat tracker — right column, aria-hidden (duplicates captions semantically) */}
            <div aria-hidden className="ml-10 flex flex-col justify-center gap-5">
              {BEATS.map((b, i) => (
                <div
                  key={b.n}
                  data-beat-dot
                  className={`beat-tracker-row flex flex-col gap-1.5${i === 0 ? ' beat-active' : ''}`}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="beat-tracker-num text-[13px] font-bold tabular-nums">
                      {b.n}
                    </span>
                    <span className="text-[12px] font-semibold tracking-wide">{b.title}</span>
                  </div>
                  <div className="beat-tracker-bar" />
                </div>
              ))}
            </div>
          </div>

          {/* header + progress */}
          <p className="absolute left-1/2 top-10 -translate-x-1/2 text-sm font-semibold tracking-wide text-white/50">
            How it works
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
          <p className="text-sm font-semibold tracking-wide text-white/50">How it works</p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.7rem)] font-medium leading-tight text-white">
            Four steps, on the device itself.
          </h2>
          <div
            data-lenis-prevent
            className="mt-12 flex max-h-[80vh] snap-y snap-mandatory flex-col gap-10 overflow-y-auto pb-10 [scroll-padding-top:1rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {BEATS.map((b) => (
              <div
                key={b.n}
                data-beat-card
                className="flex shrink-0 snap-start snap-always flex-col items-center gap-7 rounded-3xl bg-navy-soft/50 p-7 sm:flex-row sm:items-start sm:gap-9 sm:p-9"
              >
                <ScaledPhone width={190} className="shrink-0">
                  <PipelineScreens staticBeat={b.n} />
                </ScaledPhone>
                <div className="pt-2">
                  <p className="text-sm font-bold text-brand-blue-light">
                    {b.n} · {b.title}
                  </p>
                  <p className="mt-3 font-display text-xl font-medium leading-snug text-white sm:text-2xl">
                    {b.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* beats render inside the persistent phone while pinned */}
      {pinned &&
        beatsLayerEl &&
        createPortal(<PipelineScreens onBoxesReady={() => setBoxesReady(true)} />, beatsLayerEl)}
    </section>
  )
}
