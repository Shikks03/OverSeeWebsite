# Product

## Register

brand

## Platform

web

## Users

Two audiences share this single page. The primary audience is Filipino parents of school-age children who own Android devices — worried, non-technical, evaluating whether a monitoring app is trustworthy or creepy. The secondary audience is portfolio reviewers (recruiters, engineers) assessing the front-end craft of the thesis team that built OverSee; they judge the page itself as evidence of skill.

## Product Purpose

A single-page marketing + download site for OverSee, an Android parental-monitoring app that detects and scores inappropriate language (English and Filipino, including obfuscated spellings) on children's devices. The site must look like polished, shipped software: it explains the detection pipeline, defuses the privacy objection, proves the results with real research metrics, and delivers the APK download. Success = a parent understands and trusts the pipeline within one scroll, and a reviewer says "who built this?"

## Positioning

OverSee catches the words filters miss — it reads the screen the way a person would, then deletes what it saw.

## Conversion & proof

- Primary CTA: **Download for Android** (Drive-hosted APK, `[DRIVE_APK_URL]`).
- Secondary CTA: **See how it works** — smooth-scroll to the pinned pipeline.
- The line a visitor remembers: *"Catches the words filters miss."*
- Belief ladder: (1) keyword filters miss what kids actually type → (2) OverSee reads the screen like a person: capture → OCR → fuzzy match → score → (3) it's not creepy: screenshots are deleted the instant text is read, nothing raw stored → (4) it's proven: 98.75% accuracy, 94%+ on obfuscated text, validated in a formal FEU Tech study → (5) download.
- Proof on hand: verified thesis metrics (98.75% detection accuracy, 94%+ obfuscated extraction, 100% baseline OCR, 4.53–4.87 "Strongly Agree" evaluation, ISO-tested low battery/CPU overhead), official thesis title, FEU Institute of Technology attribution, a live in-page demo widget that actually catches and scores obfuscated words.

## Brand Personality

Calm, protective, precise. Warm and human, never clinical or surveillance-toned — this is child safety, so nothing sharp or edgy. The tone reference is Aura's family-safety warmth (spacious, reassuring), but the motion has to exceed it: one continuous, seamless scroll story rather than independent section reveals. Emotional goals: relief and confidence for parents; quiet technical admiration for reviewers.

## Anti-references

- Aura's palette (purple/lavender), breadth (huge feature grids), and conventional per-section scroll-reveal transition style.
- Spyware/surveillance aesthetics: dark-terminal looks, red alerts everywhere, fear-mongering copy.
- Generic AI landing-page grammar: uppercase tracked eyebrows above every section, identical icon-card grids, gradient text, hero-metric templates.
- Academic poster energy — the thesis is proof, not the framing; metrics read as product stats.

## Design Principles

1. **One continuous story, no seams.** Background color, the phone, and scroll velocity thread through the whole page; elements persist and morph across boundaries instead of re-introducing themselves.
2. **The pipeline is the hero.** Every other section supports the pinned 4-beat sequence; spend the effort there.
3. **Show, don't claim.** Words light up, the phone reads its own screen, the demo widget really scores input — demonstration beats assertion.
4. **Answer "is this creepy?" immediately after showing the watching.** The privacy dissolve directly follows the pipeline, framed as a promise, not a footnote.
5. **Restraint earns trust.** Subtle parallax, small ease set, severity colors only where severity is the subject. If in doubt, do less.

## Accessibility & Inclusion

Dual reduced-motion system: honor OS `prefers-reduced-motion` AND a manual labeled footer toggle; either disables pinning, scrubbing, persistent-phone morphing, parallax, and background interpolation, falling back to static stacked layout with simple fades. Semantic HTML, alt text everywhere, keyboard-focusable interactive elements, WCAG AA contrast (verify blue-on-cream and white-on-navy pairs). Touch devices never get the pinned pipeline. Target smooth 60fps on mid-range hardware.
