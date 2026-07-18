import { useEffect, useState } from 'react'
import { Menu, X, ShieldCheck } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useMotion } from '../motion/MotionProvider'
import { paperHref } from '../components/PaperLink'

const LINKS = [
  { label: 'How it works', target: '#how-it-works' },
  { label: 'Demo', target: '#demo' },
  { label: 'Results', target: '#results' },
]

function Wordmark() {
  const [logoFailed, setLogoFailed] = useState(false)
  return (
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
      <span className="text-lg font-bold tracking-tight text-ink">OverSee</span>
    </span>
  )
}

export function Nav() {
  const { scrollTo } = useMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Sentinel-based: zero work per scroll frame.
  useEffect(() => {
    const sentinel = document.getElementById('top-sentinel')
    if (!sentinel) return
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (target: string) => {
    setOpen(false)
    scrollTo(target)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-cream/85 shadow-[0_10px_40px_-20px_rgba(28,43,51,0.25)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            go('#hero')
          }}
          aria-label="OverSee — back to top"
        >
          <Wordmark />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.target}
              href={l.target}
              onClick={(e) => {
                e.preventDefault()
                go(l.target)
              }}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href={paperHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
          >
            Research
          </a>
          <a
            href={siteConfig.driveApkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand-gradient px-5 py-2 text-sm font-bold text-navy-deep shadow-[0_8px_24px_-8px_rgba(91,203,255,0.6)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Download
          </a>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-xl text-ink md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-cream px-5 pb-6 pt-2 md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.target}
              href={l.target}
              onClick={(e) => {
                e.preventDefault()
                go(l.target)
              }}
              className="block border-b border-hairline py-3.5 text-base font-medium text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href={paperHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="block border-b border-hairline py-3.5 text-base font-medium text-ink"
          >
            Research
          </a>
          <a
            href={siteConfig.driveApkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-full bg-brand-gradient px-5 py-3 text-center text-base font-bold text-navy-deep"
          >
            Download for Android
          </a>
        </div>
      )}
    </header>
  )
}
