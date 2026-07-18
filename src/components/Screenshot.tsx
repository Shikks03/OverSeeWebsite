import { useState, type ReactNode } from 'react'
import { ImageIcon } from 'lucide-react'

/**
 * Tries the real asset first; if it's missing, renders a clean placeholder
 * (or a supplied DOM fallback) with the right aspect ratio — never a broken image.
 */
export function Screenshot({
  src,
  alt,
  aspect = '9 / 19.5',
  label = 'screenshot',
  fallback,
  className = '',
}: {
  src: string
  alt: string
  aspect?: string
  label?: string
  fallback?: ReactNode
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    if (fallback) return <>{fallback}</>
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 rounded-3xl border border-hairline bg-cream-warm ${className}`}
        style={{ aspectRatio: aspect }}
      >
        <ImageIcon className="h-6 w-6 text-ink-soft" aria-hidden />
        <span className="text-xs font-medium tracking-wide text-ink-soft">{label}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`rounded-3xl ${className}`}
      style={{ aspectRatio: aspect, objectFit: 'cover' }}
    />
  )
}
