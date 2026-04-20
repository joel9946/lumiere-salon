# 💇 Salon & Makeup Studio — Full 3D Animated Website Build Prompt

> **Version:** 1.0 | **Stack:** HTML5 + CSS3 + Vanilla JS + Three.js + GSAP + Lenis  
> **Purpose:** Complete, production-ready prompt to build a luxury salon & makeup website  
> **Target:** Any AI code generator, developer, or Claude artifact builder

---

## 📐 PROJECT OVERVIEW

Build a luxury, immersive single-page website for a high-end **Hair Salon & Makeup Studio** named **"LUMIÈRE"** (French for "light"). The site must feel editorial, cinematic, and alive — inspired by top-tier Awwwards and Dribbble entries. It must run flawlessly on mobile, tablet, and desktop.

**Brand Personality:** Sophisticated · Sensual · Artful · Modern Luxe  
**Color Palette:** See Section 3  
**Primary Domain (placeholder):** `www.lumieresalon.com`

---

## 🛠️ TECHNOLOGY STACK

| Layer | Technology | CDN / Version |
|---|---|---|
| 3D Engine | Three.js | `r128` via cdnjs |
| Animation | GSAP + ScrollTrigger + SplitText | `3.12.5` via cdn.jsdelivr |
| Smooth Scroll | Lenis | `1.1.1` via cdn.jsdelivr |
| Fonts | Google Fonts | Cormorant Garamond, Satoshi (via Fontshare), DM Sans |
| Icons | Lucide Icons | via cdn.jsdelivr |
| No build step required — pure HTML/CSS/JS single file |

### CDN Links to Include in `<head>`
```html
<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">

<!-- Fontshare for Satoshi -->
<link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" rel="stylesheet">

<!-- Three.js r128 -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

<!-- GSAP + Plugins -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/SplitText.min.js"></script>

<!-- Lenis Smooth Scroll -->
<script src="https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js"></script>

<!-- Lucide Icons -->
<script src="https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.min.js"></script>
```

---

## 🎨 DESIGN SYSTEM

### 3.1 Color Palette
```css
:root {
  /* Primary */
  --color-black:        #0A0A0A;
  --color-off-black:    #111111;
  --color-charcoal:     #1C1C1E;
  
  /* Accent — Rose Gold */
  --color-gold:         #C9A96E;
  --color-gold-light:   #E8CFA0;
  --color-gold-muted:   #8B6F47;
  
  /* Neutral */
  --color-cream:        #F5F0EA;
  --color-warm-white:   #FDFAF6;
  --color-mist:         #E8E2D9;
  
  /* Text */
  --color-text-primary:   #FDFAF6;
  --color-text-secondary: #9A9690;
  --color-text-dark:      #1C1C1E;

  /* Glassmorphism */
  --glass-bg:    rgba(255, 255, 255, 0.04);
  --glass-border: rgba(201, 169, 110, 0.15);
}
```

### 3.2 Typography Rules
```css
/* Heading Display — Cormorant Garamond */
/* Used for: Hero headline, section titles, pull quotes */
font-family: 'Cormorant Garamond', serif;
font-weight: 300; /* ultra-thin luxury feel */
letter-spacing: 0.02em;
line-height: 1.05;

/* Sub-heading / UI — Satoshi */
/* Used for: Nav, buttons, badges, labels */
font-family: 'Satoshi', sans-serif;
font-weight: 500;
letter-spacing: 0.15em;
text-transform: uppercase;
font-size: 0.75rem;

/* Body — DM Sans */
/* Used for: Paragraphs, descriptions, captions */
font-family: 'DM Sans', sans-serif;
font-weight: 300;
line-height: 1.75;
letter-spacing: 0.01em;

/* Type Scale */
--fs-display:  clamp(3.5rem, 10vw, 9rem);
--fs-h1:       clamp(2.5rem, 6vw, 5.5rem);
--fs-h2:       clamp(1.8rem, 4vw, 3.5rem);
--fs-h3:       clamp(1.2rem, 2.5vw, 2rem);
--fs-body:     clamp(0.9rem, 1.5vw, 1.1rem);
--fs-small:    0.75rem;
--fs-label:    0.65rem;
```

### 3.3 Spacing & Layout
```css
:root {
  --section-padding-y: clamp(5rem, 10vh, 10rem);
  --section-padding-x: clamp(1.5rem, 5vw, 6rem);
  --max-width:         1440px;
  --nav-height:        80px;
  --border-radius-sm:  4px;
  --border-radius-md:  12px;
  --border-radius-lg:  24px;
  --border-radius-pill: 999px;
}
```

---

## 🌐 PAGE SECTIONS — DETAILED SPEC

### SECTION 1: NAVIGATION

**Behavior:** Transparent on load → frosted glass blur on scroll past 80px  
**Layout:** Fixed top, full-width, `z-index: 1000`

```
[LOGO: LUMIÈRE] ←————————————————————→ [ABOUT] [SERVICES] [WORKS] [CONTACT] [BOOK NOW ↗]
```

