import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)
if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__ST = ScrollTrigger

const STORAGE_KEY = 'oversee-reduced-motion'

interface MotionContextValue {
  /** Any scroll-driven animation allowed (false under OS pref OR manual toggle). */
  motionOK: boolean
  /** Persistent phone + pinned pipeline allowed (desktop, fine pointer, motion on). */
  journeyOK: boolean
  reducedByUser: boolean
  setReducedByUser: (v: boolean) => void
  /** Smooth-scroll to an anchor (respects reduced motion by jumping instantly). */
  scrollTo: (target: string) => void
}

const MotionContext = createContext<MotionContextValue | null>(null)

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    setMatches(mql.matches)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const osReduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const isDesktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)')
  const [reducedByUser, setReducedByUserState] = useState(
    () => typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY) === 'true',
  )
  const lenisRef = useRef<Lenis | null>(null)

  const motionOK = !osReduced && !reducedByUser
  const journeyOK = motionOK && isDesktop

  const setReducedByUser = useCallback((v: boolean) => {
    setReducedByUserState(v)
    localStorage.setItem(STORAGE_KEY, String(v))
  }, [])

  // Reflect the combined state as a class so pure-CSS fallbacks kick in too.
  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', !motionOK)
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [motionOK, journeyOK])

  // Lenis inertial scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    if (!motionOK) return
    const lenis = new Lenis({ autoRaf: false, lerp: 0.11 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [motionOK])

  const scrollTo = useCallback(
    (target: string) => {
      const el = document.querySelector(target)
      if (!el) return
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el as HTMLElement, { offset: -64, duration: 1.4 })
      } else {
        el.scrollIntoView({ behavior: 'auto', block: 'start' })
      }
    },
    [],
  )

  return (
    <MotionContext.Provider
      value={{ motionOK, journeyOK, reducedByUser, setReducedByUser, scrollTo }}
    >
      {children}
    </MotionContext.Provider>
  )
}

export function useMotion(): MotionContextValue {
  const ctx = useContext(MotionContext)
  if (!ctx) throw new Error('useMotion must be used inside <MotionProvider>')
  return ctx
}
