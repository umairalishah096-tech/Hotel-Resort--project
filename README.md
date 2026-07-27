# Elysian Grand Resort & Spa
### Premium 5-Star Luxury Hotel & Resort Website

A fully responsive, production-ready luxury hotel website built with pure HTML5, CSS3, and Vanilla JavaScript — no frameworks, no jQuery, no Bootstrap.

---

## Live Preview

Open `index.html` directly in any modern browser. No build step or server required.

---

## Project Structure

```
Hotel-Resort/
├── index.html              # Main HTML file (all sections)
├── css/
│   ├── style.css           # Core styles, CSS variables, all section styles
│   ├── responsive.css      # Mobile-first breakpoints + dark mode overrides
│   └── animations.css      # Keyframes, AOS states, hover & utility classes
├── js/
│   └── script.js           # All JavaScript features (see feature list below)
├── images/                 # Local images (project uses Unsplash CDN by default)
├── fonts/                  # Local font files (project uses Google Fonts CDN)
├── favicon/                # Favicon assets
└── README.md               # This file
```

---

## Features

### Design & UI
- **Apple-level premium UI** — glassmorphism cards, soft shadows, rounded corners
- **CSS Custom Properties** — full token system for colors, spacing, typography, shadows
- **Dark / Light Mode** — persisted in `localStorage`, respects `prefers-color-scheme`
- **4K Screen Support** — fluid typography with `clamp()`, max-width container at 1480px → 2200px
- **Accessibility** — semantic HTML5, ARIA roles/labels, focus-visible outlines, keyboard navigation throughout

### Sections
| Section | Features |
|---|---|
| **Header / Nav** | Sticky, transparent → glass effect on scroll, dropdown menus, active link indicator, mobile hamburger |
| **Hero** | Full-screen, parallax image zoom, floating shapes, animated badge + title + subtitle, stats row, scroll indicator |
| **Booking Search** | Glass card, date validation (min today, check-out after check-in), room/guest selects, loading state, success modal |
| **About** | Dual overlapping images with hover zoom, experience badge, feature list with animated icons |
| **Statistics** | Parallax background, animated counters (ease-out-quart), 4-column grid |
| **Rooms** | 4 cards (Standard → Presidential), image zoom, rating stars, feature chips, price, hover lift |
| **Services** | 10 service cards, icon spin/scale on hover, 5-column responsive grid |
| **Gallery** | Category filter (All/Rooms/Dining/Spa/Pool/Events), masonry grid, lightbox with swipe + keyboard |
| **Why Choose Us** | 6 cards, top-border reveal animation on hover |
| **Special Offers** | 3 offer cards with discount badges, feature lists, original vs. current pricing |
| **Pricing** | 4 tiers (Standard/Deluxe/Executive/Presidential), popular badge, feature check/cross list |
| **Testimonials** | Auto-play slider (3-up → 2-up → 1-up responsive), swipe support, dot navigation, pause on hover |
| **FAQ** | Single-open accordion with smooth height transition and icon rotation |
| **Contact** | Info cards, embedded map, full form with live validation (blur + submit), success message |
| **Footer** | 4-column layout, social links, newsletter signup, quick links, services, legal links |

### JavaScript Features
- Preloader with animated progress bar
- Scroll progress bar (top of page)
- Sticky navbar with glass blur on scroll
- Mobile menu with ESC/outside-click close, body scroll lock
- Smooth scroll to anchors (offset-adjusted for navbar height)
- Active nav link tracking via IntersectionObserver
- Dark/Light mode toggle (localStorage + system preference sync)
- Typing effect hero subtitle (5 rotating phrases)
- AOS — uses AOS library when loaded, falls back to custom IntersectionObserver
- Animated counters with ease-out-quart easing and number formatting
- Testimonials slider — autoplay, swipe, keyboard arrows, dot navigation, responsive breakpoints
- Gallery filter with hide/show animation
- Lightbox with swipe, keyboard (arrow keys + Escape), prev/next
- FAQ accordion (single-open)
- Booking form — date logic, loading state, confirmation modal
- Contact form — per-field live validation, email regex, loading state, success message
- Newsletter — email validation, loading spinner, success feedback
- Back-to-top button (visible after 400px scroll)
- Button ripple effect on all `.btn` elements
- JS-driven parallax on hero image (pointer devices only)
- Lazy image loading polyfill for older browsers
- Keyboard accessibility for dropdowns
- `throttle()` and `debounce()` utilities used throughout

---

## Color Palette