**Implementation details:**
- Logo: `Cormorant Garamond`, italic, 1.6rem, `--color-gold`
- Nav links: `Satoshi`, 0.65rem, letter-spacing 0.2em, UPPERCASE, color `--color-text-primary`
- Hover state: Gold underline slides in from left using CSS `::after` pseudo-element with `scaleX` transform
- "BOOK NOW" button: Pill-shaped, `border: 1px solid var(--color-gold)`, transparent background, gold text. Hover fills gold with dark text.
- Mobile: Hamburger icon (3 bars → X morph with GSAP). Full-screen overlay menu with staggered link animation.
- Scroll detection:
```js
window.addEventListener('scroll', () => {
  nav.style.backdropFilter = window.scrollY > 80 ? 'blur(20px)' : 'none';
  nav.style.background = window.scrollY > 80 ? 'rgba(10,10,10,0.7)' : 'transparent';
  nav.style.borderBottom = window.scrollY > 80 ? '1px solid var(--glass-border)' : 'none';
});
```

---

### SECTION 2: HERO — 3D ANIMATED

**ID:** `#hero`  
**Height:** `100svh`  
**Background:** Deep black `#0A0A0A`

#### 2A. Three.js 3D Scene

Create a full-bleed `<canvas id="hero-canvas">` positioned absolutely behind all content.

**Scene Setup:**
```js
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 5);

const renderer = new THREE.WebGLRenderer({ 
  canvas: document.getElementById('hero-canvas'), 
  antialias: true, 
  alpha: true 
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
```

**Objects to Create (all using standard Three.js r128 geometries):**

1. **Large floating torus** (ring shape — represents elegance):
```js
const torusGeo = new THREE.TorusGeometry(2.5, 0.08, 16, 100);
const torusMat = new THREE.MeshStandardMaterial({ 
  color: 0xC9A96E, 
  metalness: 0.9, 
  roughness: 0.1,
  emissive: 0x3D2E10,
  emissiveIntensity: 0.3
});
const torus = new THREE.Mesh(torusGeo, torusMat);
torus.rotation.x = Math.PI / 3;
scene.add(torus);
```

2. **Scattered golden particles** (300 count):
```js
const particleCount = 300;
const particleGeo = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 20;
}
particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particleMat = new THREE.PointsMaterial({ 
  color: 0xC9A96E, 
  size: 0.02, 
  transparent: true, 
  opacity: 0.6,
  sizeAttenuation: true
});
const particles = new THREE.Points(particleGeo, particleMat);
scene.add(particles);
```

3. **Small orbiting icosahedra** (5 pieces scattered):
```js
for (let i = 0; i < 5; i++) {
  const geo = new THREE.IcosahedronGeometry(0.08 + Math.random() * 0.12, 0);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xE8CFA0,
    metalness: 1.0,
    roughness: 0.05,
    wireframe: i % 2 === 0
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(
    (Math.random() - 0.5) * 8,
    (Math.random() - 0.5) * 6,
    (Math.random() - 0.5) * 3
  );
  scene.add(mesh);
}
```

4. **Lighting Setup:**
```js
// Ambient
const ambient = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambient);

// Gold point light — key light
const goldLight = new THREE.PointLight(0xC9A96E, 3, 15);
goldLight.position.set(3, 3, 3);
scene.add(goldLight);

// Cool fill light
const fillLight = new THREE.PointLight(0x8BA3CC, 1.5, 20);
fillLight.position.set(-4, -2, 2);
scene.add(fillLight);

// Rim light
const rimLight = new THREE.DirectionalLight(0xffffff, 0.4);
rimLight.position.set(0, 5, -5);
scene.add(rimLight);
```

5. **Animation Loop (inside GSAP ticker for Lenis sync):**
```js
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
  
  // Torus rotation
  torus.rotation.z += 0.002;
  torus.rotation.y += 0.001;
  
  // Particles drift
  particles.rotation.y += 0.0003;
  particles.rotation.x += 0.0001;
  
  // Orbiting gems
  orbitingGems.forEach((gem, i) => {
    gem.rotation.x += 0.005 * (i + 1);
    gem.rotation.y += 0.003 * (i + 1);
    gem.position.y += Math.sin(time + i) * 0.001;
  });
  
  // Gold light pulse
  goldLight.intensity = 3 + Math.sin(time * 0.8) * 0.5;
  
  renderer.render(scene, camera);
});
```

6. **Mouse Parallax on 3D scene:**
```js
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  
  gsap.to(scene.rotation, {
    y: mouseX * 0.15,
    x: -mouseY * 0.1,
    duration: 1.5,
    ease: 'power2.out'
  });
});
```

#### 2B. Hero HTML Content Layer

