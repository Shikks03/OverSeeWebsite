import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useMotion } from '../motion/MotionProvider'
import { useBackgroundZone, BG } from '../components/BackgroundLayer'
import { siteConfig } from '../config/siteConfig'

const SEV_COLOR: Record<string, string> = {
  low: '#5BCBFF',
  mid: '#F4B740',
  high: '#E8663C',
  severe: '#D8352A',
}

function Msg({
  who,
  time,
  children,
}: {
  who: string
  time: string
  children: React.ReactNode
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-soft text-[11px] font-bold text-brand-blue-light">
        {who.slice(0, 2).toUpperCase()}
      </span>
      <div>
        <p className="text-[13px] font-semibold text-white/80">
          {who} <span className="ml-1.5 font-normal text-white/35">{time}</span>
        </p>
        <p className="mt-1 text-[15px] leading-relaxed text-white/45">{children}</p>
      </div>
    </div>
  )
}

export function Problem() {
  const sectionRef = useRef<HTMLElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const { motionOK } = useMotion()
  useBackgroundZone(sectionRef, BG.cream, BG.navyDeeper, { start: 'top 85%', end: 'top 30%' })

  // Severity-color reveal on disguised words (existing)
  useGSAP(
    () => {
      if (!motionOK || !sectionRef.current) return
      const marks = sectionRef.current.querySelectorAll<HTMLElement>('mark[data-sev]')
      marks.forEach((m) => {
        gsap.set(m, {
          color: 'rgba(255,255,255,0.45)',
          borderBottomColor: 'transparent',
        })
      })
      gsap.to(marks, {
        color: (_i, el) => SEV_COLOR[(el as HTMLElement).dataset.sev ?? 'mid'],
        borderBottomColor: (_i, el) => SEV_COLOR[(el as HTMLElement).dataset.sev ?? 'mid'],
        textShadow: '0 0 18px rgba(232,102,60,0.35)',
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.35,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 45%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { dependencies: [motionOK], revertOnUpdate: true, scope: sectionRef },
  )

  // One-shot fade-up reveal for the citation stats block
  useGSAP(
    () => {
      if (!motionOK || !statsRef.current) return
      gsap.from(statsRef.current, {
        autoAlpha: 0,
        y: 24,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    },
    { dependencies: [motionOK], revertOnUpdate: true, scope: statsRef },
  )

  const { fbAccounts, onlineRisks } = siteConfig.problemStats

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="dark-static relative flex min-h-svh items-center py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          {/* Big-number emotional stats — cited from verified external sources */}
          <div ref={statsRef} className="mb-10 space-y-6">
            {/* Primary stat: 73.2% */}
            <div>
              <p
                className="font-display font-medium leading-none text-brand-blue-light"
                style={{ fontSize: 'clamp(3rem,6vw,4.5rem)' }}
              >
                {fbAccounts.value}
              </p>
              <p className="mt-2 max-w-[34ch] text-base leading-snug text-white/85">
                {fbAccounts.text}
              </p>
              <p className="mt-1.5 text-xs text-white/40">{fbAccounts.source}</p>
            </div>

            {/* Secondary stat: nearly 70% */}
            <div>
              <p
                className="font-display font-medium leading-none text-white/80"
                style={{ fontSize: 'clamp(2rem,3.8vw,3rem)' }}
              >
                {onlineRisks.prefix}{' '}
                <span className="text-white">{onlineRisks.value}</span>
              </p>
              <p className="mt-2 max-w-[34ch] text-sm leading-snug text-white/75">
                {onlineRisks.text}
              </p>
              <p className="mt-1.5 text-xs text-white/40">{onlineRisks.source}</p>
            </div>
          </div>

          <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-medium leading-[1.12] text-white">
            Keyword filters miss what kids actually type.
          </h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/60">
            A standard filter catches <em className="not-italic text-white/85">"shit."</em> It
            doesn't catch <span className="text-white/85">sh1t</span>,{' '}
            <span className="text-white/85">s&nbsp;h&nbsp;i&nbsp;t</span>, or the Filipino
            variants kids actually use.
          </p>
        </div>

        {/* the thread — harmful words light up in severity colors as you scroll */}
        <div
          className="rounded-3xl border border-white/8 bg-navy-deep/60 p-7 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-9"
          aria-label="Example of a chat where disguised inappropriate words are highlighted"
        >
          <p className="text-[11px] font-semibold tracking-wide text-white/30">
            GROUP CHAT · TONIGHT
          </p>
          <div className="mt-6 space-y-6">
            <Msg who="drew" time="8:03 PM">
              dala mo mamaya yung account mo ha,{' '}
              <mark data-sev="high" className="border-b-2 border-transparent bg-transparent font-semibold text-inherit">
                f*ck
              </mark>{' '}
              this game pero isa pa HAHAHA
            </Msg>
            <Msg who="kc" time="8:04 PM">
              <mark data-sev="high" className="border-b-2 border-transparent bg-transparent font-semibold text-inherit">
                sh1t
              </mark>{' '}
              di ako makapasok sa lobby, lag na naman
            </Msg>
            <Msg who="migo" time="8:06 PM">
              <mark data-sev="mid" className="border-b-2 border-transparent bg-transparent font-semibold text-inherit">
                t@nga
              </mark>{' '}
              mo ba HAHAHA restart mo yung router niyo
            </Msg>
          </div>
          <p className="mt-8 border-t border-white/8 pt-5 text-[13px] leading-relaxed text-white/40">
            Three disguised words. A keyword filter sees none of them.
          </p>
        </div>
      </div>
    </section>
  )
}
