# Handoff: Portfolio Redesign

## Overview
A full redesign of Ben Walderman's personal portfolio site. The redesign covers three pages: Home, Projects, and Contact. The goal was to move away from a generic centered-card layout toward an editorial, left-aligned typographic style with a stronger visual identity.

## About the Design Files
The files in this bundle are **design references created in HTML** — prototypes showing intended look and behavior, not production code to copy directly. The task is to **recreate these designs in the existing Next.js codebase** (`/src/app/`) using its established patterns, components (shadcn/ui), and Tailwind CSS conventions. Do not ship the HTML file directly.

## Fidelity
**High-fidelity.** Colors, typography, spacing, and interactions are intentional and should be matched as closely as possible. The existing design tokens (CSS custom properties in `globals.css`) should be reused — the redesign is built on top of the same token system.

---

## Screens / Views

### 1. Home (`/`)

**Purpose:** Hero landing page. Communicates who Ben is at a glance.

**Layout:**
- Full viewport height (`min-h-screen`), single column, left-aligned
- Content is vertically centered with `padding-top: 56px` (header offset)
- Inner container: `max-width: 1200px`, `padding: 72px 32px 48px`

**Elements (top to bottom):**

#### Overline
- Text: `"Software Engineer"`
- Style: `font-size: 11px`, `letter-spacing: 0.18em`, `text-transform: uppercase`, `color: var(--accent)`, `font-weight: 500`
- `margin-bottom: 28px`

#### Name / H1
- Text: `Ben` (newline) `Walderman.`
- `font-size: clamp(52px, 10vw, 120px)`, `font-weight: 700`, `line-height: 0.92`, `letter-spacing: -0.04em`
- `"Wald"` portion of "Walderman" and the trailing `.` are colored `var(--accent)` (orange)
- `margin-bottom: 36px`

#### Tagline
- Text: `"Building scalable backend systems and full-stack applications."`
- `font-size: clamp(14px, 2vw, 18px)`, `color: var(--muted-foreground)`, `max-width: 520px`, `line-height: 1.65`, `font-weight: 300`, `font-style: italic`
- `margin-bottom: 44px`

#### CTA Row
- Three inline elements, `flex-wrap: wrap`, `gap: 12px`, `align-items: center`
  1. **"View my work →"** — filled button, `background: var(--primary)`, `color: white`, `padding: 9px 20px`, `font-size: 12px`, `letter-spacing: 0.05em`, `border-radius: 6px`
  2. **"Get in touch"** — outline button, same sizing, `border: 1px solid var(--border)`, transparent background
  3. **Icon links** (email, LinkedIn, GitHub) — `36×36px` square buttons, `border: 1px solid var(--border)`, `border-radius: 6px`, icon centered, hover: border + icon color shift to `var(--fg)`
- `margin-bottom: 56px`

#### Stack Section
- `border-top: 1px solid var(--border)`, `padding-top: 32px`
- Label: `"Stack"` — `font-size: 10px`, `letter-spacing: 0.16em`, uppercase, `color: var(--muted-foreground)`, `margin-bottom: 16px`
- Pill tags for: `TypeScript`, `Node.js`, `PostgreSQL`, `Docker`, `GraphQL`, `React`, `Next.js`, `Git`
- Pill style: `font-size: 11px`, `padding: 3px 10px`, `border: 1px solid var(--border)`, `border-radius: 99px`, `color: var(--muted-foreground)`, `letter-spacing: 0.04em`

**Animations:**
- Page fades in + slides up on mount: `opacity 0→1, translateY 16px→0` over `0.6s ease` with `80ms` delay

---

### 2. Projects (`/projects`)

**Purpose:** Showcase three projects in an accordion list.

**Layout:**
- `max-width: 1200px` container, `padding: 64px 32px 96px`

**Page Header:**
- Overline: `"Work"` — same style as Home overline
- H1: `"Projects."` — `font-size: clamp(36px, 6vw, 72px)`, `font-weight: 700`, `letter-spacing: -0.04em`
- `margin-bottom: 64px`

