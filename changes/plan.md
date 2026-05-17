# Luma — Recreation Plan
**Reference:** https://palladiogroup.com/  
**Brand:** Luma — Premium Research Peptides (lumauae.com)  
**Date:** 2026-05-17

---

## 1. Design Direction

| Token | Value |
|-------|-------|
| Theme | **Dark futuristic** — near-black space, neon glows |
| Primary BG | `#05050F` |
| Surface | `#0D0D1A` |
| Border | `rgba(255,255,255,0.08)` |
| Accent cyan | `#00D4FF` |
| Accent violet | `#7B2FBE` |
| Accent gold | `#C8A84B` |
| Body text | `#B0B8CC` |
| Heading text | `#FFFFFF` |
| Heading font | **Exo** (Google Fonts) — sci-fi, precise |
| Mono / body | **Roboto Mono** (Google Fonts) |
| Easing | `cubic-bezier(0.22, 1, 0.36, 1)` |

**Aesthetic keywords:** liquid glass, glowing science, deep space, pharmaceutical precision, neon-on-dark, cinematic scroll

---

## 2. Palladio → Luma Structure Map

| # | Palladio Section | Luma Section | Notes |
|---|-----------------|--------------|-------|
| 1 | Sticky nav (white) | Sticky nav (dark glass) | Logo + links + Buy Now |
| 2 | Hero — 3D products floating, bold headline | Hero — floating peptide vial, typewriter headline | Dark bg, particle field, parallax |
| 3 | Feature strip (3 cards + image tile) | Feature trio (Purity First / Reliability / Packaging) | Glowing card borders |
| 4 | Large headline + stats row | About section — 25+ counter, two paragraphs | GSAP SplitText reveal |
| 5 | Marquee band | Marquee — infinite slash-separated phrases | CSS keyframes |
| 6 | Products grid | 8-product grid | Hover tilt + Enquire button |
| 7 | Full-bleed cinematic image + word | Why Us — 4 flip circles + heading | Dark full-bleed + glowing accent |
| 8 | Sustainability / "SUSTAIN" text overlay | CTA / Help — "Let's Talk To / Get Instant Help" | WhatsApp button |
| 9 | *(implied)* | Testimonials — 3-card carousel | AnimatePresence |
| 10 | *(implied)* | Contact section | Details + WhatsApp button |
| 11 | Footer | Footer — newsletter + quick links | Giant faint "Luma" watermark |

---

## 3. Tech Stack

| Layer | Package |
|-------|---------|
| Build | Vite + `@vitejs/plugin-react` |
| Framework | React 18 + TypeScript |
| Styling | Tailwind CSS v3 |
| Routing | React Router v6 |
| UI animation | `motion` (framer-motion) |
| Scroll animation | `gsap` + `@gsap/react` (ScrollTrigger, SplitText) |
| Smooth scroll | `lenis` |
| Icons | `lucide-react` |

---

## 4. Animation Ownership Table

| Effect | Owner |
|--------|-------|
| Smooth scroll | Lenis |
| Hero load-in stagger | Motion |
| Typewriter headline | Custom hook `useTypewriter` |
| Hero parallax bg | GSAP ScrollTrigger scrub |
| Floating/bobbing product | CSS keyframe `@keyframes bob` |
| Particle field bg | CSS canvas |
| Section heading reveals | GSAP SplitText + ScrollTrigger |
| Card scroll stagger | Motion `whileInView` |
| Card hover tilt | Motion `useMotionValue` + `useSpring` |
| Count-up stat | GSAP + ScrollTrigger |
| Marquee strip | CSS keyframes |
| Flip circles (Why Us) | CSS perspective + Motion |
| Testimonials carousel | Motion `AnimatePresence` + autoplay |
| Custom cursor | Motion spring |
| Page transitions | Motion |
| Glow pulses | CSS keyframes |

---

## 5. Folder Structure

```
src/
  main.tsx
  App.tsx
  index.css
  lib/
    gsap.ts          — plugin registration
    images.ts        — import.meta.glob resolver
    products.ts      — product catalogue (8 items)
  hooks/
    useTypewriter.ts
    useLenis.ts
    useCountUp.ts
  components/
    Header.tsx
    Footer.tsx
    Img.tsx
    Placeholder.tsx
    Cursor.tsx
    ScrollToTop.tsx
  sections/
    HeroSection.tsx
    FeaturesSection.tsx
    AboutSection.tsx
    MarqueeSection.tsx
    ProductsSection.tsx
    WhyUsSection.tsx
    CtaSection.tsx
    TestimonialsSection.tsx
    ContactSection.tsx
  pages/
    HomePage.tsx
    ShopPage.tsx
    ProductPage.tsx
  images/            — (restored from web_9)
```

---

## 6. Build Order

1. ✅ Scaffold (vite, react, ts, tailwind, router) — DONE
2. ✅ Restore images + changes folders — DONE
3. Design tokens (tailwind.config + index.css CSS vars)
4. Lib files (gsap.ts, images.ts, products.ts)
5. Hooks (useTypewriter, useLenis, useCountUp)
6. Shared components (Img, Placeholder, Cursor, Header, Footer)
7. HeroSection
8. FeaturesSection
9. AboutSection
10. MarqueeSection
11. ProductsSection
12. WhyUsSection
13. CtaSection
14. TestimonialsSection
15. ContactSection
16. HomePage assembly
17. ShopPage
18. ProductPage
19. App.tsx routing + Lenis
20. Final polish + verify
