import { siteConfig } from '../config/siteConfig'

function initials(name: string): string {
  const parts = name.split(' ')
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function Team() {
  return (
    <section className="relative px-5 py-28 sm:px-8" aria-label="The team">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-xl font-display text-[clamp(2rem,4.2vw,3.1rem)] font-medium leading-[1.12] text-ink">
          Built by four Computer Science students.
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-soft">
          OverSee began as an undergraduate thesis at {siteConfig.institution} — researched,
          built, and formally evaluated by this team.
        </p>

        <ul className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.team.map((member, i) => (
            <li key={member.name} className={i % 2 === 1 ? 'lg:translate-y-7' : ''}>
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-soft text-lg font-bold text-brand-blue-light">
                {initials(member.name)}
              </span>
              <p className="mt-4 text-[17px] font-bold leading-snug text-ink">{member.name}</p>
              <p className="mt-1 text-sm text-ink-soft">{member.role}</p>
            </li>
          ))}
        </ul>

        <p className="mt-20 border-t border-hairline pt-8 text-[15px] leading-relaxed text-ink-soft">
          Advised by <span className="font-semibold text-ink">{siteConfig.adviser}</span> ·{' '}
          {siteConfig.institution} · {siteConfig.program}
        </p>
      </div>
    </section>
  )
}
