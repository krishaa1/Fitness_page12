# THORNE - Implementation Kickstart

## Marcus 'The Mechanic' Thorne | Functional Strength & Longevity

> High-conversion, dark-themed landing page + contact page for a premium fitness brand.

---

## 1. Design Token System

### Color Palette (5 Colors)

| Token            | Hex / HSL                  | Usage                                    |
| ---------------- | -------------------------- | ---------------------------------------- |
| **Zinc-950**     | `#09090b` / `240 10% 3.9%` | Primary background, page base            |
| **Zinc-900**     | `#18181b` / `240 5.9% 10%` | Card backgrounds, elevated surfaces      |
| **Zinc-800**     | `#27272a` / `240 3.7% 16%` | Borders, dividers, subtle separators     |
| **Zinc-100**     | `#f4f4f5` / `240 4.8% 96%` | Primary text, headings                   |
| **Intl. Orange** | `#FF4F00` / `19 100% 50%`  | CTAs, price highlights, active accents   |

### Semantic Token Map (globals.css)

```
--background:        240 10% 3.9%      (Zinc-950)
--foreground:        240 4.8% 95.9%    (Zinc-100)
--card:              240 5.9% 10%      (Zinc-900)
--card-foreground:   240 4.8% 95.9%    (Zinc-100)
--popover:           240 5.9% 10%      (Zinc-900)
--popover-foreground:240 4.8% 95.9%    (Zinc-100)
--primary:           19 100% 50%       (International Orange - CTAs)
--primary-foreground:0 0% 100%         (White text on orange)
--secondary:         240 3.7% 15.9%    (Zinc-800)
--secondary-foreground:240 4.8% 95.9%  (Zinc-100)
--muted:             240 5.9% 10%      (Zinc-900)
--muted-foreground:  240 5% 64.9%      (Zinc-400 equivalent)
--accent:            240 3.7% 15.9%    (Zinc-800)
--accent-foreground: 240 4.8% 95.9%    (Zinc-100)
--destructive:       0 84.2% 60.2%     (Red for errors)
--destructive-foreground: 0 0% 98%
--border:            240 3.7% 15.9%    (Zinc-800)
--input:             240 3.7% 15.9%    (Zinc-800)
--ring:              19 100% 50%       (Orange focus ring)
--radius:            0.5rem
```

### Typography

| Role     | Font        | Weight     | Tracking       |
| -------- | ----------- | ---------- | -------------- |
| Headings | Geist Sans  | 700 / 800  | `tracking-tight` |
| Body     | Geist Sans  | 400        | Normal         |
| Mono     | Geist Mono  | 400        | Normal         |

Single font family (Geist) with weight variation for hierarchy. Already available in the starter via `next/font/google`.

---

## 2. Project Architecture

### File Structure

```
/app
  layout.tsx                   -- Root layout (fonts, metadata, dark theme)
  page.tsx                     -- Landing page (composes all sections)
  contact/
    page.tsx                   -- Contact page

/components
  ui/
    button.tsx                 -- shadcn button (to be added)
    card.tsx                   -- shadcn card (to be added)
    accordion.tsx              -- shadcn accordion (to be added)
    dialog.tsx                 -- shadcn dialog (to be added)
    input.tsx                  -- shadcn input (to be added)
    textarea.tsx               -- shadcn textarea (to be added)
    label.tsx                  -- shadcn label (to be added)
  layout/
    header.tsx                 -- Sticky header with logo + CTA
    footer.tsx                 -- Minimalist footer
  sections/
    hero.tsx                   -- Hero section with grid background
    social-proof-strip.tsx     -- "As Seen In" logo strip
    features.tsx               -- 3-column Mechanic's Method
    testimonials.tsx            -- 2-column transformation cards
    pricing.tsx                -- Single premium pricing card
    faq.tsx                    -- Accordion FAQ section
    final-cta.tsx              -- Full-width closing CTA band
  checkout-modal.tsx           -- Dialog-based checkout/plan modal
  back-to-top.tsx              -- Smooth scroll back-to-top button
  cta-button.tsx               -- Reusable CTA button (orange, consistent)

/lib
  utils.ts                     -- cn() helper (exists)
  site-data.ts                 -- All copy, testimonials, FAQ, features data
  metadata.ts                  -- SEO metadata constants

/public
  images/
    hero-bg.jpg                -- Generated hero background
    testimonial-david.jpg      -- Generated transformation image
    testimonial-sarah.jpg      -- Generated transformation image
    og-image.jpg               -- Open Graph social share image
```

### Component Size Budget

All component files target a maximum of ~150-300 lines each. Data is extracted to `lib/site-data.ts` so components stay lean and content is easily editable.

---

## 3. Content (Generated)

### Testimonials

