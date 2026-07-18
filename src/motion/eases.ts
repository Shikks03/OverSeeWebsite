/** One small ease set for the whole site so everything feels like one system. */
export const EASE = {
  reveal: 'power2.out', // one-shot section reveals
  scrub: 'power3.inOut', // scrubbed / pipeline / phone-journey motion
  counter: 'power1.out', // stat count-ups
} as const

export const STAGGER = 0.1
export const REVEAL_Y = 28
export const REVEAL_DURATION = 0.9
