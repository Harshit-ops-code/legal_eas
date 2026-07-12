# Document 04: UI/UX Design Brief
**Visual language, component system, and interaction design**

## Aesthetic Direction
* **Overall Feel:** Trustworthy, intelligent, accessible. Like Notion meets a law firm but approachable. Never corporate or cold.
* **Inspiration Apps:** Notion (clean structure), Linear (sharp UI), Perplexity (AI chat feel), Clearco (financial trust).
* **Tone:** Professional but friendly. Never uses legal jargon in UI. Always plain English.
* **Mode:** Light mode primary. Dark mode in v2.

---

## Color System
| Token | Hex | Usage |
|---|---|---|
| **Primary** | `#0F2645` | Nav, headings, agent backgrounds, primary text |
| **Accent** | `#2D6BE4` | CTAs, links, active states, progress bars, score rings |
| **Success** | `#16A34A` | Safe clauses, eligible badges, resolved cases |
| **Warning** | `#D97706` | Medium risk, expiry alerts, pending states |
| **Danger** | `#DC2626` | High risk clauses, urgent deadlines, errors |
| **Purple** | `#7C3AED` | Family agent, AI-generated content badges |
| **Cyan** | `#0891B2` | Education agent, info states |
| **Background** | `#F8FAFF` | Page background (very light blue-white) |
| **Surface** | `#FFFFFF` | Cards, modals, sidebars |
| **Border** | `#E2E8F0` | Card borders, dividers, input borders |
| **Text Primary** | `#0F172A` | Main body text, headings |
| **Text Muted** | `#64748B` | Secondary labels, placeholders, captions |

---

## Typography
| Element | Font | Size | Weight |
|---|---|---|---|
| **Page Title (H1)** | Inter | 32-48px | Bold 700 |
| **Section Title (H2)** | Inter | 24px | Semibold 600 |
| **Card Title (H3)** | Inter | 18px | Semibold 600 |
| **Body Text** | Inter | 15px | Regular 400 |
| **Small / Caption** | Inter | 12-13px | Regular 400 / Medium 500 |
| **Legal Reference** | JetBrains Mono | 12px | Regular 400 |
| **Button** | Inter | 14px | Semibold 600 |
| **Badge / Pill** | Inter | 11-12px | Medium 500 |

---

## Component Specifications
* **Border Radius:** Cards: 12px. Modals: 16px. Buttons: 10px. Pills/badges: 20px (full). Input fields: 8px.
* **Shadows:** Cards: `0 1px 3px rgba(0,0,0,0.08)`. Modals: `0 8px 32px rgba(0,0,0,0.12)`. No heavy drop shadows.
* **Spacing Scale:** 4px base unit: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px.
* **Button Sizes:** Large: 48px height (hero CTA). Default: 40px. Small: 32px. Icon button: 36x36px.
* **Input Fields:** Height: 44px. Padding: 12px horizontal. Border: 1px `#E2E8F0`. Focus: 2px `#2D6BE4` ring.
* **Cards:** White background. 1px `#E2E8F0` border. 12px radius. 20-24px padding. Hover: `translateY(-2px)`.
* **Badges:** Rounded pill. Color-coded per risk/status. 4px 12px padding. 12px font.
* **Chat Bubbles:** User: right-aligned, `#2D6BE4` bg, white text, radius 18px 18px 4px 18px. Agent: left-aligned, white, border, radius 18px 18px 18px 4px.

---

## Motion & Animation
* **Page Transitions:** 200ms ease fade — never jarring.
* **Card Hover:** `translateY(-2px)` + shadow increase — 150ms ease.
* **Health Score Ring:** Animate 0 $\rightarrow$ score value on first load — 1.2s ease.
* **Progress Bars:** Fill left to right on mount — 0.8s ease per bar, staggered 0.2s.
* **Chat Messages:** Slide in from direction of sender — 200ms.
* **Agent Switch:** Cross-fade between agent color themes — 250ms.
* **Toast Notifications:** Slide up from bottom — 200ms. Auto-dismiss 3s. Slide down on dismiss.
* **Loading Skeleton:** Shimmer animation on all data-fetching states — never blank screens.

---

## Accessibility
* **Color Contrast:** Minimum 4.5:1 ratio for all body text. 3:1 for large text/UI elements.
* **Focus States:** 2px solid `#2D6BE4` outline on all interactive elements. Never remove focus rings.
* **Touch Targets:** Minimum 44x44px for all tappable elements on mobile.
* **Icons:** Always paired with text label OR `aria-label` attribute. Never icon-only without aria.
* **Error Messages:** Always in text, never color-only. Red icon + red text + descriptive message.