```html
<section id="hero">
  <canvas id="hero-canvas"></canvas>
  
  <div class="hero__content">
    <!-- Eyebrow label -->
    <p class="hero__label">Est. 2019 · Premium Salon & Studio</p>
    
    <!-- Main headline — split into lines for GSAP SplitText -->
    <h1 class="hero__title">
      <span class="line">Where Beauty</span>
      <span class="line italic">Becomes</span>
      <span class="line">Art.</span>
    </h1>
    
    <!-- Subline -->
    <p class="hero__sub">Hair · Makeup · Transformation</p>
    
    <!-- CTAs -->
    <div class="hero__cta-group">
      <a href="#services" class="btn btn--primary">Explore Services</a>
      <a href="#works" class="btn btn--ghost">View Our Work ↓</a>
    </div>
    
    <!-- Scroll indicator -->
    <div class="hero__scroll">
      <span class="scroll-line"></span>
      <span>Scroll</span>
    </div>
  </div>
  
  <!-- Decorative floating badge -->
  <div class="hero__badge">
    <svg><!-- rotating circular text: "LUMIÈRE SALON · SINCE 2019 ·" --></svg>
  </div>
</section>
```

#### 2C. Hero CSS
```css
#hero {
  position: relative;
  height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--color-black);
}

#hero-canvas {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero__content {
  position: relative;
  z-index: 2;
  padding: 0 var(--section-padding-x);
  max-width: var(--max-width);
  margin: 0 auto;
  width: 100%;
}

.hero__label {
  font-family: 'Satoshi', sans-serif;
  font-size: var(--fs-label);
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--color-gold);
  margin-bottom: 2rem;
  opacity: 0; /* animated in */
}

.hero__title {
  font-family: 'Cormorant Garamond', serif;
  font-size: var(--fs-display);
  font-weight: 300;
  line-height: 0.95;
  color: var(--color-warm-white);
  margin-bottom: 2.5rem;
}

.hero__title .italic { font-style: italic; color: var(--color-gold); }

.hero__sub {
  font-family: 'Satoshi', sans-serif;
  font-size: var(--fs-small);
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  margin-bottom: 3rem;
}

/* Scroll indicator line animation */
.hero__scroll {
  position: absolute;
  bottom: 3rem;
  left: var(--section-padding-x);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  color: var(--color-text-secondary);
  text-transform: uppercase;
}
.scroll-line {
  width: 1px;
  height: 60px;
  background: linear-gradient(to bottom, var(--color-gold), transparent);
  animation: scrollPulse 2s ease-in-out infinite;
}
@keyframes scrollPulse {
  0%, 100% { transform: scaleY(1); opacity: 1; }
  50% { transform: scaleY(0.5); opacity: 0.3; }
}

/* Floating badge */
.hero__badge {
  position: absolute;
  bottom: 4rem;
  right: var(--section-padding-x);
  width: 120px;
  height: 120px;
  z-index: 2;
  animation: rotateBadge 15s linear infinite;
}
@keyframes rotateBadge { to { transform: rotate(360deg); } }
```

#### 2D. Hero GSAP Entrance Animation
```js
// Register plugins
gsap.registerPlugin(ScrollTrigger, SplitText);

// Hero entrance — runs on page load
const heroTL = gsap.timeline({ delay: 0.3 });

heroTL
  .from('.hero__label', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' })
  .from('.hero__title .line', {
    opacity: 0,
    y: 80,
    rotationX: -20,
    stagger: 0.15,
    duration: 1.2,
    ease: 'power4.out'
  }, '-=0.5')
  .from('.hero__sub', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' }, '-=0.4')
  .from('.hero__cta-group', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' }, '-=0.3')
  .from('.hero__scroll', { opacity: 0, y: 10, duration: 0.6 }, '-=0.2')
  .from('.hero__badge', { opacity: 0, scale: 0, duration: 1, ease: 'back.out(2)' }, '-=0.5');

// Hero scroll-out effect (3D camera zoom)
gsap.to(camera.position, {
  z: 8,
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 2
  }
});

gsap.to('.hero__content', {
  opacity: 0,
  y: -60,
  scale: 0.95,
  filter: 'blur(8px)',
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end: '40% top',
    scrub: 1.5
  }
});
```

---

### SECTION 3: ABOUT US

**ID:** `#about`  
**Theme:** Light section — `--color-cream` background

**Layout:** Two-column asymmetric grid
```
[Left: 45%]                        [Right: 55%]
Large italic number "12+"          Heading: "The Art Behind Every Look"
"Years of Artistry"                3 paragraphs of brand story
                                   [Signature style horizontal rule]
                                   Stat row: [12+ Years] [2,000+ Clients] [15 Awards]
```

**3D Scroll Effect:** As user scrolls into section, a golden `THREE.TorusKnotGeometry` rotates into view on the left side floating behind/beside the text. Use `ScrollTrigger` to tie its rotation to scroll progress:
```js
gsap.to(aboutKnot.rotation, {
  y: Math.PI * 2,
  scrollTrigger: {
    trigger: '#about',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 3
  }
});
```

