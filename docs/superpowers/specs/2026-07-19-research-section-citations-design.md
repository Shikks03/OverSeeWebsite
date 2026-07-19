# Research Section, Citations, and APK Download Wiring — Design

**Date:** 2026-07-19
**Status:** Approved (design), pending implementation plan

## Problem

The OverSee landing page cites thesis results but offers no on-page home for the
research itself. Today the "Research" nav link and an inline `ResearchLinks` row
just open the raw IEEE PDF in a new tab. We want visitors to be able to read the
paper and poster, and copy a citation in the style they need — without distorting
the existing warm, motion-driven, single-scroll design. Separately, the Download
section is fully built for a Google-Drive-hosted APK but its link and metadata are
still placeholders; the real 103 MB APK is now hosted on Drive and needs wiring in.

## Goals

- A dedicated, discoverable **Research** section in the page flow.
- Paper and poster accessible for reference (view in-page + open the real files).
- One-click **copy citation** in IEEE, APA, MLA, and BibTeX.
- Wire the real Drive APK link + metadata into the existing Download section.
- Zero visual change to any existing section; strictly additive.

## Non-Goals

- No PDF rendering pipeline / first-page image extraction (use a generated cover).
- No routing / separate page (site is a single-page Vite SPA).
- No inline always-visible embedded PDF viewer.
- No changes to the full-thesis flow beyond the existing placeholder-aware behavior.
- Not hosting the APK in the repo (103 MB stays on Google Drive).

## Decisions (from brainstorming)

1. **Placement/form:** dedicated in-page section, inserted **after `Results`, before
   `Download`**, anchored `id="research"`.
2. **Presentation:** cover cards + on-demand **lightbox**, not an inline embedded
   viewer. Paper card uses a **generated title cover** (title/authors/venue on a
   brand-gradient background); poster card uses a thumbnail of the existing PNG.
3. **Citations:** IEEE, APA (7th), MLA (9th), BibTeX — switcher + copy button.
4. **APK:** Google Drive hosting (matches existing install copy). Link provided;
   size `103 MB`; version is an owner fill (default `1.0`).

## Architecture

Additive. New units, each with a single clear purpose:

### `src/lib/citations.ts` (pure, no React)
Single source of truth for citation strings.
- **Input:** a `CitationData` object (title, ordered `authors`, `year`, `institution`,
  `location`, `type: "B.S. thesis"`), sourced from `siteConfig`.
- **Output:** pure builder functions `ieee()`, `apa()`, `mla()`, `bibtex()` returning
  formatted strings, plus a `CITATION_FORMATS` ordered list of `{ id, label, build }`.
- **Why pure:** unit-testable; changing one config field updates every format
  consistently. What it depends on: only the data object passed in (no imports of
  React or DOM).

### `src/components/CitationBox.tsx`
- Renders the segmented **style switcher** (IEEE/APA/MLA/BibTeX), a monospace block
  showing the active format's string, and a **Copy** button.
- Copy uses `navigator.clipboard.writeText` with a **select-text fallback** when it
  rejects or is unavailable; shows an `aria-live` "Copied" confirmation that resets
  after ~2s.
- Depends on: `citations.ts` (for strings) and `siteConfig` (for the data object).
- Local state only: `activeFormat`, `copied`.

### `src/components/Lightbox.tsx`
- Reusable modal overlay for on-demand full view. Props: `open`, `onClose`,
  `title`, and content (either a PDF `src` → `<iframe>`, or an image `src` → `<img>`).
- Behavior: dimmed backdrop, close on **Esc / click-outside / ✕**, restores focus to
  the trigger on close, `role="dialog"` + `aria-modal`. Honors reduced-motion via the
  existing `MotionProvider`.
- Depends on: `MotionProvider` (for transitions/reduced-motion). No data deps.

### `src/sections/Research.tsx`
- Composes the section: heading + one-line intro, **Paper card**, **Poster card**,
  and `CitationBox`. Owns the lightbox open/close state and which artifact it shows.
- **Paper card:** generated cover (brand-gradient block with title, author surnames,
  `IEEE · 2026`), caption `IEEE Paper · PDF`, buttons **Preview** (opens lightbox with
  `research.ieeePaperPdf`) and **Open PDF ↗** (new tab).
