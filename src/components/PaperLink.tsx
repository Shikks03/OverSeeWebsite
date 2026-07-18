import { siteConfig } from '../config/siteConfig'

/**
 * Placeholder-aware paper link.
 * - If paperUrl is a real URL (doesn't start with "[") → renders a clickable anchor.
 * - If paperUrl is still the placeholder "[PAPER_URL]" → renders a muted "Full paper coming soon." span.
 *
 * Props:
 *   className — extra classes forwarded to the rendered element (anchor or span).
 */
export function PaperLink({ className = '' }: { className?: string }) {
  const hasPaper = !siteConfig.paperUrl.startsWith('[')

  if (hasPaper) {
    return (
      <a
        href={siteConfig.paperUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`font-semibold text-blue-text ${className}`}
      >
        Read the full paper
      </a>
    )
  }

  return (
    <span className={`text-ink-soft/70 ${className}`}>
      Full paper coming soon.
    </span>
  )
}
