# HydroFlow — Complete Technical Implementation Plan

> Website: **HYDRO / HydroFlow** — Blockchain-powered tokenized energy drink  
> Recording Duration: 55 seconds | Frames Analyzed: 56 | Resolution: 3024×1964

---

## EXECUTIVE SUMMARY

HydroFlow is a crypto-native product landing page with a tech-brutalist aesthetic — light gray grid backgrounds, monospaced pixel fonts, high-contrast orange accents, and a single-page scrolling experience. The site is visually distinctive and technically moderate in complexity. The centrepiece is a **3D-rotatable energy drink can** (the most complex element), supplemented by scroll-driven animations, a testimonials carousel, and a sticky transparent navbar.

**Key technical challenge**: The 3D rotating can is a Three.js or Spline scene — it renders with real-time lighting, reflections, and responds to a "Rotate HydroFlow" button. Everything else is achievable with React + GSAP + Tailwind.

**Recommended approach**: React (Vite) + Tailwind CSS + GSAP ScrollTrigger + Three.js (can only) + Lenis smooth scroll.

---

## 1. VISUAL INVENTORY — SECTION BREAKDOWN

### Section 1: Navbar (Sticky, 0:00–entire page)
- **Layout**: Horizontal bar, white/off-white background, rounded pill container, max-width centered
- **Left**: "HYDRO" pixel-font wordmark with a small icon/crosshair symbol
- **Center**: Nav links — Home, About, Testimonials, FAQ
- **Right**: "Coming Soon" button — solid orange (#E8540A), white text, rounded
- **Behavior**: Sticky on scroll, slight shadow appears on scroll

### Section 2: Hero (0:00–0:08)
- **Layout**: Full viewport height, centered text with can overlaid on top
- **Background**: Light gray (#EBEBEB) with a fine CSS grid pattern (lines at ~30px intervals)
- **Headline**: "TOKENIZING HYDRATION" — massive pixel font, ~120px, black, two lines
- The can **sits on top** of the headline text (z-index overlap, intentional)
- **Subtext**: "PURE. REFRESHING. BLOCKCHAIN-POWERED." — spaced monospace, smaller
- **Badge**: "Solana Splash" label in orange on the can
- **Bottom strip**: Partner logos bar — Chainlink, TRON, BNB, OKX (repeated)

### Section 3: Partner Logos Strip (0:08–0:12)
- **Layout**: Full-width horizontal strip with bordered cells
- **Content**: 5 logo cells with icons + text: Chainlink, TRON, BNB, OKX, Chainlink (looping)
- **Behavior**: Likely auto-scrolling marquee
- **Style**: Each cell has a border, white background, dark icons

### Section 4: Product Detail / 3D Can Section (0:12–0:25)
- **Layout**: 3-column: Left (text), Center (3D can in bordered box), Right (description + button)
- **Left**: 
  - Label: "Pre-Trade Energy"
  - Product name: "SOLANA SPLASH" in large pixel font
  - Spec: "330ml with Zero Sugar"
  - "INGREDIENTS:" section with list below
- **Center**: Bordered rectangular container with the **3D can rotating** inside
  - Can has water splash/liquid animation effect when rotated
  - "HYDROFLOW" branding on can
  - "Solana Splash" sub-label in orange
  - QR code on can
- **Right**:
  - Heading: "INTRODUCTION TO DRINK"
  - Body text paragraph about the product
  - "Rotate HydroFlow" button (outlined, dark)

### Section 5: Scan It, Trade It (0:26–0:38)
- **Layout**: Asymmetric 2-column bento-grid
- **Left (large)**: Full-height image of cans stacked (black & silver product photo)
- **Right**: Two cards stacked:
  - Top card: Gradient card (peach/bronze gradient) with "HYDROFLOW" text + QR code — this is the **digital trading card** concept
  - Small card: Arrow/CTA button (orange circle with >)
  - Bottom card: White card with "SCAN IT, TRADE IT" in mixed black/orange pixel font

### Section 6: Testimonials Carousel (0:38–0:45)
- **Layout**: 4-column card grid, horizontally scrollable with < > nav buttons
- **Heading**: Large pixel font above (partially visible: "EVERY SIP OF OUR HYDRO")
- **Card structure**: 
  - Circular avatar photo (grayscale)
  - Quote text paragraph
  - Reviewer name (JAMES CARTER, ETHAN MILLER, LUCAS BENNETT, OLIVER HAYES)
  - Role/company (Founder of Aqva Solutions, CEO of Innovate Labs, etc.)
- **Navigation**: Two rounded square buttons (< >) centered below cards

### Section 7: Lifestyle Gallery (0:45–0:50)
- **Layout**: Horizontal scroll of 4+ images
- **Images**: Product lifestyle photography (G-Wagon in snow, cans on reflective surface, mountain scenes) — all with a cool/blue tint
- **Behavior**: Horizontal scroll strip, may be draggable

### Section 8: FAQ Accordion (0:50–0:56)
- **Heading**: "FREQUENTLY ASKED QUESTIONS" — large centered pixel font, 2 lines
- **Items** (all in bordered accordion rows):
  - What is the incubation program?
  - What is the acceleration program? (expanded, shows answer)
  - Which verticals are you investing in?
  - What is your investment thesis?
  - In which stages are you investing?
  - Who should apply for the acceleration and incubation programs?
- **Toggle**: Dark square box with "+" on right, turns orange when open

---

## 2. ANIMATION & INTERACTION ANALYSIS

### GSAP Decision: **YES — REQUIRED**
**Complexity Level**: Medium

**Required Plugins**:
- `gsap/core` — base
- `gsap/ScrollTrigger` — scroll-based reveals
- `gsap/TextPlugin` — optional for headline animation

**Animations List**:

| Animation | Trigger | Duration | Elements |
|---|---|---|---|
| Hero headline scale-in | On load | 0.8s | "TOKENIZING HYDRATION" |
| Can float/entrance | On load | 1s | 3D can model |
| Section fade-up | On scroll | 0.6s | Each section heading |
| Partner logos marquee | Continuous | Loop | Logo strip |
| Can rotation | Button click | User-controlled | Three.js camera |
| Card stagger reveal | On scroll | 0.4s each | Testimonial cards |
| Gallery drag scroll | User drag | — | Lifestyle images |
| FAQ open/close | Click | 0.3s | Accordion body |

### Three.js Decision: **YES — FOR THE CAN**

The rotating can with liquid splash effect is the site's signature element. It shows:
- Real-time reflections on metal surface
- Water/liquid splash animation on rotation
- Responds to "Rotate HydroFlow" button
- Likely built in **Spline** (design tool) and embedded via `@splinetool/react-spline`, OR a Three.js scene with a GLTF can model

**Recommendation**: Use **Spline** — it's the fastest path to this exact result (drag in 3D can → export → embed). If custom: Three.js + GLTF loader + OrbitControls.

**Components**:
- GLTF can model (or Spline scene)
- Point lights + ambient light for metallic sheen
- OrbitControls (limited to Y-axis rotation)
- Water/splash particle system or pre-baked animation

**Performance**: Medium — needs LOD consideration on mobile.

---

## 3. MEDIA OPTIMIZATION STRATEGY

| Element | Recommended Format | Reason | Est. Size |
|---|---|---|---|
| Hero can | Three.js / Spline embed | Real-time 3D, interactive | ~800KB JS |
| Hero background grid | Pure CSS | Simple line pattern | 0KB |
| Partner logos | SVG inline | Scalable, crisp | ~5KB each |
| Product stacked cans | WebP | Photo, no interaction | ~200KB |
| Lifestyle gallery images | WebP + lazy load | Large photos | ~300KB each |
| Testimonial avatars | WebP, 80×80px | Small circular | ~15KB each |
| Trading card gradient | CSS gradient | Pure CSS achievable | 0KB |

**No GIFs needed** — all motion is CSS/JS.  
**No video files** — the can is 3D real-time, not a video.

---

## 4. IMAGE ASSET PLANNING

| Image | Category | Dimensions | Format | Priority |
|---|---|---|---|---|
| HYDRO logo wordmark | Logo | SVG | SVG | High |
| Chainlink, TRON, BNB, OKX logos | Partner logos | ~120×40px | SVG | High |
| Can 3D model | Product | GLTF/GLB | .glb | Critical |
| Stacked cans product photo | Product | 600×800px | WebP | High |
| Lifestyle photo 1 (G-Wagon snow) | Gallery | 800×600px | WebP | Medium |
| Lifestyle photo 2 (cans on surface) | Gallery | 800×600px | WebP | Medium |
| Lifestyle photo 3 (mountains) | Gallery | 800×600px | WebP | Medium |
| Lifestyle photo 4 (truck front) | Gallery | 800×600px | WebP | Medium |
| James Carter avatar | Testimonial | 80×80px | WebP | Low |
| Ethan Miller avatar | Testimonial | 80×80px | WebP | Low |
| Lucas Bennett avatar | Testimonial | 80×80px | WebP | Low |
| Oliver Hayes avatar | Testimonial | 80×80px | WebP | Low |

**Total Images**: ~15  
**Estimated Total Size (before opt)**: ~4MB  
**After Optimization**: ~1.8MB

---

## 5. TYPOGRAPHY PLAN

### Primary Font (Display/Headings): **Share Tech Mono** or **Orbitron**
- Characteristics: Pixel-inspired, monospace, geometric, tech/crypto aesthetic
- Used for: H1, H2, all section headings, FAQ questions, button text
- Google Font match: `Share Tech Mono` (free) or `Orbitron` (free)
- Weights: 400 (regular) and 700 (bold)

**Note**: The font in the video has a distinctive "retro-digital" look — specifically, characters like G, S, A have a segmented/LCD style. This matches **"Share Tech Mono"** most closely on Google Fonts.

### Secondary Font (Body): **Inter** or **Space Mono**
- Used for: Testimonial quotes, FAQ answers, ingredient lists, description paragraphs
- Weights: 400 (regular)

### Typography Scale:

| Element | Font | Desktop | Mobile | Weight |
|---|---|---|---|---|
| H1 Hero | Share Tech Mono | 96–120px | 48px | 400 |
| H2 Section | Share Tech Mono | 48–64px | 32px | 400 |
| H3 Subheading | Share Tech Mono | 24px | 18px | 400 |
| Body | Inter | 16px | 14px | 400 |
| Nav Links | Share Tech Mono | 14px | 14px | 400 |
| Button | Share Tech Mono | 14px | 14px | 400 |
| Caption/Label | Inter | 12px | 12px | 400 |

**Loading Strategy**: Google Fonts CDN with `font-display: swap`. Preload Share Tech Mono 400.

---

## 6. COLOR PALETTE

```css
/* Primary */
--orange-primary: #E8540A;     /* CTA button, accents, "TRADE IT" text */
--orange-hover: #D44800;       /* Button hover state */

/* Neutrals */
--bg-primary: #EBEBEB;         /* Main page background */
--bg-white: #FFFFFF;           /* Navbar, cards */
--bg-card: #F5F5F5;            /* Subtle card backgrounds */

/* Text */
--text-primary: #111111;       /* Headlines, body */
--text-secondary: #555555;     /* Secondary body text */

/* Borders */
--border-light: #DDDDDD;       /* Card borders, grid cells */
--border-dark: #111111;        /* Strong borders (testimonial cards, accordion) */

/* Special */
--gradient-card: linear-gradient(135deg, #C8956A, #D4A882, #BFA090);  /* Trading card */
--grid-pattern: #CCCCCC;       /* Hero background grid lines */
```

---

## 7. SPACING & LAYOUT SYSTEM

```css
--container-max: 1200px;
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 48px;
--spacing-2xl: 80px;
--spacing-3xl: 120px;
```

**Grid**: 12-column, 24px gutter  
**Breakpoints**: Mobile 768px, Tablet 1024px, Desktop 1280px+

---

## 8. TECH STACK RECOMMENDATION

| Layer | Choice | Reason |
|---|---|---|
| Framework | **React + Vite** | Component reuse, fast DX |
| Styling | **Tailwind CSS** | Rapid custom utility classes |
| Animation | **GSAP + ScrollTrigger** | Scroll-driven reveals |
| Smooth Scroll | **Lenis** | Native-feel scroll |
| 3D | **Spline** OR **Three.js** | Rotating can |
| Build | **Vite** | Fastest modern build tool |
| Fonts | **Google Fonts CDN** | Free, fast |
| Icons | **Lucide React** | Clean SVG icons |

---

## 9. COMPONENT BREAKDOWN

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx             # Sticky nav, Coming Soon CTA
│   │   └── Footer.jsx             # (if exists, not seen in video)
│   ├── sections/
│   │   ├── Hero.jsx               # Full-vh, grid bg, headline, can
│   │   ├── PartnerStrip.jsx       # Marquee logo strip
│   │   ├── ProductDetail.jsx      # 3-col: text + can + description
│   │   ├── ScanTradeSection.jsx   # Bento grid: photo + cards
│   │   ├── Testimonials.jsx       # Carousel with nav
│   │   ├── GalleryStrip.jsx       # Horizontal image scroll
│   │   └── FAQ.jsx                # Accordion
│   └── ui/
│       ├── CanViewer.jsx          # Three.js / Spline 3D scene
│       ├── TradingCard.jsx        # Gradient card with QR
│       ├── TestimonialCard.jsx    # Individual card
│       ├── AccordionItem.jsx      # Single FAQ row
│       ├── MarqueeStrip.jsx       # Auto-scrolling row
│       └── Button.jsx             # Reusable CTA button
```

---

## 10. HOW TO IMPLEMENT THE 3D ROTATING CAN

This is what your message was hinting at — here's the full breakdown:

### Option A: Spline (Easiest — 1–2 hours)
1. Go to **spline.design**, create a new scene
2. Import a 3D can GLTF model (find on **Sketchfab** or model yourself in Blender)
3. Add metallic material, point lights, HDRI environment
4. Add "Rotate" interaction via Spline's GUI
5. Export → "Code (React)"
6. Embed: `<Spline scene="https://prod.spline.design/YOUR_ID/scene.splinecode" />`

### Option B: Three.js (Full control)

```jsx
// CanViewer.jsx
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

export default function CanViewer() {
  const mountRef = useRef(null)
  const sceneRef = useRef({})

  useEffect(() => {
    const container = mountRef.current
    const W = container.clientWidth
    const H = container.clientHeight

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    container.appendChild(renderer.domElement)

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100)
    camera.position.set(0, 0, 3)

    // Lighting (key to metallic look)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)
    const pointLight1 = new THREE.PointLight(0xffffff, 2, 10)
    pointLight1.position.set(2, 3, 2)
    scene.add(pointLight1)
    const pointLight2 = new THREE.PointLight(0x88aaff, 1, 10)
    pointLight2.position.set(-2, -1, 2)
    scene.add(pointLight2)

    // Controls (Y-axis only for can rotation)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableZoom = false
    controls.enablePan = false
    controls.minPolarAngle = Math.PI / 2
    controls.maxPolarAngle = Math.PI / 2  // Lock vertical
    controls.autoRotate = false

    // Load GLTF can model
    const loader = new GLTFLoader()
    loader.load('/models/can.glb', (gltf) => {
      const can = gltf.scene
      // Apply metallic material
      can.traverse((child) => {
        if (child.isMesh) {
          child.material = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            metalness: 0.9,
            roughness: 0.1,
            envMapIntensity: 1.5,
          })
        }
      })
      scene.add(can)
      sceneRef.current.can = can
    })

    // Animate
    let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    // Cleanup
    return () => {
      cancelAnimationFrame(animId)
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  // "Rotate HydroFlow" button handler
  const handleRotate = () => {
    const can = sceneRef.current.can
    if (!can) return
    // GSAP rotation tween
    gsap.to(can.rotation, { y: can.rotation.y + Math.PI * 2, duration: 1.5, ease: 'power2.inOut' })
  }

  return (
    <div className="relative w-full h-[500px] border border-gray-300">
      <div ref={mountRef} className="w-full h-full" />
      <button
        onClick={handleRotate}
        className="absolute bottom-4 right-4 border border-black px-4 py-2 text-sm font-mono hover:bg-black hover:text-white transition-colors"
      >
        Rotate HydroFlow
      </button>
    </div>
  )
}
```

### Option C: CSS 3D (No Three.js — cheaper, less realistic)
Use a flat PNG of the can + `transform: rotateY()` + perspective. Looks 2D but works for budget builds.

---

## 11. IMPLEMENTATION TIMELINE

| Phase | Tasks | Duration |
|---|---|---|
| **Phase 1: Foundation** | Vite + React + Tailwind setup, routing, global styles, fonts | 2 days |
| **Phase 2: Static Layout** | All sections built without animations, mobile responsive | 4 days |
| **Phase 3: 3D Can** | Spline scene or Three.js setup, rotate button | 2–3 days |
| **Phase 4: Animations** | GSAP ScrollTrigger, hero entrance, stagger reveals, marquee | 3 days |
| **Phase 5: Interactivity** | Testimonials carousel, FAQ accordion, gallery drag | 2 days |
| **Phase 6: Optimization** | Image WebP, lazy load, Three.js LOD, bundle analysis | 2 days |
| **Phase 7: Polish + QA** | Cross-browser, mobile, performance benchmarks | 2 days |
| **Total** | | **~3 weeks (solo dev)** |

---

## 12. QUICK START

```bash
# Create project
npm create vite@latest hydroflow -- --template react
cd hydroflow

# Core deps
npm install gsap lenis @splinetool/react-spline

# OR if doing Three.js manually:
npm install three gsap lenis

# Styling
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Icons
npm install lucide-react

# Start
npm run dev
```

**tailwind.config.js additions**:
```js
theme: {
  extend: {
    fontFamily: {
      mono: ['"Share Tech Mono"', 'monospace'],
    },
    colors: {
      orange: { primary: '#E8540A', hover: '#D44800' },
      bg: { primary: '#EBEBEB' },
    }
  }
}
```

---

## 13. FINAL SUMMARY TABLE

| Category | Decision | Details |
|---|---|---|
| Pages | 1 (single page) | All sections on one scroll |
| Sections | 8 | Navbar, Hero, Partners, Product, Scan/Trade, Testimonials, Gallery, FAQ |
| Static Images | ~15 | WebP primary |
| 3D Elements | 1 | Rotating can — Three.js or Spline |
| Videos | 0 | Not needed |
| GIFs | 0 | Not needed |
| Fonts | 2 families | Share Tech Mono + Inter |
| GSAP | YES — Medium | ScrollTrigger, stagger, marquee |
| Three.js | YES (can only) | Or Spline alternative |
| React Components | ~15 | 7 sections + 8 UI reusables |
| Forms | 0 | No forms visible |
| Tailwind CSS | YES | Utility-first, custom theme |
| Mobile Responsive | YES | Mobile-first breakpoints |
| Browser Support | Chrome, Firefox, Safari, Edge | Three.js WebGL required |
| Est. Load Time | < 3s (3G) | After WebP + code split |
| Total Page Weight | ~2.5MB first load | 3D model + images |
| JS Bundle | ~400KB gzipped | Three.js is ~600KB raw |
| Complexity Rating | **Medium-High** | Due to 3D + scroll animations |
| Dev Time (solo) | ~3 weeks | Full-time |

---

## 14. RISK ASSESSMENT

| Risk | Severity | Mitigation |
|---|---|---|
| Three.js mobile performance | High | Use Spline (optimized) or disable on mobile, show static image |
| Can GLTF model sourcing | Medium | Commission on Fiverr ($50–150) or use Sketchfab |
| Font pixel-perfectness | Low | Share Tech Mono is close; may need custom font |
| Scroll jank on animations | Medium | Use `will-change: transform`, test on mid-range Android |
| WebGL not supported | Low | Fallback to static can PNG |