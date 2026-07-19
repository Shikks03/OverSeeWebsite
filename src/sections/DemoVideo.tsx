import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Play, Clapperboard } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useMotion } from '../motion/MotionProvider'
import { EASE, REVEAL_Y } from '../motion/eases'

type PosterState = 'loading' | 'ready' | 'missing'

/**
 * Click-to-play video strip (YouTube facade pattern).
 * Three states: idle (poster + play button), playing (youtube-nocookie iframe), missing (clean placeholder).
 * The iframe only mounts after a click, so the page never pays YouTube's embed weight up front.
 */
export function DemoVideo() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const { motionOK } = useMotion()

  const [posterState, setPosterState] = useState<PosterState>('loading')
  const [playing, setPlaying] = useState(false)

  // Preflight the poster with an Image() load check — avoids ever rendering a broken <img>.
  useEffect(() => {
    const img = new Image()
    img.onload = () => setPosterState('ready')
    img.onerror = () => setPosterState('missing')
    img.src = siteConfig.assets.demoPoster
  }, [])

  // Single one-shot reveal, same pattern as Dashboard / Results.
  useGSAP(
    () => {
      if (!motionOK || !contentRef.current) return
      gsap.from(contentRef.current, {
        y: REVEAL_Y,
        autoAlpha: 0,
        duration: 0.9,
        ease: EASE.reveal,
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    },
    { dependencies: [motionOK], revertOnUpdate: true, scope: sectionRef },
  )

  // Determine the visual state
  const assetsOK = posterState === 'ready'
  const isPlaceholder = posterState === 'missing'

  return (
    <section
      id="demo-video"
      ref={sectionRef}
      aria-label="Demo video"
      className="relative px-5 py-20 sm:px-8"
    >
      <div ref={contentRef} className="mx-auto max-w-4xl">
        {/* Lead-in — deliberately quieter than section-heading scale */}
        <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-medium leading-[1.18] text-ink">
          The real app, on a real phone.
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          Two minutes, uncut — from capture to the parent dashboard.
        </p>

        {/* Media card */}
        <div
          className="mt-10 overflow-hidden rounded-3xl border border-hairline shadow-[0_24px_60px_-30px_rgba(28,43,51,0.28)]"
          style={{ aspectRatio: '16 / 9' }}
        >
          {/* ── Placeholder (poster asset absent) ────────────────────── */}
          {isPlaceholder && (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-cream-warm">
              <Clapperboard className="h-8 w-8 text-ink-soft" aria-hidden />
              <span className="text-sm font-medium tracking-wide text-ink-soft">
                demo video — drop demo-poster.jpg in /public/assets
              </span>
            </div>
          )}

          {/* ── Idle (poster + play button) ──────────────────────────── */}
          {assetsOK && !playing && (
            <button
              type="button"
              aria-label="Play demo video"
              onClick={() => setPlaying(true)}
              className="group relative h-full w-full"
            >
              {/* Poster */}
              {posterState === 'ready' && (
                <img
                  src={siteConfig.assets.demoPoster}
                  alt="Demo video poster"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}

              {/* Play disc */}
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center"
              >
                <span
                  className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-brand-gradient shadow-[0_8px_32px_-8px_rgba(15,58,82,0.45)] transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110"
                >
                  {/* offset the play icon slightly right for visual centering */}
                  <Play
                    className="h-7 w-7 translate-x-0.5 text-navy-deep"
                    fill="currentColor"
                    aria-hidden
                  />
                </span>
              </span>
            </button>
          )}

          {/* ── Playing (YouTube iframe, mounted only after click) ───── */}
          {assetsOK && playing && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${siteConfig.demoYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
              title="OverSee demo video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          )}
        </div>
      </div>
    </section>
  )
}