**David Chen, 38 -- VP of Product, Tech Startup**
> "I used to spend 90 minutes in the gym and still felt like I was leaving results on the table. Marcus restructured everything into 45-minute sessions that actually respect biomechanics. In 12 weeks I dropped 14 pounds, added 40 lbs to my deadlift, and my chronic shoulder pain disappeared. This isn't a workout plan -- it's an operating system for your body."

**Sarah Miller, 35 -- Corporate Attorney**
> "Between 60-hour work weeks and two kids, I had 45 minutes max. Marcus didn't just make it work -- he made those 45 minutes more effective than my old two-hour sessions ever were. I've never felt this strong or this efficient. The Fuel Matrix alone changed how I think about nutrition entirely."

### FAQ Answers

**"I have a packed schedule. Will this actually fit?"**
The entire program is engineered around a 45-minute training window, 3-4 days per week. Every session is pre-programmed with exact rest periods, supersets, and movement sequences. You open the app, press play, and execute. No thinking, no wasted time.

**"What equipment do I need?"**
A standard gym membership covers everything. Barbell, dumbbells, a cable machine, and a pull-up bar. No specialty equipment, no bands, no gimmicks. If your gym has the basics, you're set.

**"I have an injury history. Is this safe?"**
The Biomechanical Vault includes 50+ tutorials specifically designed around joint health and movement integrity. Every exercise has a regression and progression. That said, consult your physician before starting any new program -- Marcus is a coach, not a doctor.

**"Is there a money-back guarantee?"**
Yes. 60-day, no-questions-asked refund. If the program doesn't deliver measurable results in the first 8 weeks, you get every dollar back. Marcus stakes his reputation on outcomes, not promises.

### Feature Descriptions

**The 45-Min Protocol** (Clock icon)
High-density sessions built for executives who measure their day in quarters. Every rep, rest period, and superset is pre-calculated to maximize stimulus in minimal time. Walk in. Execute. Walk out stronger.

**Biomechanical Vault** (Shield icon)
50+ HD video tutorials covering joint-by-joint mobility, corrective patterns, and bulletproof warm-ups. Understand why you move before you load. Longevity is the ultimate performance metric.

**The Fuel Matrix** (Zap icon)
Flexible performance nutrition without meal prep anxiety. Macro frameworks that adapt to your schedule, not the other way around. Eat for output -- whether that's a boardroom or a barbell.

---

## 4. CTA Placement Strategy (Minimum 5)

| #  | Location              | CTA Text                          | Action           |
| -- | --------------------- | --------------------------------- | ---------------- |
| 1  | **Sticky Header**     | "Get the Blueprint"               | Opens modal      |
| 2  | **Hero Section**      | "Start Your Transformation"       | Opens modal      |
| 3  | **After Features**    | "Unlock the Method"               | Opens modal      |
| 4  | **Pricing Card**      | "Claim Your Blueprint -- $147"    | Opens modal      |
| 5  | **Final CTA Band**    | "Build the Body. Own the Blueprint." | Opens modal   |

All CTAs open the same checkout `<Dialog>` modal component. Consistent orange styling via the reusable `<CTAButton>` component.

---

## 5. Checkout Modal Design

The modal uses shadcn `<Dialog>` and presents:

1. **Plan summary** -- "The 12-Week Blueprint" with feature checklist
2. **Price display** -- $147 one-time
3. **Guarantee badge** -- "60-Day Money-Back Guarantee"
4. **Checkout form placeholder** -- Name, Email, "Proceed to Payment" button
5. Since no payment integration is wired yet, the form submits to a placeholder. Ready for future Stripe integration.

---

## 6. Page Routing

| Route       | File                 | Purpose                        |
| ----------- | -------------------- | ------------------------------ |
| `/`         | `app/page.tsx`       | Landing page (all sections)    |
| `/contact`  | `app/contact/page.tsx` | Contact form page            |

The header includes a "Contact" link navigating to `/contact`. The contact page shares the same layout (header/footer) and provides a simple form with Name, Email, Subject, and Message fields.

---

## 7. SEO Strategy

### Metadata (layout.tsx + page-level)

```ts
// Root layout
title: "THORNE | Functional Strength & Longevity for Professionals"
description: "The 12-Week Blueprint by Marcus 'The Mechanic' Thorne. High-density training, biomechanics, and performance nutrition for busy professionals."

// OG / Social
openGraph: {
  title, description,
  type: "website",
  images: ["/images/og-image.jpg"],
  siteName: "THORNE"
}
twitter: { card: "summary_large_image", title, description, images }
```

### On-Page SEO

- Semantic HTML: `<main>`, `<header>`, `<footer>`, `<section>`, `<article>`
- Single `<h1>` in hero, descending `<h2>` per section, `<h3>` for sub-items
- `alt` text on all images (descriptive, keyword-aware)
- `aria-label` on interactive elements, `sr-only` text where needed
- `text-balance` / `text-pretty` on headings for clean line breaks

### Contact Page Metadata