**Text reveal animation:**
```js
// Stagger each word using SplitText
const aboutSplit = new SplitText('#about h2', { type: 'words,chars' });
gsap.from(aboutSplit.words, {
  opacity: 0,
  y: 40,
  stagger: 0.03,
  duration: 0.8,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '#about h2',
    start: 'top 80%'
  }
});
```

**Counter animation (stats):**
```js
document.querySelectorAll('.stat-number').forEach(el => {
  const target = parseInt(el.dataset.target);
  gsap.from({ val: 0 }, {
    val: target,
    duration: 2,
    ease: 'power2.out',
    onUpdate: function() { el.textContent = Math.round(this.targets()[0].val) + '+'; },
    scrollTrigger: { trigger: el, start: 'top 85%' }
  });
});
```

**CSS Highlights:**
```css
#about {
  background: var(--color-cream);
  color: var(--color-text-dark);
  padding: var(--section-padding-y) var(--section-padding-x);
}

.about__number {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(6rem, 18vw, 16rem);
  font-weight: 300;
  font-style: italic;
  color: transparent;
  -webkit-text-stroke: 1px var(--color-gold-muted);
  line-height: 1;
  opacity: 0.4;
}

.about__stat-item {
  border-top: 1px solid var(--color-mist);
  padding-top: 1.5rem;
}

.about__stat-value {
  font-family: 'Cormorant Garamond', serif;
  font-size: 3.5rem;
  font-weight: 300;
  color: var(--color-gold-muted);
}
```

---

### SECTION 4: SERVICES

**ID:** `#services`  
**Theme:** Dark — `--color-off-black`

**Layout:** Horizontal scroll track (pinned) with 4 service cards  
**Pinning:** Page pins while user scrolls horizontally through cards

```js
const servicesTrack = document.querySelector('.services__track');
const totalScroll = servicesTrack.scrollWidth - window.innerWidth;

gsap.to(servicesTrack, {
  x: -totalScroll,
  ease: 'none',
  scrollTrigger: {
    trigger: '#services',
    start: 'top top',
    end: () => `+=${totalScroll}`,
    pin: true,
    scrub: 1.5,
    anticipatePin: 1
  }
});
```

**4 Service Cards (each ~380px wide, 520px tall, glassmorphism style):**

| # | Service | Icon | Description |
|---|---|---|---|
| 01 | Hair Styling | scissors | Precision cuts, blow-dry artistry, and style consultations tailored to your bone structure and lifestyle. |
| 02 | Hair Coloring | palette | Balayage, ombré, full color, highlights — applied by master colorists using premium, nourishing formulas. |
| 03 | Bridal Makeup | sparkles | Complete bridal packages including trials, day-of glam, and touch-up kits. Long-wear, photogenic finishes. |
| 04 | Skincare Prep | leaf | Pre-event facials, brow shaping, lash lifts, and skincare consultations that prep your canvas perfectly. |

**Card CSS:**
```css
.service-card {
  min-width: 380px;
  height: 520px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px);
  border-radius: var(--border-radius-lg);
  padding: 3rem 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  position: relative;
  overflow: hidden;
  transition: transform 0.4s ease;
  cursor: pointer;
}

.service-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(201,169,110,0.06) 0%, transparent 60%);
  opacity: 0;
  transition: opacity 0.4s ease;
}

.service-card:hover::before { opacity: 1; }
.service-card:hover { transform: translateY(-8px); }

.service-card__number {
  position: absolute;
  top: 2rem;
  right: 2rem;
  font-family: 'Cormorant Garamond', serif;
  font-size: 5rem;
  font-weight: 300;
  color: var(--color-gold);
  opacity: 0.15;
  line-height: 1;
}

.service-card__icon {
  width: 48px;
  height: 48px;
  border: 1px solid var(--glass-border);
  border-radius: var(--border-radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: var(--color-gold);
}
```

**3D Element in Services:** A slowly rotating `THREE.OctahedronGeometry` floats as a decorative background element in this section (separate small canvas or WebGL overlay).

---

### SECTION 5: WORKS (Gallery)

**ID:** `#works`  
**Theme:** Near-black `#111111`

**Layout:** Masonry-style grid with hover video/image reveal effects

**Structure:**
```html
<section id="works">
  <div class="works__header">
    <p class="section-label">Our Portfolio</p>
    <h2>The Results <em>Speak</em></h2>
    <p class="works__filter-tabs">
      [All] [Hair] [Color] [Makeup] [Bridal]
    </p>
  </div>
  
  <div class="works__grid">
    <!-- 6 items in masonry layout -->
    <!-- Items alternate: 2-col wide / 1-col wide -->
    <!-- Each has: image placeholder, category tag, hover overlay with title -->
  </div>
  
  <div class="works__video-row">
    <!-- 2 video thumbnails with play button overlay -->
    <!-- Auto-play muted on hover -->
  </div>
</section>
```

