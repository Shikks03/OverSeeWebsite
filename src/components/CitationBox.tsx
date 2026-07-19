import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { CITATION_FORMATS } from '../lib/citations'

/** Format switcher + one-click copy for the paper citation. */
export function CitationBox() {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const text = CITATION_FORMATS[active].build()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback for browsers without async clipboard (or blocked permission).
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'absolute'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
      } catch {
        /* nothing more we can do — text stays selected for manual copy */
      }
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-3xl border border-hairline bg-cream p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Citation format" className="inline-flex rounded-full bg-ink/[0.06] p-1">
          {CITATION_FORMATS.map((f, i) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                i === active ? 'bg-navy-deep text-cream' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:bg-ink/[0.04]"
        >
          {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre
        aria-live="polite"
        className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl bg-ink/[0.04] p-4 font-mono text-[12.5px] leading-relaxed text-ink-soft"
      >
        {text}
      </pre>
    </div>
  )
}
