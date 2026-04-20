# 🧪 SALON WEBSITE — TESTING GUIDE

> **File:** `SALON_WEBSITE_TESTING.md`  
> **Paired with:** `SALON_WEBSITE_PROMPT.md`  
> **Purpose:** Comprehensive QA checklist for every layer of the Lumière salon website

---

## HOW TO USE THIS DOCUMENT

Work through each section **in order**. Use the checkboxes:
- `[ ]` = Not yet tested
- `[x]` = Passed
- `[!]` = Failed — note the issue in the **"Issues Log"** at the bottom

Test on **three devices minimum:** Desktop (1440px+), Tablet (768px), Mobile (375px)

---

## 🖥️ SECTION 1 — RENDERING & VISUAL BASELINE

### 1.1 Page Load
| Test | Desktop | Tablet | Mobile |
|---|---|---|---|
| Page loads without console errors | [ ] | [ ] | [ ] |
| Loader animation appears on first visit | [ ] | [ ] | [ ] |
| Loader fills to 100% and disappears | [ ] | [ ] | [ ] |
| No flash of unstyled content (FOUC) | [ ] | [ ] | [ ] |
| Background color is `#0A0A0A` (not white/grey flash) | [ ] | [ ] | [ ] |
| All fonts load correctly (Cormorant, Satoshi, DM Sans) | [ ] | [ ] | [ ] |
| No broken image placeholders | [ ] | [ ] | [ ] |

### 1.2 Visual Checks — Each Section
| Section | Background correct | Text readable | Spacing correct |
|---|---|---|---|
| Navigation | [ ] | [ ] | [ ] |
| Hero | [ ] | [ ] | [ ] |
| About | [ ] | [ ] | [ ] |
| Services | [ ] | [ ] | [ ] |
| Works | [ ] | [ ] | [ ] |
| Testimonials | [ ] | [ ] | [ ] |
| Contact | [ ] | [ ] | [ ] |
| Footer | [ ] | [ ] | [ ] |

### 1.3 Color Accuracy
Run in browser DevTools → computed styles and verify:
- [ ] Hero background: `rgb(10, 10, 10)` / `#0A0A0A`
- [ ] Gold accent color: `#C9A96E` appears on nav CTA, section labels, torus 3D object
- [ ] Cream background: `#F5F0EA` on About and Testimonials sections
- [ ] No purple gradients, no default blue link colors anywhere
- [ ] All text on dark sections meets WCAG AA contrast (≥ 4.5:1 for body text)

---

## ⚡ SECTION 2 — THREE.JS 3D ANIMATION

### 2.1 Hero Canvas
| Test | Result |
|---|---|
| `<canvas id="hero-canvas">` renders in DOM | [ ] |
| Canvas fills full viewport (100vw × 100svh) | [ ] |
| Canvas is behind text content (z-index lower) | [ ] |
| Three.js scene renders without WebGL errors in console | [ ] |
| Torus (ring shape) is visible and golden | [ ] |
| Torus rotates continuously | [ ] |
| Particle field is visible (golden specks) | [ ] |
| Particles drift/rotate slowly | [ ] |
| Small icosahedra (gem shapes) are present | [ ] |
| Gold point light creates warm glow | [ ] |
| Scene has no severe frame drops (check FPS in DevTools Performance tab) | [ ] |

### 2.2 Mouse Interaction
| Test | Desktop | Mobile (skip) |
|---|---|---|
| Moving mouse left rotates scene slightly left | [ ] | — |
| Moving mouse up rotates scene slightly up | [ ] | — |
| Motion is smooth (uses GSAP tween, not instant) | [ ] | — |
| Motion returns to neutral when mouse leaves canvas | [ ] | — |

### 2.3 Scroll-Linked 3D
| Test | Result |
|---|---|
| Scrolling down causes camera to pull back (z increases) | [ ] |
| Hero text blurs/fades out as user scrolls away | [ ] |
| Transition is smooth (scrub: 2 — no snapping) | [ ] |
| 3D scene pauses/slows when scrolled out of view (performance) | [ ] |