**Project List:**
- Full-width list, separated by `border-top: 1px solid var(--border)`
- Last item followed by a closing `border-top`

**Each Project Row (collapsed):**

Grid: `grid-template-columns: 60px 1fr auto`, `gap: 24px`, cursor pointer, whole row is clickable

- **Col 1:** Project number (`01`, `02`, `03`) — `font-size: 11px`, `color: var(--muted-foreground)`, `letter-spacing: 0.1em`, `padding-top: 4px`
- **Col 2:**
  - Title + subtitle on same row: title `font-size: clamp(22px, 3.5vw, 38px)`, `font-weight: 700`, `letter-spacing: -0.03em`; subtitle `font-size: 13px`, `color: var(--muted-foreground)`, `font-style: italic`, `font-weight: 300`
  - Award badge (if present) — pill tag with `color: var(--accent)`, `border-color: var(--accent)`, `font-size: 10px`
  - Tech pills below (same pill style as Home stack)
- **Col 3 (right-aligned):** Period, category label (`font-size: 11px`, `color: var(--muted-foreground)`), and a `+` toggle icon that rotates 45° when open

**Expanded State:**
- Smooth expand: `max-height` transition from `0 → 9000px` (or use CSS grid rows trick), `opacity 0→1`, `padding-top: 32px`
- Inner grid: `grid-template-columns: 60px 1fr` (spacer + content), then content is `grid-template-columns: 1fr 1fr`, `gap: 48px`
  - **Left:** Image carousel (see below)
  - **Right:**
    - Description paragraph: `font-size: 14px`, `color: var(--muted-foreground)`, `line-height: 1.8`, `font-weight: 300`, `margin-bottom: 20px`
    - Bullet list: each item prefixed with an `—` in `var(--accent)` color, `font-size: 13px`, `line-height: 1.7`, `gap: 10px` between dash and text
    - CTA buttons: "Live Demo" (filled) and "View Code" (outline), same button style as Home

**Carousel:**
- Aspect ratio `16/10`, `object-fit: cover`, `border-radius: 8px`, `border: 1px solid var(--border)`, `background: var(--muted)`
- Prev/next arrow buttons overlaid (`◁ ▷`): `32×32px`, semi-transparent dark background, `border-radius: 4px`
- Dot indicators at bottom: active dot `width: 18px`, inactive `width: 6px`, `height: 6px`, `border-radius: 3px`, `background: var(--accent)` for active
- Images transition with `opacity: 0.25s`

**Projects data:**
1. **SlugTrail** — Parking Solutions Platform — `slugtrail.link` — no GitHub (closed source)
2. **Rep Radar** — Workout Tracking Platform — `rep-radar-jet.vercel.app` — GitHub: `benwal737/rep-radar`
3. **Werewolf** — Multiplayer Web Game — `playwerewolf.online` — GitHub: `benwal737/werewolf`

---

### 3. Contact (`/contact`)

**Purpose:** Contact form + direct info.

**Layout:**
- `max-width: 1000px`, `padding: 64px 32px 96px`
- Two-column grid: `grid-template-columns: 1fr 1fr`, `gap: 96px`, `align-items: start`

**Left Column:**
- Overline: `"Contact"`
- H1: `"Let's talk."` — same large type treatment as Projects page
- Subtext: `"I'm open to new opportunities…"` — `font-size: 14px`, `color: var(--muted-foreground)`, `line-height: 1.8`, `max-width: 360px`, `font-weight: 300`
- Contact info block (`margin-top: 40px`, `flex-direction: column`, `gap: 16px`):
  - Each item: label in `10px` uppercase + `letter-spacing: 0.14em` + `color: var(--muted-foreground)`, value as a link in `13px` `color: var(--fg)`, hover → `color: var(--accent)`
  - Links: email, GitHub, LinkedIn

