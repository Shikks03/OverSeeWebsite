import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useMotion } from '../motion/MotionProvider'
import { EASE } from '../motion/eases'

export function Bridge() {
  const sectionRef = useRef<HTMLElement>(null)
  const { motionOK } = useMotion()

  useGSAP(
    () => {
      if (!motionOK || !sectionRef.current) return
      gsap.fromTo(
        sectionRef.current.querySelector('p'),
        { autoAlpha: 0, y: 44 },
        {
          autoAlpha: 1,
          y: 0,
          ease: EASE.scrub,
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'center 55%',
            scrub: true,
          },
        },
      )
    },
    { dependencies: [motionOK], revertOnUpdate: true, scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-label="Bridge"
      className="dark-static flex min-h-[70svh] items-center justify-center px-5 py-24 sm:px-8"
    >
      <p className="mx-auto max-w-3xl text-center font-display text-[clamp(1.7rem,3.6vw,2.9rem)] font-medium leading-[1.25] text-brand-blue-light">
        So we built something that reads the screen the way a person would.
      </p>
    </section>
  )
}
