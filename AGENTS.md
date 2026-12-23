# AGENTS.md

Guidance for coding agents working on the HDM Heaven's Dew Montessori website.

**Read [`CLAUDE.md`](./CLAUDE.md) before making changes.** It is the single source of truth for this repo:
ground rules from the site owner (never reword copy, near-black text with gold accent words, default-colour icons),
the design system (`section-title`, `site-container`, `SectionTag`, brand tones), navigation (`nav-data.ts`),
route notes and redirects, the page redesign checklist and status, Supabase, the admin dashboard and the upload flow.

School name: always "HDM Heaven's Dew Montessori" or "Heaven's Dew Montessori School", never the bare name
(the anthem lyrics are the only exception).

Inner-page sections use `.page-section` (equal top/bottom spacing) and `.section-head` (equal gap under titles).

Quick checks before you finish: `bun x tsc --noEmit` and `bun run build` (no tests; `bun lint` currently crashes).