**Masonry Grid CSS:**
```css
.works__grid {
  columns: 3;
  column-gap: 1.5rem;
  padding: 0 var(--section-padding-x);
}

.works__item {
  break-inside: avoid;
  margin-bottom: 1.5rem;
  position: relative;
  border-radius: var(--border-radius-md);
  overflow: hidden;
  cursor: pointer;
}

.works__item img, .works__item video {
  width: 100%;
  aspect-ratio: auto;
  display: block;
  transition: transform 0.7s ease;
  filter: grayscale(0.2);
}

.works__item:hover img { transform: scale(1.06); filter: grayscale(0); }

.works__item__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.4s ease;
  display: flex;
  align-items: flex-end;
  padding: 1.5rem;
}

.works__item:hover .works__item__overlay { opacity: 1; }
```

**Scroll Reveal Animation (stagger cards):**
```js
gsap.from('.works__item', {
  opacity: 0,
  y: 60,
  scale: 0.95,
  stagger: 0.1,
  duration: 0.9,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.works__grid',
    start: 'top 80%'
  }
});
```

**Filter Tab Logic:**
```js
const tabs = document.querySelectorAll('.filter-tab');
const items = document.querySelectorAll('.works__item');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    
    items.forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      gsap.to(item, {
        opacity: show ? 1 : 0.2,
        scale: show ? 1 : 0.95,
        duration: 0.4,
        ease: 'power2.inOut'
      });
    });
  });
});
```

**Use these image aspect ratios for variety:**
- Tall portrait: `aspect-ratio: 3/4` — for hair close-ups
- Wide landscape: `aspect-ratio: 16/9` — for studio shots  
- Square: `aspect-ratio: 1/1` — for makeup details

**Use placeholder images from:**  
`https://picsum.photos/seed/{n}/800/1000` for portraits  
`https://picsum.photos/seed/{n}/1200/675` for landscape

---

### SECTION 6: TESTIMONIALS

**ID:** `#testimonials`  
**Theme:** Cream `--color-cream`

**Layout:** Infinite auto-scrolling marquee of testimonial cards (two rows, opposite directions)

```css
.testimonials__track {
  display: flex;
  gap: 1.5rem;
  width: max-content;
  animation: marquee 35s linear infinite;
}
.testimonials__track--reverse {
  animation-direction: reverse;
  animation-duration: 28s;
}
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

/* Pause on hover */
.testimonials__wrapper:hover .testimonials__track { animation-play-state: paused; }
```

**Each testimonial card:**
```html
<div class="testimonial-card">
  <div class="stars">★★★★★</div>
  <p class="quote">"The transformation was unreal. I walked out feeling like a completely different person — in the best way possible."</p>
  <div class="author">
    <div class="author-avatar"><!-- initials circle --></div>
    <div>
      <p class="author-name">Sarah M.</p>
      <p class="author-tag">Bridal Client</p>
    </div>
  </div>
</div>
```

**Write 8 unique testimonials** covering different services (haircut, color, bridal makeup, skincare).

---

### SECTION 7: CONTACT US

**ID:** `#contact`  
**Theme:** Dark — `--color-black`

**Layout:** Two-column
```
[Left: 45%]                         [Right: 55%]
"Book Your                          — Form fields:
 Appointment"                         Full Name
                                      Email
Address info                          Phone (optional)
Phone                                 Service (dropdown)
Email                                 Preferred Date
Social links                          Message
                                      [BOOK APPOINTMENT →]
3D element: floating 
sphere with gold rim light
```

**Form HTML:**
```html
<form class="contact-form" id="contactForm">
  <div class="form-group">
    <input type="text" id="name" placeholder=" " required>
    <label for="name">Full Name</label>
  </div>
  <div class="form-group">
    <input type="email" id="email" placeholder=" " required>
    <label for="email">Email Address</label>
  </div>
  <div class="form-row">
    <div class="form-group">
      <input type="tel" id="phone" placeholder=" ">
      <label for="phone">Phone (Optional)</label>
    </div>
    <div class="form-group">
      <select id="service" required>
        <option value="" disabled selected></option>
        <option>Hair Styling</option>
        <option>Hair Coloring</option>
        <option>Bridal Makeup</option>
        <option>Skincare Prep</option>
        <option>Full Package</option>
      </select>
      <label for="service">Service</label>
    </div>
  </div>
  <div class="form-group">
    <input type="date" id="date" required>
    <label for="date">Preferred Date</label>
  </div>
  <div class="form-group">
    <textarea id="message" rows="4" placeholder=" "></textarea>
    <label for="message">Additional Notes</label>
  </div>
  <button type="submit" class="btn btn--primary btn--full">
    Book Appointment <span class="arrow">→</span>
  </button>
</form>
```

**Floating label CSS (animated):**
```css
.form-group {
  position: relative;
  margin-bottom: 1.5rem;
}
.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255,255,255,0.15);
  color: var(--color-text-primary);
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  padding: 1.2rem 0 0.5rem;
  outline: none;
  transition: border-color 0.3s ease;
}
.form-group label {
  position: absolute;
  top: 1.2rem;
  left: 0;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  pointer-events: none;
  transition: all 0.3s ease;
}
.form-group input:focus ~ label,
.form-group input:not(:placeholder-shown) ~ label,
.form-group textarea:focus ~ label,
.form-group textarea:not(:placeholder-shown) ~ label {
  top: 0;
  font-size: 0.65rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-gold);
}
.form-group input:focus,
.form-group textarea:focus {
  border-bottom-color: var(--color-gold);
}
```