```ts
title: "Contact | THORNE"
description: "Get in touch with Marcus Thorne. Questions about the 12-Week Blueprint, coaching inquiries, or partnership opportunities."
```

---

## 8. Generated Images Plan

| Image                  | Prompt Summary                                                     | Path                          |
| ---------------------- | ------------------------------------------------------------------ | ----------------------------- |
| Hero Background        | Dark industrial gym atmosphere, moody lighting, zinc tones         | `/public/images/hero-bg.jpg`  |
| David Chen Transform   | Fit 38yo man, professional look, gym setting, dramatic lighting    | `/public/images/testimonial-david.jpg` |
| Sarah Miller Transform | Athletic 35yo woman, confident, gym setting, dramatic lighting     | `/public/images/testimonial-sarah.jpg` |
| OG Social Image        | Dark branded card "THORNE" with orange accent, professional        | `/public/images/og-image.jpg` |

Images generated via the `GenerateImage` tool at implementation time.

---

## 9. Animation Strategy (Framer Motion)

- **Scroll-reveal** on: Features grid, Testimonial cards, Pricing card, FAQ section
- **Subtle fade-up** with staggered delays (0.1s between children)
- **Hero**: Fade-in + slight upward translation on load
- **Back-to-top button**: Fade in/out based on scroll position
- **Modal**: Scale + fade entrance via Dialog's built-in animation
- All animations use `prefers-reduced-motion` media query respect

---

## 10. Dependencies to Add

| Package         | Purpose                           | Version   |
| --------------- | --------------------------------- | --------- |
| `framer-motion` | Scroll-reveal and entry animations | `^11.x`  |

All other deps (lucide-react, radix primitives, next, react) are already in the project. shadcn UI components (button, card, accordion, dialog, input, textarea, label) will be created from their standard patterns.

---

## 11. Implementation Order (Task Sequence)

### Task 1: Foundation (Design Tokens + Layout)
- Update `globals.css` with the dark theme token system
- Update `tailwind.config.ts` with custom orange color extension
- Update `app/layout.tsx` with fonts, metadata, dark class
- Add `framer-motion` to `package.json`
- Create `lib/site-data.ts` with all content
- Create required shadcn UI components (button, card, accordion, dialog, input, textarea, label)
- Create `components/cta-button.tsx` (reusable orange CTA)
- Create `components/back-to-top.tsx`

### Task 2: Landing Page (All Sections)
- Create `components/layout/header.tsx` (sticky, logo, CTA)
- Create `components/layout/footer.tsx` (minimal, links)
- Create `components/sections/hero.tsx` (grid bg, headline, CTA)
- Create `components/sections/social-proof-strip.tsx` (grayscale logos)
- Create `components/sections/features.tsx` (3-column grid)
- Create `components/sections/testimonials.tsx` (2-column cards)
- Create `components/sections/pricing.tsx` (single card, glow)
- Create `components/sections/faq.tsx` (accordion)
- Create `components/sections/final-cta.tsx` (closing band)
- Create `components/checkout-modal.tsx` (dialog checkout)
- Compose everything in `app/page.tsx`

### Task 3: Contact Page
- Create `app/contact/page.tsx` with form layout
- Shared header/footer via layout or direct import
- Form fields: Name, Email, Subject, Message, Submit

### Task 4: Image Generation
- Generate hero background
- Generate testimonial images (David, Sarah)
- Generate OG social image
- Wire images into components

---

## 12. Potential Challenges & Mitigations

| Challenge                              | Mitigation                                                      |
| -------------------------------------- | --------------------------------------------------------------- |
| Orange on dark contrast (accessibility)| Test WCAG AA -- #FF4F00 on Zinc-950 passes for large text (3:1). Use white text on orange buttons. |
| Framer Motion bundle size              | Use `LazyMotion` + `domAnimation` feature set for tree-shaking  |
| Modal checkout without Stripe          | Placeholder form with clear "integration-ready" structure       |
| Image generation quality               | Craft specific, detailed prompts; dark/moody tone for cohesion  |
| Mobile sticky header performance       | Use `will-change-transform` and minimal header height           |
| Content-heavy sections on mobile       | Collapse to single column, readable font sizes (min 16px body)  |

---

## 13. Future-Proofing Notes

- **Stripe Integration**: The `checkout-modal.tsx` is structured to accept a Stripe Checkout redirect or embedded form. The data flow is: CTA click -> Modal open -> Form submit -> (future) Stripe session.
- **CMS Migration**: All content lives in `lib/site-data.ts`. Swapping to a headless CMS requires only changing the data source, not the components.
- **Additional Pages**: The layout pattern (shared header/footer) supports adding `/about`, `/blog`, etc. without refactoring.
- **A/B Testing**: CTAs use a shared component, so variant testing requires changes in one place.

---

*Document created: Feb 15, 2026*
*Status: Ready for implementation*
