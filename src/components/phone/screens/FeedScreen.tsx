import { Heart, MessageCircle, Repeat2, Search } from 'lucide-react'

/**
 * A live-looking social feed. Lines the OCR beat "reads" are tagged with
 * `data-ocr` — the OCR overlay measures them at runtime so its boxes always
 * snap exactly around real text.
 */
export function FeedScreen() {
  return (
    <div className="flex h-full w-full flex-col bg-white pt-10 text-ink">
      <div className="flex items-center justify-between border-b border-hairline px-4 pb-2">
        <span className="text-[15px] font-bold tracking-tight">chirp</span>
        <Search className="h-4 w-4 text-ink-soft" aria-hidden />
      </div>

      {/* post 1 */}
      <article className="border-b border-hairline px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-soft text-[10px] font-bold text-white">
            JM
          </span>
          <div>
            <p className="text-[11.5px] font-bold leading-tight">jm_plays</p>
            <p className="text-[9.5px] text-ink-soft">4m</p>
          </div>
        </div>
        <p className="mt-2 text-[12px] leading-snug">
          <span data-ocr>GG kanina!! sh1t ang taas ng ping</span>
          <br />
          <span data-ocr>bwisit na wifi hahaha</span>
        </p>
        <div className="mt-2.5 flex gap-6 text-ink-soft">
          <Heart className="h-3.5 w-3.5" aria-hidden />
          <MessageCircle className="h-3.5 w-3.5" aria-hidden />
          <Repeat2 className="h-3.5 w-3.5" aria-hidden />
        </div>
      </article>

      {/* post 2 */}
      <article className="border-b border-hairline px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-navy-deep">
            KC
          </span>
          <div>
            <p className="text-[11.5px] font-bold leading-tight">kc.gaming</p>
            <p className="text-[9.5px] text-ink-soft">12m</p>
          </div>
        </div>
        <p className="mt-2 text-[12px] leading-snug">
          <span data-ocr>uy g@go ka talaga HAHAHA</span>
          <br />
          <span data-ocr>laro tayo mamaya ML</span>
        </p>
        <div className="mt-2 overflow-hidden rounded-xl border border-hairline">
          <div className="flex h-24 items-center justify-center bg-cream-warm">
            <span data-ocr className="text-[13px] font-bold text-ink-soft">
              RANKED · SEASON 32
            </span>
          </div>
        </div>
        <div className="mt-2.5 flex gap-6 text-ink-soft">
          <Heart className="h-3.5 w-3.5" aria-hidden />
          <MessageCircle className="h-3.5 w-3.5" aria-hidden />
          <Repeat2 className="h-3.5 w-3.5" aria-hidden />
        </div>
      </article>

      <div className="px-4 py-3">
        <p className="text-[10px] font-semibold text-ink-soft">Suggested for you</p>
        <div className="mt-2 h-16 rounded-xl bg-cream-warm" />
      </div>
    </div>
  )
}

/** Words the OCR beat lists as "extracted" — mirrors the tagged feed lines. */
export const EXTRACTED_WORDS = [
  'GG kanina!!',
  'sh1t',
  'ang taas ng ping',
  'uy',
  'g@go',
  'ka talaga',
  'RANKED',
] as const