**Form submission (client-side only, shows success state):**
```js
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✓ Request Received';
    btn.style.background = 'var(--color-gold)';
    btn.style.color = 'var(--color-black)';
    e.target.reset();
    setTimeout(() => {
      btn.textContent = 'Book Appointment →';
      btn.disabled = false;
      btn.style.background = '';
      btn.style.color = '';
    }, 4000);
  }, 1500);
});
```

**3D Contact Sphere:**
```js
const sphereGeo = new THREE.SphereGeometry(1.5, 64, 64);
const sphereMat = new THREE.MeshStandardMaterial({
  color: 0x1C1C1E,
  metalness: 0.8,
  roughness: 0.2,
  envMapIntensity: 1.5
});
const sphere = new THREE.Mesh(sphereGeo, sphereMat);
// Add gold wireframe overlay
const wireGeo = new THREE.SphereGeometry(1.55, 16, 16);
const wireMat = new THREE.MeshBasicMaterial({ 
  color: 0xC9A96E, wireframe: true, transparent: true, opacity: 0.15
});
const wire = new THREE.Mesh(wireGeo, wireMat);
sphere.add(wire);
// Animate
gsap.to(sphere.rotation, { y: Math.PI * 2, duration: 20, repeat: -1, ease: 'none' });
```

---

### SECTION 8: FOOTER

**Layout:**
```
[LUMIÈRE logo — large, centered]
[Tagline: "Beauty as an Art Form"]
————————————————————————————————
[Nav links row]          [Social icons]        [© 2025 Lumière. All rights reserved.]
[Privacy] [Terms]
```

**CSS:**
```css
footer {
  background: var(--color-black);
  border-top: 1px solid var(--glass-border);
  padding: 5rem var(--section-padding-x) 2rem;
}

.footer__logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(4rem, 12vw, 10rem);
  font-weight: 300;
  font-style: italic;
  color: transparent;
  -webkit-text-stroke: 1px rgba(201,169,110,0.4);
  text-align: center;
  letter-spacing: 0.1em;
  margin-bottom: 1rem;
}

.social-links a {
  width: 40px;
  height: 40px;
  border: 1px solid var(--glass-border);
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: all 0.3s ease;
}
.social-links a:hover {
  border-color: var(--color-gold);
  color: var(--color-gold);
  transform: translateY(-3px);
}
```

---

## 📱 RESPONSIVE / MOBILE DESIGN

### Breakpoints
```css
/* Tablet */
@media (max-width: 1024px) {
  .about__grid { grid-template-columns: 1fr; }
  .contact__grid { grid-template-columns: 1fr; }
  .works__grid { columns: 2; }
}

/* Mobile */
@media (max-width: 768px) {
  :root {
    --section-padding-x: 1.25rem;
    --section-padding-y: 4rem;
  }
  
  /* Disable horizontal scroll section — stack vertically */
  .services__track {
    flex-direction: column;
    transform: none !important;
    width: 100%;
  }
  .service-card { min-width: unset; width: 100%; }
  
  /* Works: single column */
  .works__grid { columns: 1; }
  
  /* Hero: reduce Three.js complexity on mobile */
  /* Set particleCount to 100 on mobile */
  
  /* Nav: hamburger menu */
  .nav__links { display: none; }
  .nav__hamburger { display: flex; }
}

/* Small mobile */
@media (max-width: 480px) {
  .hero__title { font-size: clamp(2.8rem, 12vw, 4rem); }
  .form-row { flex-direction: column; }
  .testimonials__track--reverse { display: none; } /* Only one row on small screens */
}
```

### Mobile Three.js Performance
```js
const isMobile = window.innerWidth < 768;
const particleCount = isMobile ? 80 : 300;
renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
// Disable torus knot on mobile
if (!isMobile) { scene.add(torusKnot); }
```

---

## 🔍 SEO & AEO OPTIMIZATION

### Meta Tags (place in `<head>`)
```html
<!-- Primary SEO -->
<title>Lumière Salon & Makeup Studio | Premium Hair & Beauty in [City]</title>
<meta name="description" content="Award-winning hair salon and makeup studio offering precision cuts, balayage coloring, bridal makeup, and skincare prep. Book your transformation today.">
<meta name="keywords" content="hair salon, makeup studio, balayage, bridal makeup, haircut, hair coloring, beauty salon, premium salon">
<meta name="author" content="Lumière Salon">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://www.lumieresalon.com/">

<!-- Open Graph (Social) -->
<meta property="og:type" content="business.business">
<meta property="og:title" content="Lumière Salon & Makeup Studio">
<meta property="og:description" content="Where beauty becomes art. Premium hair and makeup services.">
<meta property="og:image" content="https://www.lumieresalon.com/og-image.jpg">
<meta property="og:url" content="https://www.lumieresalon.com">
<meta property="og:locale" content="en_US">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Lumière Salon & Makeup Studio">
<meta name="twitter:description" content="Premium hair and makeup artistry.">
<meta name="twitter:image" content="https://www.lumieresalon.com/og-image.jpg">

<!-- Viewport (critical for mobile) -->
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
<meta name="theme-color" content="#0A0A0A">

<!-- Preload critical fonts -->
<link rel="preload" as="font" href="https://fonts.gstatic.com/..." crossorigin>
```