| Token | Value | Usage |
|---|---|---|
| `--color-primary` | `#0F766E` | Buttons, icons, accents |
| `--color-secondary` | `#D4AF37` | Gold accents, badges, stars |
| `--color-bg` | `#F8FAFC` | Page background |
| `--color-card` | `#FFFFFF` | Cards, forms |
| `--color-dark` | `#0F172A` | Dark sections, footer |
| `--color-text` | `#1E293B` | Body text |
| `--color-text-light` | `#64748B` | Secondary text |
| `--color-success` | `#16A34A` | Success states |

---

## Typography

| Role | Font | Weights |
|---|---|---|
| Headings | Poppins | 300, 400, 500, 600, 700, 800 |
| UI / Cards | Outfit | 300, 400, 500, 600, 700, 800 |
| Body / Forms | Inter | 300, 400, 500, 600, 700 |

---

## Responsive Breakpoints

| Breakpoint | Width | Target |
|---|---|---|
| Base | `< 480px` | Small mobile |
| `sm` | `≥ 480px` | Large mobile |
| `md` | `≥ 768px` | Tablet (nav switches to desktop) |
| `lg` | `≥ 1024px` | Desktop |
| `xl` | `≥ 1280px` | Large desktop |
| `2xl` | `≥ 1536px` | Wide / 1440p |
| `4K` | `≥ 2560px` | 4K / ultra-wide |

---

## External Dependencies (CDN)

All loaded via CDN — no npm install required.

| Library | Version | Purpose |
|---|---|---|
| Google Fonts | — | Poppins, Outfit, Inter |
| Font Awesome | 6.5.0 | All icons |
| AOS | 2.3.4 | Animate On Scroll |

---

## SEO

- `<title>` and `<meta description>` optimized
- Open Graph tags (Facebook/LinkedIn sharing)
- Twitter Card tags
- `<link rel="canonical">`
- Semantic HTML5 landmarks (`<header>`, `<main>`, `<footer>`, `<section>`, `<article>`, `<nav>`)
- All images have meaningful `alt` attributes
- `robots` meta tag set to `index, follow`

---

## Performance

- All images use native `loading="lazy"` with a JS polyfill fallback
- `throttle()` applied to all scroll listeners (16–100ms gates)
- `will-change: transform, opacity` scoped to actively animated elements; reset via `.animation-done` after completion
- Animations disabled for `prefers-reduced-motion: reduce`
- CSS loaded before JS; AOS initialized after `DOMContentLoaded`
- No blocking render dependencies

---

## Browser Support

| Browser | Support |
|---|---|
| Chrome / Edge | ✅ Full |
| Firefox | ✅ Full |
| Safari 15+ | ✅ Full |
| iOS Safari 15+ | ✅ Full |
| Samsung Internet | ✅ Full |
| IE 11 | ❌ Not supported |

---

## Customization Guide

### Change Brand Name
Search and replace `Elysian Grand` and `ELYSIAN` across all files.

### Change Colors
Edit the CSS custom properties in the `:root` block at the top of `css/style.css`.

```css
:root {
  --color-primary:   #0F766E;  /* Change to your brand color */
  --color-secondary: #D4AF37;  /* Change gold accent */
}
```

### Change Images
Replace the Unsplash URLs in `index.html` with your own image paths or URLs.

### Add/Remove Sections
Each section in `index.html` is clearly commented. Add or remove sections and update the nav links accordingly.

### Change Room Prices
Find the `.room-price` and `.price-value` elements in the Rooms and Pricing sections of `index.html`.

---

## File Sizes (approximate)

| File | Size |
|---|---|
| `index.html` | ~22 KB |
| `css/style.css` | ~28 KB |
| `css/responsive.css` | ~12 KB |
| `css/animations.css` | ~9 KB |
| `js/script.js` | ~16 KB |
| **Total (uncompressed)** | **~87 KB** |

With gzip compression (typical hosting), total transfer is approximately **~22 KB**.

---

## License

This project is released for commercial and personal use. Attribution appreciated but not required.

---

## Credits

- **Photography**: [Unsplash](https://unsplash.com) — free to use under the Unsplash License
- **Icons**: [Font Awesome](https://fontawesome.com) (Free tier)
- **Fonts**: [Google Fonts](https://fonts.google.com)
- **Scroll Animations**: [AOS Library](https://michalsnik.github.io/aos/) by Michał Sajnóg

---

*Built to the standard of Marriott, Hilton, Four Seasons, Aman Resorts, and Ritz-Carlton.*