### 2.4 Mobile 3D Performance
| Test | Mobile |
|---|---|
| Particle count reduced to ≤100 on mobile | [ ] |
| Pixel ratio capped at 1 on mobile | [ ] |
| Torus knot (complex geometry) disabled on mobile | [ ] |
| No severe lag on mid-range mobile (test on Chrome mobile DevTools throttle) | [ ] |

### 2.5 Contact Sphere
| Test | Result |
|---|---|
| Sphere visible in contact section | [ ] |
| Sphere has gold wireframe overlay | [ ] |
| Sphere rotates on its Y axis | [ ] |
| Sphere doesn't block form interaction | [ ] |

---

## 🎬 SECTION 3 — GSAP ANIMATIONS

### 3.1 Hero Entrance Sequence
Open DevTools → disable cache → hard refresh. Time the animations:

| Animation | Expected | Observed | Pass? |
|---|---|---|---|
| `.hero__label` fades in | ~0.3s delay, 1s duration | | [ ] |
| `.hero__title` lines slide up (stagger) | starts ~0.6s, each 1.2s | | [ ] |
| `.hero__sub` fades in | after title | | [ ] |
| `.hero__cta-group` fades in | after sub | | [ ] |
| `.hero__scroll` indicator fades in | last | | [ ] |
| `.hero__badge` bounces in | | | [ ] |

### 3.2 Scroll-Triggered Reveals
Scroll slowly through each section:
| Element | Animates on scroll into view? | Smooth? |
|---|---|---|
| About heading (word-by-word) | [ ] | [ ] |
| About stat counters count up | [ ] | [ ] |
| Services section pins while scrolling | [ ] | [ ] |
| Works grid items stagger in | [ ] | [ ] |
| Section labels slide in from left | [ ] | [ ] |
| FAQ items are visible | [ ] | [ ] |

### 3.3 GSAP SplitText
- [ ] About section heading splits into words correctly
- [ ] Words animate with stagger (not all at once)
- [ ] No orphaned characters or broken words
- [ ] Works on mobile (or gracefully falls back)

### 3.4 Services Horizontal Scroll
| Test | Result |
|---|---|
| Section pins when scrolled to | [ ] |
| Cards scroll horizontally (not vertically) on desktop | [ ] |
| All 4 cards (Hair Styling, Coloring, Bridal, Skincare) are reachable | [ ] |
| Section unpins after all cards scroll through | [ ] |
| On mobile: cards stack vertically (no pinning) | [ ] |
| Card hover effect works (translateY -8px) | [ ] |

---

## 🌊 SECTION 4 — LENIS SMOOTH SCROLL