### Schema Markup (JSON-LD — place before `</body>`)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "name": "Lumière Salon & Makeup Studio",
  "description": "Premium hair salon and makeup studio offering precision cuts, coloring, bridal makeup, and skincare services.",
  "url": "https://www.lumieresalon.com",
  "logo": "https://www.lumieresalon.com/logo.png",
  "image": "https://www.lumieresalon.com/studio.jpg",
  "telephone": "+1-555-0100",
  "email": "hello@lumieresalon.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Beauty Boulevard",
    "addressLocality": "Los Angeles",
    "addressRegion": "CA",
    "postalCode": "90001",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "34.0522",
    "longitude": "-118.2437"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "09:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Saturday"],
      "opens": "09:00",
      "closes": "17:00"
    }
  ],
  "priceRange": "$$-$$$",
  "servesCuisine": null,
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Salon Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Hair Styling",
          "description": "Precision cuts and blow-dry styling"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Hair Coloring",
          "description": "Balayage, ombré, highlights, and full color"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Bridal Makeup",
          "description": "Complete bridal beauty packages"
        }
      }
    ]
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "287"
  },
  "review": [
    {
      "@type": "Review",
      "author": { "@type": "Person", "name": "Sarah M." },
      "reviewRating": { "@type": "Rating", "ratingValue": "5" },
      "reviewBody": "Absolutely stunning results. The team is incredibly talented."
    }
  ]
}
</script>
```

### AEO (Answer Engine Optimization) — FAQ Section
Add a hidden-from-visual but SEO-visible FAQ section (or an expandable accordion):
```html
<section id="faq" aria-label="Frequently Asked Questions">
  <h2>Common Questions</h2>
  
  <!-- FAQ items with schema markup -->
  <div itemscope itemtype="https://schema.org/FAQPage">
    
    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">How far in advance should I book a bridal appointment?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">We recommend booking bridal appointments at least 3–6 months in advance, especially for peak wedding season (May–October). This ensures your preferred date and stylist are available, and allows time for a trial session.</p>
      </div>
    </div>

    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">What hair coloring techniques do you offer?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">We specialize in balayage, ombré, full-color, highlights, lowlights, color correction, and toning. All color services use premium, ammonia-free formulas to protect hair integrity.</p>
      </div>
    </div>

    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">Do you offer a free consultation?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">Yes, we offer complimentary 15-minute consultations for all new clients and for any service involving a significant change. Book online or call us directly.</p>
      </div>
    </div>

    <div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
      <h3 itemprop="name">What is your cancellation policy?</h3>
      <div itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
        <p itemprop="text">We ask for 24-hour notice for cancellations. Late cancellations or no-shows may be subject to a 50% service fee. We understand that emergencies happen and will always do our best to accommodate.</p>
      </div>
    </div>

  </div>
</section>
```

### AEO FAQ Accordion (interactive):
```js
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');
    
    // Close all
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      openItem.classList.remove('open');
      gsap.to(openItem.querySelector('.faq-answer'), { height: 0, duration: 0.4, ease: 'power2.inOut' });
    });
    
    // Open clicked (if wasn't open)
    if (!isOpen) {
      item.classList.add('open');
      gsap.to(answer, { height: 'auto', duration: 0.4, ease: 'power2.inOut' });
    }
  });
});
```

### Performance Optimizations
```html
<!-- Preconnect to Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Defer non-critical scripts -->
<script src="three.min.js" defer></script>
<script src="gsap.min.js" defer></script>

<!-- Critical CSS inline in <head> -->
<style>
  /* Inline: body background, font-face, basic layout to prevent FOUC */
  body { background: #0A0A0A; margin: 0; }
</style>
```

```js
// Lazy load images using IntersectionObserver
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      imageObserver.unobserve(img);
    }
  });
}, { rootMargin: '100px' });

lazyImages.forEach(img => imageObserver.observe(img));
```

---

## 🌀 GLOBAL ANIMATIONS & SCROLL EFFECTS

### Lenis Smooth Scroll Setup
```js
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true,
  touchMultiplier: 2
});

// Sync with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
ScrollTrigger.defaults({ scroller: document.body });
```

### Section Entry Animations (apply to all sections)
```js
gsap.utils.toArray('.section-label').forEach(label => {
  gsap.from(label, {
    opacity: 0,
    x: -30,
    duration: 0.8,
    scrollTrigger: { trigger: label, start: 'top 90%' }
  });
});

