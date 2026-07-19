import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useMotion } from '../../motion/MotionProvider'
import { usePhoneJourney } from './PhoneJourneyContext'
import { PhoneFrame, PHONE_W, PHONE_H } from '../PhoneFrame'
import { DashboardScreen } from './screens/DashboardScreen'
import { EASE } from '../../motion/eases'

/**
 * THE seamless-transition thread: one fixed phone that travels
 * Hero → (scrolls away) → Pipeline center (pinned beats) → tucks aside for
 * the Privacy Turn → lands in the Dashboard, where it hands off to an
 * identical in-flow phone with an invisible crossfade.
 *
 * Only exists on desktop with motion enabled; every other mode renders
 * per-section static phones instead.
 */
export function PersistentPhone() {
  const { journeyOK } = useMotion()
  const { slots, pipelineEl, privacyEl, setBeatsLayerEl } = usePhoneJourney()
  const rootRef = useRef<HTMLDivElement>(null)
  const dashLayerRef = useRef<HTMLDivElement>(null)

  const heroSlot = slots.hero ?? null
  const dashSlot = slots.dashboard ?? null

  useGSAP(
    () => {
      const root = rootRef.current
      const dashLayer = dashLayerRef.current
      const beats = root?.querySelector<HTMLElement>('[data-beats-layer]')
      const heroSection = document.getElementById('hero')
      const dashSection = document.getElementById('dashboard')
      if (
        !journeyOK ||
        !root ||
        !dashLayer ||
        !beats ||
        !heroSlot ||
        !dashSlot ||
        !pipelineEl ||
        !privacyEl ||
        !heroSection ||
        !dashSection
      ) {
        return
      }

      const inflow = dashSlot.querySelector<HTMLElement>('[data-inflow-phone]')
      const vw = () => window.innerWidth
      const vh = () => window.innerHeight

      const heroCenter = () => {
        const r = heroSlot.getBoundingClientRect()
        return {
          x: r.left + r.width / 2,
          yDoc: r.top + window.scrollY + r.height / 2,
          scale: r.width / PHONE_W,
        }
      }
      const pipeScale = () => (vh() * 0.76) / PHONE_H
      /**
       * Dashboard-slot center in viewport coords at the moment the landing
       * tween ends (dashboard section top at 30% of viewport). Uses the
       * slot's offset *within* its section, which is scroll-independent.
       */
      const landTarget = () => {
        const s = dashSlot.getBoundingClientRect()
        const sec = dashSection.getBoundingClientRect()
        return {
          x: s.left + s.width / 2,
          y: vh() * 0.3 + (s.top - sec.top) + s.height / 2,
          scale: s.width / PHONE_W,
        }
      }

      gsap.set(root, { xPercent: -50, yPercent: -50, autoAlpha: 1 })
      gsap.set(beats, { autoAlpha: 0 })
      if (inflow) gsap.set(inflow, { autoAlpha: 0 })

      // ── Phase A · sits in the hero slot, scrolls away naturally with it ──
      gsap.fromTo(
        root,
        {
          x: () => heroCenter().x,
          y: () => heroCenter().yDoc,
          scale: () => heroCenter().scale,
        },
        {
          x: () => heroCenter().x,
          y: () => heroCenter().yDoc - heroSection.offsetHeight,
          scale: () => heroCenter().scale,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )

      // ── Phase B · descends into dead-center as the pipeline arrives ──
      const approach = gsap.timeline({
        scrollTrigger: {
          trigger: pipelineEl,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      approach.fromTo(
        root,
        { x: () => vw() / 2, y: () => -PHONE_H * 0.55, scale: 0.85 },
        {
          x: () => vw() / 2,
          y: () => vh() / 2,
          scale: pipeScale,
          ease: EASE.scrub,
          duration: 1,
          immediateRender: false,
        },
        0,
      )
      approach.fromTo(
        dashLayer,
        { autoAlpha: 1 },
        { autoAlpha: 0, duration: 0.25, immediateRender: false },
        0.55,
      )
      approach.fromTo(
        beats,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.25, immediateRender: false },
        0.6,
      )

      // ── Phase C · pin release: tucks small toward the corner while the
      //    Privacy Turn takes the stage (screen returns to the dashboard) ──
      const tuck = gsap.timeline({
        scrollTrigger: {
          trigger: privacyEl,
          start: 'top 90%',
          end: 'top 25%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      tuck.fromTo(
        root,
        { x: () => vw() / 2, y: () => vh() / 2, scale: pipeScale },
        {
          x: () => vw() * 0.85,
          y: () => vh() * 0.82,
          scale: 0.42,
          ease: EASE.scrub,
          duration: 1,
          immediateRender: false,
        },
        0,
      )
      tuck.fromTo(beats, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, immediateRender: false }, 0)
      tuck.fromTo(
        dashLayer,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.3, immediateRender: false },
        0.15,
      )

      // ── Phase D · travels into the Dashboard slot and hands off ──
      const land = gsap.timeline({
        scrollTrigger: {
          trigger: dashSection,
          start: 'top bottom',
          end: 'top 30%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      land.fromTo(
        root,
        { x: () => vw() * 0.85, y: () => vh() * 0.82, scale: 0.42 },
        {
          x: () => landTarget().x,
          y: () => landTarget().y,
          scale: () => landTarget().scale,
          ease: EASE.scrub,
          duration: 1,
          immediateRender: false,
        },
        0,
      )
      land.fromTo(
        root,
        { autoAlpha: 1 },
        { autoAlpha: 0, duration: 0.1, immediateRender: false },
        0.9,
      )
      if (inflow) {
        land.fromTo(
          inflow,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.1, immediateRender: false },
          0.88,
        )
      }
    },
    {
      dependencies: [journeyOK, heroSlot, dashSlot, pipelineEl, privacyEl],
      revertOnUpdate: true,
    },
  )

  if (!journeyOK) return null

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-30 opacity-0"
      style={{ width: PHONE_W, height: PHONE_H, willChange: 'transform' }}
    >
      {/* gentle idle bob lives on an inner wrapper so it never fights GSAP x/y */}
      <div className="h-full w-full" style={{ animation: 'phone-bob 6s ease-in-out infinite' }}>
        <PhoneFrame>
          <div ref={dashLayerRef} className="absolute inset-0">
            <DashboardScreen />
          </div>
          {/* The Pipeline portals its 4-beat screens in here */}
          <div data-beats-layer ref={setBeatsLayerEl} className="absolute inset-0 opacity-0" />
        </PhoneFrame>
      </div>
    </div>
  )
}
