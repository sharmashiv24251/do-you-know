# Design

## Color Palette

```css
:root {
  /* Backgrounds */
  --color-bg:        #111009;   /* page / phone frame interior */
  --color-surface:   #1C1B17;   /* cards, nav bar, bottom sheet */
  --color-frame:     #0A0A08;   /* phone frame (desktop) */
  --color-overlay:   rgba(0, 0, 0, 0.4); /* back-button backdrop */

  /* Text */
  --color-ink:       #EDE9DF;   /* primary cream */
  --color-ink-muted: #79786F;   /* secondary / metadata */

  /* Accent */
  --color-gold:      #C9A96E;   /* primary accent — interactions, verified, active states */
  --color-gold-dim:  rgba(201, 169, 110, 0.12); /* card borders (rest) */
  --color-gold-active: rgba(201, 169, 110, 0.5); /* card borders (selected) */
  --color-gold-rim:  rgba(201, 169, 110, 0.2);   /* phone frame border */

  /* Borders */
  --color-border:    rgba(237, 233, 223, 0.07);  /* global hairlines */
  --color-border-nav: rgba(237, 233, 223, 0.06); /* bottom nav top border */
  --color-border-cta: rgba(237, 233, 223, 0.08); /* sticky CTA top border */

  /* Semantic states */
  --color-available-today: #3A7D5C;  /* green dot / available today */
  --color-available-soon:  #C9A96E;  /* gold dot / available this week */
}
```

## Typography

### Font Families

| Role | Family | Source |
|---|---|---|
| Display / names / headings | Cormorant Garant | Google Fonts — `ital,wght@0,400;0,600;1,400` |
| Body / UI / labels / buttons | Inter | Google Fonts — `wght@400;500` |

### Scale

| Token | Size | Weight | Family | Use |
|---|---|---|---|---|
| `--text-display` | 34px | 400 | Cormorant | Screen 1 hero heading |
| `--text-name` | 28px | 400 | Cormorant | Profile name |
| `--text-wordmark` | 20px | 400 | Cormorant | Top bar wordmark |
| `--text-card-title` | 18px | 600 | Cormorant | Talent card name |
| `--text-role-card` | 17px | 400 | Cormorant | Role grid name |
| `--text-body` | 14px | 400 | Inter | Bio, sub-headings |
| `--text-filter` | 13px | 400 | Inter | Availability summary, review body |
| `--text-chip` | 12px | 400 | Inter | Chips, ratings, talent meta |
| `--text-small` | 11px | 400–500 | Inter | Eyebrows, tags, counts, status bar |

- Line height: 1.1 on display heads, 1.65 on bio/prose
- Eyebrows: Inter 11px, uppercase, letter-spacing 0.14em, gold

## Spacing & Sizing

| Token | Value | Use |
|---|---|---|
| Top bar height | 56px | All screens |
| Bottom nav height | 64px | All screens |
| Card padding | 20px 16px | Role grid cards |
| Talent card padding | 16px | Talent list cards |
| Card gap | 12px | Role grid + talent list |
| Role card height | 120px | Role grid fixed height |
| Avatar (list) | 56px | Talent cards |
| Avatar (profile) | 80px | Screen 3 header |
| Avatar (chip) | 32px | "Most Booked" chips, top-bar initials |
| CTA sticky height | 80px | Screen 3 sticky bottom |
| Bottom sheet drag handle | 40px × 4px | Booking sheet |
| Status bar height | 20px | Phone frame only |
| Home indicator | 134px × 5px | Phone frame only |

## Border Radius

| Context | Radius |
|---|---|
| Cards | 12px |
| Buttons | 4px |
| Specialty / venue tags | 4px |
| Filter chips / chips | 20px (pill) |
| Avatar circles | 50% |
| Bottom sheet | 20px 20px 0 0 |
| Back button circle | 50% (36px) |
| Availability pill | 20px |

## Components

### Phone Frame (desktop wrapper)
390×844px, centered. Frame: `#0A0A08`, border-radius 44px, 2px border `rgba(201,169,110,0.2)`, box-shadow `0 40px 80px rgba(0,0,0,0.6)`. Contains status bar (top) + home indicator (bottom) + screen area.

### Role Grid Card
2-col grid, 120px height, bg `#1C1B17`, border `rgba(201,169,110,0.12)`, radius 12px, padding 20px 16px. Contains: SVG icon (32px, gold stroke 1.5px), role name (Cormorant 17px cream), staff count (Inter 11px muted). On press: gold border `rgba(201,169,110,0.5)` + `scale(0.97)`.

### Talent Card
Horizontal flex, bg `#1C1B17`, radius 12px, padding 16px. Left: 56px avatar with gold border + availability dot. Right: name row, role+exp row, venues row, stats row. On hover/press: border `rgba(201,169,110,0.3)` + `scale(0.99)`.

### Filter Chip
Active: gold bg `#C9A96E`, dark text. Inactive: `#1C1B17` bg, cream text, gold border 0.5px. Both: Inter 12px, radius 20px, padding 6px 14px.

### Bottom Nav
64px, bg `#0D0C09`, border-top 1px solid `rgba(237,233,223,0.06)`. Active tab: gold icon + gold dot below (4px circle). Inactive: muted `#79786F`.

### Booking Bottom Sheet
Slides up from bottom: `translateY(100% → 0)`, 300ms ease. Bg `#1C1B17`, radius 20px 20px 0 0. Contains: drag handle, heading (Cormorant 24px), date/time rows, summary, full-width gold CTA. Dismiss: tap outside or drag down.

### Sticky CTA (Screen 3)
80px, bg `#111009`, border-top `rgba(237,233,223,0.08)`. Two buttons side-by-side: ghost "Send Enquiry" (`flex:1`) + gold "Book This Shift →" (`flex:1.6`). Both 46px height, radius 4px.

## Navigation & Motion

### Screen Transitions
Position: absolute screens, 100% width/height, JS class toggling.

- **Forward (→)**: new screen `translateX(100% → 0)` + current `translateX(0 → -30%)`, simultaneous, 380ms `cubic-bezier(0.32, 0, 0.67, 0)`
- **Back (←)**: reverse — current `translateX(0 → 100%)`, previous `translateX(-30% → 0)`
- **`prefers-reduced-motion`**: instant show/hide, no transforms

### Bottom Sheet
`translateY(100% → 0)`, 300ms ease. Dismiss reverses.

## Implementation Notes

- **Single HTML file** — inline CSS + JS only. No React, no external libraries.
- Google Fonts loaded via `<link>` in `<head>`.
- All 3 screens present in DOM, shown/hidden via JS class toggling.
- Core interactions use touch events (not hover-dependent) for mobile Safari compatibility.
- Touch targets ≥48px throughout.
- No white backgrounds anywhere.