gsap.utils.toArray('section h2').forEach(heading => {
  const split = new SplitText(heading, { type: 'lines' });
  gsap.from(split.lines, {
    opacity: 0,
    y: 50,
    stagger: 0.1,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: { trigger: heading, start: 'top 85%' }
  });
});
```

### Custom Cursor (desktop only)
```js
if (window.innerWidth > 768) {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);
  
  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.4, ease: 'power2.out' });
  });
  
  // Cursor expand on hover over interactive elements
  document.querySelectorAll('a, button, .works__item, .service-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
  });
}
```

```css
.custom-cursor {
  position: fixed;
  width: 16px;
  height: 16px;
  background: var(--color-gold);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s, background 0.3s;
}
.custom-cursor.expanded {
  width: 60px;
  height: 60px;
  background: rgba(201,169,110,0.2);
  border: 1px solid var(--color-gold);
}
```

### Page Loader
```html
<div id="loader">
  <div class="loader__inner">
    <p class="loader__name">LUMIÈRE</p>
    <div class="loader__bar"><div class="loader__fill"></div></div>
    <p class="loader__percent">0%</p>
  </div>
</div>
```

```js
// Simulate loading progress
let progress = 0;
const loaderFill = document.querySelector('.loader__fill');
const loaderPercent = document.querySelector('.loader__percent');

const loadInterval = setInterval(() => {
  progress += Math.random() * 15;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loadInterval);
    
    // Hide loader
    setTimeout(() => {
      gsap.timeline()
        .to('.loader__inner', { opacity: 0, y: -30, duration: 0.5 })
        .to('#loader', { 
          yPercent: -100, 
          duration: 0.8, 
          ease: 'power4.inOut',
          onComplete: () => { document.getElementById('loader').style.display = 'none'; }
        });
    }, 400);
  }
  loaderFill.style.width = progress + '%';
  loaderPercent.textContent = Math.floor(progress) + '%';
}, 100);
```

---

## 🔘 BUTTON SYSTEM

```css
/* Base button */
.btn {
  font-family: 'Satoshi', sans-serif;
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  padding: 1rem 2.5rem;
  border-radius: var(--border-radius-pill);
  border: 1px solid transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

/* Shimmer effect on hover */
.btn::before {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 100%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
  transition: left 0.5s ease;
}
.btn:hover::before { left: 100%; }

/* Primary — gold fill */
.btn--primary {
  background: var(--color-gold);
  color: var(--color-black);
  border-color: var(--color-gold);
}
.btn--primary:hover {
  background: var(--color-gold-light);
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(201,169,110,0.3);
}

/* Ghost — outline */
.btn--ghost {
  background: transparent;
  color: var(--color-text-primary);
  border-color: rgba(255,255,255,0.2);
}
.btn--ghost:hover {
  border-color: var(--color-gold);
  color: var(--color-gold);
  transform: translateY(-2px);
}

/* Full width */
.btn--full { width: 100%; justify-content: center; }
```

---

## 📊 SECTION LABEL SYSTEM

Add consistent section labels above each heading:
```html
<p class="section-label">About Us</p>
<h2>The Art Behind Every Look</h2>
```

```css
.section-label {
  font-family: 'Satoshi', sans-serif;
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--color-gold);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.section-label::before {
  content: '';
  display: block;
  width: 32px;
  height: 1px;
  background: var(--color-gold);
}
```

---

## 📁 FILE STRUCTURE

```
lumiere-salon/
├── index.html          ← Entire site (single file)
├── README.md           ← Project notes
└── assets/
    ├── images/         ← Placeholder images (use picsum)
    └── videos/         ← Placeholder videos
```

> **Note:** Everything should be in a single `index.html` with all CSS in `<style>` tags and all JS in `<script>` tags before `</body>`.

---

## ✅ IMPLEMENTATION ORDER

When building the website, follow this sequence:

1. **HTML structure** — All sections with semantic tags
2. **CSS reset + custom properties** — Root variables, global styles
3. **Typography** — Font imports, type scale
4. **Navigation** — Fixed nav with mobile hamburger
5. **Page loader** — Builds anticipation
6. **Hero section** — HTML + CSS first, then Three.js canvas
7. **Lenis + GSAP setup** — Global scroll and animation initialization
8. **Hero animations** — Entrance timeline + scroll-out
9. **About section** — CSS + scroll reveal
10. **Services section** — Cards + horizontal scroll pin
11. **Works gallery** — Masonry grid + filter tabs
12. **Testimonials** — Marquee rows
13. **Contact section** — Form + 3D sphere
14. **Footer**
15. **FAQ accordion** — SEO/AEO schema
16. **Custom cursor**
17. **Responsive CSS** — All breakpoints
18. **SEO meta tags + JSON-LD** — Final pass
19. **Performance review** — Image lazy load, mobile Three.js reduction

---

*End of SALON_WEBSITE_PROMPT.md — Use this as the master build specification.*
