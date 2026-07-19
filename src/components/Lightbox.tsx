import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export interface LightboxProps {
  open: boolean
  onClose: () => void
  title: string
  /** URL of the artifact. Rendered as an iframe (pdf) or img (image). */
  src: string
  kind: 'pdf' | 'image'
}

/**
 * Full-screen overlay for viewing the paper (iframe) or poster (img) on demand.
 * Closes on Esc, backdrop click, or the ✕ button, and locks body scroll while open.
 */
export function Lightbox({ open, onClose, title, src, kind }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex flex-col bg-navy-deep/70 p-4 backdrop-blur-sm sm:p-8"
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between pb-3 text-cream">
        <span className="text-sm font-semibold">{title}</span>
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 transition-colors hover:bg-cream/25"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-5xl flex-1 overflow-hidden rounded-2xl bg-cream"
      >
        {kind === 'pdf' ? (
          <iframe src={src} title={title} className="h-full w-full" />
        ) : (
          <img src={src} alt={title} className="h-full w-full object-contain" />
        )}
      </div>
    </div>
  )
}
