import { siteConfig } from '../config/siteConfig'

/**
 * Returns true when the given URL is still a placeholder (starts with "[").
 * Exported so tests can import and verify it directly.
 */
export function isPlaceholder(url: string): boolean {
  return url.startsWith('[')
}

/**
 * Inline row of research artifact links.
 * Items are separated by a middot and the full-thesis slot is placeholder-aware.
 *
 * Props:
 *   className — extra classes forwarded to the wrapping element.
 */
export function ResearchLinks({ className = '' }: { className?: string }) {
  const { research } = siteConfig
  const linkClass = 'font-semibold text-blue-text'
  const dotClass = 'text-ink-soft/60'

  return (
    <span className={`flex flex-wrap items-baseline gap-x-1.5 text-sm ${className}`}>
      <a
        href={research.ieeePaperPdf}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        Read the IEEE paper (PDF)
      </a>
      <span className={dotClass} aria-hidden>·</span>
      <a
        href={research.posterImage}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        Research poster
      </a>
      <span className={dotClass} aria-hidden>·</span>
      {isPlaceholder(research.fullPaperUrl) ? (
        <span className="text-ink-soft/60">Full thesis coming soon.</span>
      ) : (
        <a
          href={research.fullPaperUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Read the full thesis
        </a>
      )}
    </span>
  )
}

/** @deprecated Use ResearchLinks instead */
export const PaperLink = ResearchLinks
