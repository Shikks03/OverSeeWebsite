import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useMotion } from '../motion/MotionProvider'
import { ResearchLinks } from '../components/PaperLink'

const LINKS = [
  { label: 'How it works', target: '#how-it-works' },
  { label: 'Demo', target: '#demo' },
  { label: 'Results', target: '#results' },
  { label: 'Download', target: '#download' },
]

export function Footer() {
  const { reducedByUser, setReducedByUser, scrollTo } = useMotion()
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <footer className="border-t border-hairline px-5 pb-12 pt-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-sm">
            <span className="flex items-center gap-2">
              {logoFailed ? (
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-gradient">
                  <ShieldCheck className="h-4.5 w-4.5 text-navy-deep" aria-hidden />
                </span>
              ) : (
                <img
                  src={siteConfig.assets.logo}
                  alt=""
                  className="h-8 w-8 object-contain"
                  onError={() => setLogoFailed(true)}
                />
              )}
              <span className="text-lg font-bold text-ink">OverSee</span>
            </span>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Parental monitoring that detects and scores inappropriate language on Android — in
              English and Filipino, even when it's disguised.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            {LINKS.map((l) => (
              <a
                key={l.target}
                href={l.target}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(l.target)
                }}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="max-w-xs">
            {/* Manual reduced-motion toggle — works alongside the OS setting */}
            <div className="flex items-center justify-between gap-6">
              <label htmlFor="reduce-motion-toggle" className="text-sm font-semibold text-ink">
                Reduce motion
              </label>
              <button
                id="reduce-motion-toggle"
                role="switch"
                aria-checked={reducedByUser}
                onClick={() => setReducedByUser(!reducedByUser)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                  reducedByUser ? 'bg-blue-text' : 'bg-hairline'
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-[left] ${
                    reducedByUser ? 'left-6' : 'left-1'
                  }`}
                />
                <span className="sr-only">
                  {reducedByUser ? 'Motion reduced' : 'Motion enabled'}
                </span>
              </button>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
              Turns off pinned scenes, scroll effects, and parallax site-wide.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-hairline pt-7">
          <p className="text-xs leading-relaxed text-ink-soft">
            Built as an undergraduate thesis at {siteConfig.institution}.
          </p>
          <p className="mt-1.5 max-w-3xl text-xs italic leading-relaxed text-ink-soft/80">
            "{siteConfig.thesisTitle}"
          </p>
          <ResearchLinks className="mt-2 text-xs" />
        </div>
      </div>
    </footer>
  )
}
