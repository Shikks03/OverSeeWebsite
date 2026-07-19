import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { isPlaceholder } from '../components/PaperLink'
import { Lightbox } from '../components/Lightbox'
import { CitationBox } from '../components/CitationBox'

type Preview = { title: string; src: string; kind: 'pdf' | 'image' } | null

export function Research() {
  const { research } = siteConfig
  const { citation } = research
  const [preview, setPreview] = useState<Preview>(null)
  const surnames = citation.authors.map((a) => a.family).join(' · ')

  return (
    <section id="research" className="relative px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-text">Research</p>
        <h2 className="mt-2 max-w-2xl font-display text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.12] text-ink">
          Read the work behind OverSee.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
          The IEEE paper and the Student Research Colloquium 2026 poster — plus a citation you can
          copy in the style you need.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {/* Paper card — generated cover */}
          <article className="flex flex-col rounded-3xl border border-hairline bg-cream p-4">
            <div className="flex aspect-[4/3] flex-col justify-between rounded-2xl bg-brand-gradient p-5 text-navy-deep">
              <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                IEEE · {citation.year}
              </span>
              <span className="font-display text-lg font-medium leading-snug">
                {siteConfig.thesisTitle}
              </span>
              <span className="text-[11px] font-semibold opacity-80">{surnames}</span>
            </div>
            <div className="mt-4 text-sm font-bold text-ink">
              IEEE Paper <span className="font-normal text-ink-soft">· PDF</span>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setPreview({ title: 'IEEE Paper', src: research.ieeePaperPdf, kind: 'pdf' })}
                className="rounded-full bg-navy-deep px-4 py-2 text-xs font-bold text-cream transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Preview
              </button>
              <a
                href={research.ieeePaperPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-ink/[0.04]"
              >
                Open PDF <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </article>

          {/* Poster card — thumbnail */}
          <article className="flex flex-col rounded-3xl border border-hairline bg-cream p-4">
            <button
              onClick={() => setPreview({ title: 'Research Poster', src: research.posterImage, kind: 'image' })}
              className="block aspect-[4/3] overflow-hidden rounded-2xl bg-ink/[0.04]"
              aria-label="Zoom research poster"
            >
              <img
                src={research.posterImage}
                alt="OverSee research poster"
                className="h-full w-full object-cover"
              />
            </button>
            <div className="mt-4 text-sm font-bold text-ink">
              Research Poster <span className="font-normal text-ink-soft">· SRC 2026 · PNG</span>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setPreview({ title: 'Research Poster', src: research.posterImage, kind: 'image' })}
                className="rounded-full bg-navy-deep px-4 py-2 text-xs font-bold text-cream transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                Zoom
              </button>
              <a
                href={research.posterImage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-ink/[0.04]"
              >
                Open PNG <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </article>
        </div>

        <div className="mt-10">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-bold text-ink">Cite this work</h3>
            {isPlaceholder(research.fullPaperUrl) ? (
              <span className="text-sm text-ink-soft/70">Full thesis coming soon.</span>
            ) : (
              <a
                href={research.fullPaperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-blue-text"
              >
                Read the full thesis
              </a>
            )}
          </div>
          <CitationBox />
        </div>
      </div>

      <Lightbox
        open={preview !== null}
        onClose={() => setPreview(null)}
        title={preview?.title ?? ''}
        src={preview?.src ?? ''}
        kind={preview?.kind ?? 'image'}
      />
    </section>
  )
}