- **Poster card:** `<img>` thumbnail of `research.posterImage`, caption
  `Research Poster · SRC 2026 · PNG`, buttons **Zoom** (lightbox) and **Open PNG ↗**.
- **Full thesis:** placeholder-aware via existing `isPlaceholder()`; renders
  "Full thesis coming soon" until `research.fullPaperUrl` is set.
- Reuses brand tokens (`cream`, `ink`, `ink-soft`, `brand-gradient`, `blue-text`,
  `hairline`, `font-display`) and the section reveal pattern used by peers.

### Edits to existing files (the only ones)
- **`src/App.tsx`** — import and insert `<Research />` between `<Results />` and
  `<Download />`.
- **`src/sections/Nav.tsx`** — the existing standalone "Research" anchor (desktop and
  mobile) currently uses `href={paperHref()}` with `target="_blank"` to open the PDF.
  Change it in place to an in-page scroll: `href="#research"` with an `onClick` calling
  `go('#research')` (the same handler the other `LINKS` use), and drop `target`/`rel`
  and the now-unused `paperHref` import. Its visual position in the bar is unchanged.
- **`src/config/siteConfig.ts`** —
  - `driveApkUrl`: set to `https://drive.google.com/file/d/1swehZ6y_iH85ONg6G1hGcE7NViUqD-bJ/view?usp=sharing`.
  - `apkRequirements.size`: `"103 MB"`; `version`: owner fill (default `"1.0"`).
  - Add `research.citation`: `{ authors: [ordered full names], year: 2026,
    institution: "FEU Institute of Technology", location: "Manila, Philippines",
    type: "B.S. thesis" }`. `thesisTitle` already exists and is reused.
- **`src/components/PaperLink.tsx`** — unchanged; `ResearchLinks`/`paperHref` remain
  available for the Footer. (Nav stops importing `paperHref`.)

`Download.tsx` requires **no structural change** — it reads the now-filled config.

## Data Flow

```
siteConfig.research.citation ─┐
siteConfig.thesisTitle ───────┼─> citations.ts builders ─> CitationBox (switch + copy)
                              ┘
siteConfig.research.ieeePaperPdf ─> Research paper card ─> Lightbox (iframe) / new tab
siteConfig.research.posterImage  ─> Research poster card ─> Lightbox (img) / new tab
siteConfig.driveApkUrl + apkRequirements ─> (existing) Download section
```

## Error Handling / Edge Cases

- **Clipboard blocked/unavailable:** fall back to selecting the citation text and
  show a "Press Ctrl/Cmd+C" hint; never throw.
- **Missing/failed asset (poster img, cover):** poster `<img>` uses an `onError`
  fallback to a neutral placeholder tile (mirrors the `Wordmark` logo pattern).
- **Placeholder full-thesis URL:** already handled by `isPlaceholder()`.
- **PDF blocked in iframe:** lightbox always also offers "Open in new tab" so the
  file is reachable even if the embed is refused.
- **Reduced motion:** lightbox and section reveals respect `MotionProvider`.

## Testing

- **`src/lib/citations.test.ts`** (vitest, matching existing style): assert the exact
  IEEE/APA/MLA/BibTeX output for the known thesis data, and that changing one input
  field (e.g., year) propagates to all formats.
- Keep `scripts/verify.mjs` green (typecheck/build/tests).
- Manual: section scrolls from nav, cards open lightbox, copy works + fallback,
  mobile layout, keyboard/Esc close.

## Verified Citation Data (do not change without checking the paper)

- **Title:** Detection and Scoring of Inappropriate Language in Children's Android
  Devices Using Levenshtein Algorithm
- **Authors (ordered):** Shikkari Jerard I. Ipil; Kyle Azriel P. Aganinta;
  Bea Margaret B. Ganotisi; John Benedict F. Tuyay
- **Type / Year:** B.S. thesis · 2026
- **Institution / Location:** FEU Institute of Technology, Manila, Philippines

## Owner Follow-ups

- Confirm APK **version** string (spec defaults to `1.0`).
- Optionally replace the generated paper cover with a real first-page render later.
- Paste the finalized full-thesis URL into `research.fullPaperUrl` when available.

## Implementation Note

Per the project's working preference, implementation of this spec will be delegated
to Sonnet coding subagents, with Fable planning and reviewing.
