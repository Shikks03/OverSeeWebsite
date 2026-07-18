import type { ReactNode } from 'react'

/** Base (unscaled) phone dimensions — all journey math derives from these. */
export const PHONE_W = 300
export const PHONE_H = 650

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative rounded-[46px] bg-navy-deep p-[10px] shadow-[0_40px_90px_-30px_rgba(15,58,82,0.45)]"
      style={{ width: PHONE_W, height: PHONE_H }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-white">
        {children}
        <div
          aria-hidden
          className="absolute left-1/2 top-[10px] z-30 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-navy-deep"
        />
      </div>
    </div>
  )
}

/**
 * Renders the fixed-size PhoneFrame scaled to fit a given CSS width, so
 * in-flow phones look identical to the fixed persistent phone.
 */
export function ScaledPhone({
  width,
  children,
  className = '',
}: {
  width: number
  children: ReactNode
  className?: string
}) {
  const scale = width / PHONE_W
  return (
    <div
      className={`relative ${className}`}
      style={{ width, height: PHONE_H * scale }}
    >
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <PhoneFrame>{children}</PhoneFrame>
      </div>
    </div>
  )
}