| Test | Result |
|---|---|
| Scrolling feels smooth/eased (not default jerky) | [ ] |
| Lenis doesn't conflict with ScrollTrigger | [ ] |
| No double-scroll or scroll skip bugs | [ ] |
| Touch scroll on mobile works naturally | [ ] |
| Scroll wheel speed is natural (not too slow, not too fast) | [ ] |
| When navigating to anchor (#services, #about etc.), scroll is smooth | [ ] |

---

## 🖱️ SECTION 5 — NAVIGATION

### 5.1 Desktop Nav
| Test | Result |
|---|---|
| Logo visible top-left | [ ] |
| Logo uses Cormorant Garamond italic in gold | [ ] |
| All 5 nav links visible (About, Services, Works, Contact, Book Now) | [ ] |
| Nav links use Satoshi uppercase 0.65rem | [ ] |
| Hovering a link shows gold underline slide-in animation | [ ] |
| "BOOK NOW" button has gold outline, transparent background | [ ] |
| Hovering "BOOK NOW" fills it gold with dark text | [ ] |
| Clicking anchor links smoothly scrolls to section | [ ] |

### 5.2 Nav Scroll Behavior
| Test | Result |
|---|---|
| Nav is transparent at top of page | [ ] |
| After scrolling 80px, nav gets frosted glass background | [ ] |
| Nav has subtle bottom border after scrolling | [ ] |
| Transition is smooth (not instant/jarring) | [ ] |
| Active section link is highlighted (if implemented) | [ ] |

### 5.3 Mobile Nav (Hamburger)
| Test | Mobile |
|---|---|
| Desktop links hidden on mobile | [ ] |
| Hamburger icon (3 bars) is visible | [ ] |
| Tapping hamburger opens full-screen menu | [ ] |
| Links animate in with stagger | [ ] |
| Hamburger morphs to X icon when menu is open | [ ] |
| Tapping X closes the menu | [ ] |
| Tapping a menu link closes menu and scrolls to section | [ ] |
| Menu doesn't interfere with page scroll | [ ] |

---

## 🏠 SECTION 6 — ABOUT SECTION

| Test | Result |
|---|---|
| Light/cream background (`#F5F0EA`) | [ ] |
| Large outline number visible (e.g. "12+") | [ ] |
| Number uses `Cormorant Garamond` italic, transparent with gold stroke | [ ] |
| 3 stats visible: Years / Clients / Awards | [ ] |
| Stats count up on scroll into view | [ ] |
| 3D object (TorusKnot) visible in or near section | [ ] |
| TorusKnot rotation tied to scroll (not auto-spinning) | [ ] |
| Text is readable (dark text on light background) | [ ] |

---

## 💄 SECTION 7 — SERVICES

| Test | Result |
|---|---|
| 4 service cards present: Hair Styling, Coloring, Bridal Makeup, Skincare | [ ] |
| Each card has large number overlay (01–04) | [ ] |
| Each card has icon (scissors, palette, etc.) | [ ] |
| Each card has service name and description | [ ] |
| Glassmorphism effect visible (blur, border, subtle bg) | [ ] |
| Horizontal scroll works on desktop | [ ] |
| Cards stack vertically on mobile | [ ] |
| Hovering card lifts it (translateY -8px) | [ ] |
| Gold gradient shimmer appears on card hover | [ ] |

---

## 🖼️ SECTION 8 — WORKS GALLERY

| Test | Result |
|---|---|
| At least 6 gallery items present | [ ] |
| Masonry layout (3 columns desktop, 2 tablet, 1 mobile) | [ ] |
| Mix of portrait and landscape image ratios | [ ] |
| Placeholder images load from picsum or similar | [ ] |
| Hovering image slightly scales it (1.06) | [ ] |
| Hover overlay appears with dark gradient | [ ] |
| Filter tabs visible: All / Hair / Color / Makeup / Bridal | [ ] |
| Clicking a filter tab highlights it | [ ] |
| Non-matching items fade to 0.2 opacity | [ ] |
| Matching items remain at full opacity | [ ] |
| Gallery items scroll-reveal (stagger from bottom) | [ ] |
| Video thumbnails present with play button icon | [ ] |

---

## 💬 SECTION 9 — TESTIMONIALS

| Test | Result |
|---|---|
| At least 8 testimonial cards | [ ] |
| Cards auto-scroll (marquee) from left to right | [ ] |
| Second row scrolls in reverse direction | [ ] |
| Animation is smooth and seamless (no jump at loop point) | [ ] |
| Hovering the marquee area pauses animation | [ ] |
| Stars visible (★★★★★) | [ ] |
| Author name and role shown | [ ] |
| Quotes are unique (not duplicated placeholder text) | [ ] |
| On small mobile: only one row of marquee | [ ] |

---

## 📬 SECTION 10 — CONTACT FORM

### 10.1 Form UI
| Test | Result |
|---|---|
| All fields present: Name, Email, Phone, Service dropdown, Date, Message | [ ] |
| Floating labels animate up when field is focused | [ ] |
| Floating labels animate up when field has content | [ ] |
| Focused field border turns gold | [ ] |
| Floating label turns gold when field is active | [ ] |
| Service dropdown shows all 5 options | [ ] |
| Date picker opens native date UI | [ ] |

### 10.2 Form Validation
| Test | Result |
|---|---|
| Submitting empty form shows browser validation (required fields) | [ ] |
| Invalid email format shows validation | [ ] |
| Phone field is optional (no validation error when empty) | [ ] |

### 10.3 Form Submission UX
| Test | Result |
|---|---|
| Clicking submit shows "Sending..." state | [ ] |
| After 1.5s, success state shows (✓ text, gold background) | [ ] |
| Form fields reset after success | [ ] |
| After 4s, button resets to original state | [ ] |
| No console errors during submission | [ ] |

---

## 🦶 SECTION 11 — FOOTER

| Test | Result |
|---|---|
| Large outline "LUMIÈRE" text centered | [ ] |
| Text uses gold stroke, transparent fill | [ ] |
| Tagline "Beauty as an Art Form" visible | [ ] |
| Nav links visible (About, Services, Works, Contact) | [ ] |
| Social icon links present (Instagram, Facebook, etc.) | [ ] |
| Social icons have circular gold-border hover effect | [ ] |
| Copyright line present | [ ] |
| Privacy / Terms links present | [ ] |
| Footer doesn't overflow or create horizontal scroll | [ ] |

---

## 📱 SECTION 12 — RESPONSIVE LAYOUT

### 12.1 Mobile (375px — iPhone SE size)
| Test | Result |
|---|---|
| No horizontal overflow/scroll on any section | [ ] |
| Hero headline readable (min 2.8rem) | [ ] |
| Nav shows hamburger only | [ ] |
| Services cards stacked vertically | [ ] |
| Works grid: 1 column | [ ] |
| Form: date + service fields stack vertically | [ ] |
| Three.js canvas still renders (reduced detail) | [ ] |
| All buttons are touch-friendly (min 44px tap target) | [ ] |
| Font sizes comfortable to read (no squinting) | [ ] |
| Custom cursor hidden on mobile | [ ] |

### 12.2 Tablet (768px — iPad)
| Test | Result |
|---|---|
| About grid: single column (not side by side) | [ ] |
| Works grid: 2 columns | [ ] |
| Contact: single column | [ ] |
| Nav still shows full links (or hamburger, either fine) | [ ] |
| Services section: either horizontal scroll or stacked | [ ] |
| No text clipping or overflow | [ ] |

### 12.3 Desktop (1440px)
| Test | Result |
|---|---|
| Max-width container (1440px) centers content | [ ] |
| About: two-column side by side | [ ] |
| Contact: two-column | [ ] |
| Services: horizontal scroll with all 4 cards | [ ] |
| Works: 3-column masonry | [ ] |
| Hero has generous vertical padding | [ ] |

### 12.4 Large Desktop (2560px)
| Test | Result |
|---|---|
| Content doesn't stretch full 2560px width | [ ] |
| Three.js canvas scales to fill correctly | [ ] |
| Font sizes don't feel tiny | [ ] |

---

## 🔍 SECTION 13 — SEO & AEO

### 13.1 Meta Tags (View Page Source or DevTools → Elements)
| Tag | Present? | Correct? |
|---|---|---|
| `<title>` — contains brand name + location + keywords | [ ] | [ ] |
| `<meta name="description">` — 150–160 characters | [ ] | [ ] |
| `<meta name="viewport">` — with width=device-width | [ ] | [ ] |
| `<meta name="theme-color">` | [ ] | [ ] |
| `<meta property="og:title">` | [ ] | [ ] |
| `<meta property="og:description">` | [ ] | [ ] |
| `<meta property="og:image">` | [ ] | [ ] |
| `<meta property="og:type">` = "business.business" | [ ] | [ ] |
| `<meta name="twitter:card">` | [ ] | [ ] |
| `<link rel="canonical">` | [ ] | [ ] |

### 13.2 Schema Markup
Open DevTools Console, run:
```js
document.querySelectorAll('script[type="application/ld+json"]').forEach(s => console.log(JSON.parse(s.textContent)))
```
| Schema Field | Present? |
|---|---|
| `@type: "BeautySalon"` | [ ] |
| `name` field | [ ] |
| `address` with streetAddress, city, country | [ ] |
| `telephone` | [ ] |
| `openingHoursSpecification` | [ ] |
| `priceRange` | [ ] |
| `hasOfferCatalog` with services | [ ] |
| `aggregateRating` | [ ] |
| At least 1 `review` | [ ] |

**Validate at:** https://validator.schema.org — paste page source or URL
- [ ] Schema validation returns no errors
- [ ] Schema validation returns no critical warnings

### 13.3 FAQ / AEO
| Test | Result |
|---|---|
| `<section id="faq">` present in DOM | [ ] |
| At least 4 FAQ items present | [ ] |
| Each item has `itemscope itemtype="schema.org/Question"` | [ ] |
| Each answer has `itemscope itemtype="schema.org/Answer"` | [ ] |
| FAQ accordion opens/closes on click | [ ] |
| Only one FAQ item open at a time | [ ] |

### 13.4 Heading Hierarchy
| Test | Result |
|---|---|
| Page has exactly one `<h1>` (hero headline) | [ ] |
| Each section has an `<h2>` | [ ] |
| FAQ questions use `<h3>` | [ ] |
| No heading levels skipped (no h1→h3 without h2) | [ ] |

### 13.5 Semantic HTML
| Test | Result |
|---|---|
| `<nav>` tag wraps navigation | [ ] |
| `<main>` tag wraps page content | [ ] |
| `<footer>` tag used for footer | [ ] |
| `<section>` used for major page sections | [ ] |
| Images have `alt` attributes | [ ] |
| Form inputs have associated `<label>` elements | [ ] |
| Buttons have accessible text (not just icons) | [ ] |

---

## 🔧 SECTION 14 — PERFORMANCE

### 14.1 Console Health
Open Chrome DevTools → Console tab, reload page:
- [ ] Zero JavaScript errors (red)
- [ ] Zero critical warnings (yellow) — minor Three.js/GSAP warnings acceptable
- [ ] No 404 errors for fonts, scripts, or images

### 14.2 Frame Rate
Open Chrome DevTools → Performance tab → Record while scrolling:
- [ ] Desktop: ≥ 55 FPS during Three.js animation
- [ ] Desktop: ≥ 50 FPS during GSAP scroll animations
- [ ] Mobile (throttle 4x): ≥ 30 FPS (acceptable minimum)
- [ ] No frame drops below 20 FPS for more than 1 second

### 14.3 Lazy Loading
- [ ] Images outside viewport have `data-src` (not `src`) attribute
- [ ] Images load as user scrolls near them (check Network tab — images appear as you scroll)
- [ ] No all-images-load-at-once behavior

### 14.4 Memory
In Chrome DevTools → Memory → Heap Snapshot:
- [ ] JS heap under 150MB on desktop after full scroll-through
- [ ] No memory leaks (heap not continually growing during idle scroll loop)
- [ ] Three.js `dispose()` called on geometries/materials if sections are hidden

---

## ♿ SECTION 15 — ACCESSIBILITY

| Test | Tool / Method | Result |
|---|---|---|
| Tab navigation works through all links and buttons | Keyboard | [ ] |
| Focus outlines visible on interactive elements | Keyboard | [ ] |
| Screen reader announces page structure correctly | NVDA/VoiceOver or axe DevTools | [ ] |
| Color contrast ≥ 4.5:1 for body text | Chrome DevTools contrast checker | [ ] |
| Color contrast ≥ 3:1 for large text (24px+) | Chrome DevTools | [ ] |
| Form labels associated with inputs (for/id pairing) | HTML check | [ ] |
| Form error messages announced to screen readers | Screen reader | [ ] |
| Custom cursor doesn't break keyboard navigation | Keyboard | [ ] |
| Video/animation: no rapid flashing (epilepsy safety) | Visual check | [ ] |
| `prefers-reduced-motion` respected | DevTools emulate → reduce motion | [ ] |

### Reduced Motion Check
```js
// Add this to JS — respect user OS preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
  gsap.globalTimeline.timeScale(100); // Skip animations
  // Or: disable lenis, use simple opacity transitions
}
```
- [ ] When reduced motion is enabled in OS settings, Three.js animations slow/stop
- [ ] GSAP scroll animations are simplified or instant
- [ ] Marquee scrolling stops or slows

---

## 🌐 SECTION 16 — CROSS-BROWSER TESTING

| Test | Chrome | Firefox | Safari | Edge | Samsung Browser |
|---|---|---|---|---|---|
| Page renders correctly | [ ] | [ ] | [ ] | [ ] | [ ] |
| Three.js canvas displays | [ ] | [ ] | [ ] | [ ] | [ ] |
| Smooth scroll works | [ ] | [ ] | [ ] | [ ] | [ ] |
| Fonts load | [ ] | [ ] | [ ] | [ ] | [ ] |
| Forms work | [ ] | [ ] | [ ] | [ ] | [ ] |
| CSS `svh` units work (fallback if not) | [ ] | [ ] | [ ] | [ ] | [ ] |
| `backdrop-filter: blur()` works | [ ] | [ ] | [ ] | [ ] | [ ] |
| CSS `-webkit-text-stroke` works | [ ] | [ ] | [ ] | [ ] | [ ] |

### Safari-Specific Checks
- [ ] `-webkit-text-stroke` renders on large outline text
- [ ] `backdrop-filter: blur()` requires `-webkit-backdrop-filter` fallback
- [ ] Smooth scrolling with Lenis works on iOS Safari
- [ ] Three.js WebGL context not lost on tab switch

---

## 🔁 SECTION 17 — REGRESSION CHECKLIST

Run this quick 10-point check after any code changes:

1. [ ] Page loads without white flash
2. [ ] Hero Three.js canvas renders
3. [ ] Hero text animates in correctly
4. [ ] Nav transparent → frosted glass on scroll
5. [ ] Services horizontal scroll works
6. [ ] Works gallery filter tabs function
7. [ ] Contact form submits and shows success state
8. [ ] Footer "LUMIÈRE" text visible
9. [ ] Mobile hamburger opens/closes
10. [ ] No console errors

---

## 📋 ISSUES LOG

Use this table to track bugs found during testing:

| # | Section | Device | Browser | Description | Severity (High/Med/Low) | Status |
|---|---|---|---|---|---|---|
| 1 | | | | | | Open |
| 2 | | | | | | Open |
| 3 | | | | | | Open |
| 4 | | | | | | Open |
| 5 | | | | | | Open |

**Severity Definitions:**
- **High** = Broken functionality, 3D not rendering, nav not working, form broken
- **Med** = Visual glitch, animation not triggering, minor layout break
- **Low** = Cosmetic issue, font size slightly off, minor spacing

---

## 🧰 TESTING TOOLS REFERENCE

| Tool | URL | Use For |
|---|---|---|
| Schema Validator | https://validator.schema.org | JSON-LD schema validation |
| PageSpeed Insights | https://pagespeed.web.dev | Performance score |
| axe DevTools | Chrome Extension | Accessibility audit |
| WAVE | https://wave.webaim.org | Accessibility checker |
| Chrome DevTools | F12 | Console, Performance, Network, Responsive |
| BrowserStack (free tier) | https://browserstack.com | Cross-browser testing |
| Responsively App | Desktop app | Multi-device simultaneous preview |
| Can I Use | https://caniuse.com | CSS/JS browser support |
| WebGL Report | https://webglreport.com | Check WebGL support of device |

---

## ✅ SIGN-OFF CHECKLIST

Before declaring the website "production ready", confirm ALL of the following:

- [ ] Zero high-severity issues in Issues Log
- [ ] All Section 1–6 (Rendering, 3D, GSAP, Lenis, Nav) tests passed
- [ ] Mobile layout: no horizontal overflow on iPhone SE (375px)
- [ ] Schema validation: zero errors at validator.schema.org
- [ ] Contact form: submission UX works end-to-end
- [ ] Performance: no console errors, FPS acceptable
- [ ] At least Chrome + Safari tested and passing
- [ ] `prefers-reduced-motion` implemented and tested
- [ ] All 4 service cards accessible in horizontal scroll section
- [ ] SEO meta tags complete and accurate

---

*End of SALON_WEBSITE_TESTING.md — Run every test before shipping.*
