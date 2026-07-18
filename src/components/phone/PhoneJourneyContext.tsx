import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type SlotName = 'hero' | 'dashboard'

interface PhoneJourneyValue {
  slots: Partial<Record<SlotName, HTMLElement>>
  setSlot: (name: SlotName, el: HTMLElement | null) => void
  /** Section elements the journey scrubs against. */
  pipelineEl: HTMLElement | null
  setPipelineEl: (el: HTMLElement | null) => void
  privacyEl: HTMLElement | null
  setPrivacyEl: (el: HTMLElement | null) => void
  /** The persistent phone's screen node — the Pipeline portals its beats in here. */
  screenEl: HTMLElement | null
  setScreenEl: (el: HTMLElement | null) => void
  /** Layers inside the persistent phone the journey/pipeline crossfade. */
  dashboardLayerEl: HTMLElement | null
  setDashboardLayerEl: (el: HTMLElement | null) => void
  beatsLayerEl: HTMLElement | null
  setBeatsLayerEl: (el: HTMLElement | null) => void
}

const Ctx = createContext<PhoneJourneyValue | null>(null)

export function PhoneJourneyProvider({ children }: { children: ReactNode }) {
  const [slots, setSlots] = useState<Partial<Record<SlotName, HTMLElement>>>({})
  const [pipelineEl, setPipelineEl] = useState<HTMLElement | null>(null)
  const [privacyEl, setPrivacyEl] = useState<HTMLElement | null>(null)
  const [screenEl, setScreenEl] = useState<HTMLElement | null>(null)
  const [dashboardLayerEl, setDashboardLayerEl] = useState<HTMLElement | null>(null)
  const [beatsLayerEl, setBeatsLayerEl] = useState<HTMLElement | null>(null)

  const setSlot = useCallback((name: SlotName, el: HTMLElement | null) => {
    setSlots((prev) => {
      if (el === null) {
        if (!(name in prev)) return prev
        const next = { ...prev }
        delete next[name]
        return next
      }
      if (prev[name] === el) return prev
      return { ...prev, [name]: el }
    })
  }, [])

  const value = useMemo(
    () => ({
      slots,
      setSlot,
      pipelineEl,
      setPipelineEl,
      privacyEl,
      setPrivacyEl,
      screenEl,
      setScreenEl,
      dashboardLayerEl,
      setDashboardLayerEl,
      beatsLayerEl,
      setBeatsLayerEl,
    }),
    [slots, setSlot, pipelineEl, privacyEl, screenEl, dashboardLayerEl, beatsLayerEl],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function usePhoneJourney(): PhoneJourneyValue {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('usePhoneJourney must be used inside <PhoneJourneyProvider>')
  return ctx
}
