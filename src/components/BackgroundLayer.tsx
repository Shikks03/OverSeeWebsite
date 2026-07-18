import { type RefObject } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useMotion } from '../motion/MotionProvider'

const BG_LAYER_ID = 'page-bg-layer'

/** Hex values matching the brand tokens — GSAP tweens raw colors, not var() strings. */
export const BG = {
  cream: '#FBF9F6',
  navyDeeper: '#0A2A3D',
  navyDeep: '#0F3A52',
} as const

/**
 * One fixed, full-viewport layer behind everything. Section boundary zones
 * tween its color with matched endpoints so the page background flows
 * continuously — no hard seams between light and dark sections.
 */
export function BackgroundLayer() {
  return <div id={BG_LAYER_ID} aria-hidden className="fixed inset-0 -z-10 bg-cream" />
}

/**
 * Register a scrubbed color transition that completes as `ref` scrolls
 * toward the top of the viewport. Adjacent zones must share endpoint colors.
 */
export function useBackgroundZone(
  ref: RefObject<HTMLElement | null>,
  from: string,
  to: string,
  options?: { start?: string; end?: string },
) {
  const { motionOK } = useMotion()
  useGSAP(
    () => {
      if (!motionOK || !ref.current) return
      const layer = document.getElementById(BG_LAYER_ID)
      if (!layer) return
      gsap.fromTo(
        layer,
        { backgroundColor: from },
        {
          backgroundColor: to,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: ref.current,
            start: options?.start ?? 'top 80%',
            end: options?.end ?? 'top 25%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )
    },
    { dependencies: [motionOK], revertOnUpdate: true },
  )
}
