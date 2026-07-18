import { useEffect, useState } from 'react'
import { Heart, MessageCircle, Repeat2, Search } from 'lucide-react'

interface FeedScreenProps {
  /** When true: like-counter interval runs. Must be false in staticBeat cards. */
  live?: boolean
}

/**
 * A live-looking social feed. Lines the OCR beat "reads" are tagged with
 * `data-ocr` — the OCR overlay measures them at runtime so its boxes always
 * snap exactly around real text.
 *
 * `live` gates the JS like-counter interval. CSS idle animations (.feed-like-icon,
 * .feed-typing-dot) are automatically paused when Pipeline adds `feed-frozen` to
 * the .pp-feed wrapper, and killed globally under .reduce-motion.
 */
export function FeedScreen({ live = false }: FeedScreenProps) {
  const [likeCount, setLikeCount] = useState(128)

  useEffect(() => {
    if (!live) return
    const id = setInterval(() => {
      setLikeCount((n) => (n >= 133 ? 128 : n + 1))
    }, 2500)
    return () => clearInterval(id)
  }, [live])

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
          <span className="flex items-center gap-1">
            <Heart className="feed-like-icon h-3.5 w-3.5" aria-hidden />
            {/* fixed-width tabular-nums so the counter never shifts layout */}
            <span className="w-[2ch] text-[10px] tabular-nums leading-none">{likeCount}</span>
          </span>
          <MessageCircle className="h-3.5 w-3.5" aria-hidden />
          <Repeat2 className="h-3.5 w-3.5" aria-hidden />
        </div>
        {/* typing indicator — fixed-height row, layout-neutral */}
        <div className="mt-1.5 flex h-4 items-center gap-0.5">
          <span className="text-[9px] text-ink-soft/60">kc.gaming typing</span>
          <span className="feed-typing-dot ml-0.5 h-1 w-1 rounded-full bg-ink-soft/60" />
          <span className="feed-typing-dot h-1 w-1 rounded-full bg-ink-soft/60" />
          <span className="feed-typing-dot h-1 w-1 rounded-full bg-ink-soft/60" />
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
