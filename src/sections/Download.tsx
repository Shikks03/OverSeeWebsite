import { ChevronDown, Download as DownloadIcon } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

const STEPS = [
  <>
    Tap <strong>Download</strong> — you'll be taken to Google Drive. If Drive says it{' '}
    <em>“can't scan this file for viruses,”</em> choose <strong>Download anyway</strong> (this is
    normal for APK files).
  </>,
  <>
    Open the downloaded <strong>.apk</strong> file.
  </>,
  <>
    If Android warns about installing from this source, tap{' '}
    <strong>Settings → allow from this source</strong> (you can turn it back off after).
  </>,
  <>
    Tap <strong>Install</strong>, then <strong>Open</strong>.
  </>,
]

export function Download() {
  const { apkRequirements: req } = siteConfig
  return (
    <section id="download" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-brand-gradient px-7 py-16 sm:px-14 sm:py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2 className="max-w-lg font-display text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.1] text-navy-deep">
              Put OverSee on your child's phone tonight.
            </h2>
            <a
              href={siteConfig.driveApkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-navy-deep px-8 py-4 text-lg font-bold text-white shadow-[0_18px_40px_-14px_rgba(15,58,82,0.55)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <DownloadIcon className="h-5 w-5" aria-hidden />
              Download for Android
            </a>
            <p className="mt-5 text-[15px] font-semibold text-navy-deep/80">
              {req.android} · {req.size} · {req.version}
            </p>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-navy-deep/75">
              OverSee asks only for the screen-reading permission its pipeline needs — flagged
              words stay between you and your child's device.
            </p>
          </div>

          <details className="group rounded-3xl bg-cream p-7 open:pb-8 sm:p-8">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
              How to install (it's a Drive-hosted APK)
              <ChevronDown
                className="h-5 w-5 shrink-0 text-ink-soft transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <ol className="mt-6 space-y-5">
              {STEPS.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-navy-deep">
                    {i + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-ink-soft [&_strong]:text-ink">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </section>
  )
}
