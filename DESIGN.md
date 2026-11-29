# Design System — Loudcase

## Product Context
- **What this is:** live, voice-based PM case interview practice. Candidates talk a case through with an AI interviewer and get a scored breakdown when they hang up.
- **Who it's for:** Product Managers preparing for interviews at tech companies.
- **Project type:** marketing site (home) + web app (case library, live session, history).
- **The one thing to remember:** practicing an interview feels as natural as a phone call — you talk, wherever you are.

## Aesthetic Direction
- **Direction:** precise, dark product UI (reference: Raycast) + realistic photography of real people talking on their phones.
- **Decoration:** minimal. No gradients, glows, shine effects or decorative blobs. Photos carry the human warmth.
- **Mood:** serious software, human use.

## Typography
- **Everything:** Geist (400/500/600). Headings 600 with tight tracking (−0.03 to −0.045em).
- **Data, labels, timers, scores:** Geist Mono with tabular numbers.
- **Loading:** Google Fonts (`family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500`).
- **Scale:** display 65px (41px mobile) · h1 44px (34–35px mobile) · h2 36px (28px mobile) · h3 17px · body 15px · small 13px · mono label 12px.

## Color
- **Approach:** restrained — neutrals do the work, one accent.
- **Background** `#0A0A0B` · **Surface** `#121214` · **Surface 2** `#1A1A1D`
- **Border** `#26262A` · **Border strong** `#34343A`
- **Text** `#F4F4F5` · **Muted** `#9A9AA3` · **Faint** `#5F5F67`
- **Accent (Loudcase orange)** `#F29A2E` — only for the primary action, the logo, and "live" indicators. Flat, never a gradient.
- **Semantic:** success `#3DD68C` · error `#F2555A`

## Spacing & Layout
- **Base unit:** 4px. Comfortable on marketing pages, compact in the app.
- **Container:** 1120px max, 24px side gutters.
- **Radius:** 6px (buttons, inputs, tags) · 10px (icon tiles) · 14px (cards, modals). Pills only for avatars.
- **Surfaces:** 1px borders plus a faint top highlight (`inset 0 1px 0 rgba(255,255,255,.05)`); shadows only on floating windows/modals.
- **Mobile:** horizontal swipe carousels for short card rows (context photos, skills) instead of tall stacks; one burger menu on every app page.

## Components
- **Buttons:** rectangular, 40px (46px large, 32px small). Primary = flat orange; secondary = surface-2 with border.
- **Live indicator:** a tiny animated orange voice wave (`.live-dot`), not a pulsing dot.
- **Company icons:** white brand marks on a dark rounded tile; letter monogram fallback in the same style.
- **Photography:** realistic smartphone-style candid photos, shared grade (slightly warm, soft blacks, light vignette and grain, 15% Loudcase-orange soft-light tint). AI-generated images must never be presented as real users or testimonials.

## Motion
- Minimal and functional: hover color/border changes (150ms), menu open/close, the live voice wave. Respect `prefers-reduced-motion`.

## Files
- `web/lc.css` — the design system (tokens, components, app nav). Used by index, login, session and history.
- `web/redesign.css` — layer that applies the same system on top of `styles.css` for pages that keep their older markup (practice, company, auth-recovery, premium-success, admin).
- `web/bump-version.sh` — run before committing CSS/JS changes so browsers fetch the new files.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-11-29 | Initial design system | Replace the "AI-made" look (gradients, shine, mixed fonts) with a Raycast-like product UI plus human photography; all-Geist after the serif option was rejected. |