**Right Column (Form):**
- `flex-direction: column`, `gap: 20px`
- Name + Email in a `2-column` grid (`gap: 16px`)
- Subject full-width
- Message textarea: `rows: 6`, `resize: vertical`
- Submit button: full-width filled, `"Send message"` with send icon

**Input style:**
- `padding: 10px 14px`, `font-size: 13px`, monospace font, `background: var(--muted)` (subtle), `border: 1px solid var(--border)`, `border-radius: 6px`
- On focus: `border-color: var(--accent)`
- Labels: `font-size: 11px`, `letter-spacing: 0.1em`, uppercase, `color: var(--muted-foreground)`

**Form behavior:**
- On submit: opens `mailto:benlwalderman@gmail.com` with subject and body pre-filled
- After submit: success state shown inline (no new page needed) — centered checkmark circle + `"Message sent."` heading + note + `"Send another"` outline button

---

## Interactions & Behavior

| Interaction | Detail |
|---|---|
| Page navigation | SPA-style (no full reload). Active nav item underlined with `text-underline-offset: 4px`. Scroll to top on page change. |
| Project accordion | Only one open at a time. Click same project to close. `+` rotates 45° when open. |
| Dark mode toggle | Moon/sun icon in header. Toggles `.dark` class on `<html>`. Persists in `localStorage`. |
| Active page | Persists in `localStorage` (`bw_page`). |
| Page transitions | Each page fades in + slides up `12–16px` on mount, ~`0.5s ease`, `60–80ms` delay. |
| Carousel | Click arrows or dots to navigate. No autoplay. |

---

## Design Tokens

These map directly to existing `globals.css` custom properties. No new tokens needed.

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--background` | `oklch(0.975 0.006 85)` | `oklch(0.14 0.008 260)` | Page background (warm off-white) |
| `--foreground` | `oklch(0.13 0.015 260)` | `oklch(0.88 0.005 85)` | Primary text |
| `--muted-foreground` | `oklch(0.52 0.018 264)` | `oklch(0.58 0.012 264)` | Secondary text |
| `--muted` | `oklch(0.93 0.007 85)` | `oklch(0.19 0.008 260)` | Input backgrounds |
| `--border` | `oklch(0.87 0.008 85)` | `oklch(0.25 0.008 260)` | Borders, dividers |
| `--primary` (`--accent`) | `oklch(0.67 0.137 48)` | `oklch(0.72 0.137 49)` | Orange accent — CTAs, highlights |
| `--card` | `oklch(0.99 0.003 85)` | `oklch(0.17 0.008 260)` | Cards |

**Typography:** `JetBrains Mono` (or `Geist Mono` as already configured) — monospace throughout. No separate display/body split.

**Border radius:** `6px` for buttons/inputs, `8px` for image cards, `99px` for pills, `50%` for icon circles.

---

## Assets

All project screenshot images are in `/public/` in the existing codebase:

| File | Used in |
|---|---|
| `landing.png`, `admin.png`, `action.png`, `assistant.png` | SlugTrail carousel |
| `rep-radar-landing.png`, `rep-radar-workout.png`, `rep-radar-progress.png` | Rep Radar carousel |
| `werewolf-home.png`, `lobby.png` | Werewolf carousel |

---

## Files

| File | Description |
|---|---|
| `Portfolio.html` | Full hi-fi prototype — all three pages, dark mode, accordion, carousel, contact form. Open in a browser to review the design. |

## Implementation Notes

- The existing `Carousel.tsx` and `FadeContent.tsx` components can be reused or replaced with the simpler implementations shown in the prototype.
- The prototype uses a client-side SPA router for simplicity — in Next.js these should be separate route files (`/`, `/projects`, `/contact`) as they already are.
- The `Header` component (`/src/components/header.tsx`) needs updating: reduce height to `h-14` (56px), change active state to underline style, remove the `Button` wrappers in favor of plain links or minimal styled buttons.
- The `ModeToggle` component can stay — just restyle the trigger to match the `16×16` icon button shown.
- Remove the `SplitText` animation on the homepage — the new design uses a simpler CSS fade-in entrance.
