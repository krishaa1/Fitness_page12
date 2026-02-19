import { Clock, Shield, Zap } from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Centralized content for THORNE landing page                       */
/*  Swap this file for CMS data in the future.                        */
/* ------------------------------------------------------------------ */

export const siteConfig = {
  name: "THORNE",
  tagline: "Functional Strength & Longevity",
  url: "https://thorne.fit",
  email: "info@thorne.fit",
  copyright: `THORNE \u00A9 ${new Date().getFullYear()}`,
  socials: {
    instagram: "https://instagram.com/thorne.fit",
    youtube: "https://youtube.com/@thorne.fit",
  },
}

/* ------------------------------------------------------------------ */
/*  Hero                                                              */
/* ------------------------------------------------------------------ */

export const heroContent = {
  headline: "Build a body that performs as good as it looks.",
  subtext:
    "The 12-Week Blueprint: No fluff. Just physics. Optimized for the 45-minute window.",
  cta: "Start Your Transformation",
}

/* ------------------------------------------------------------------ */
/*  Social Proof                                                      */
/* ------------------------------------------------------------------ */

export const socialProofLogos = [
  "Men\u2019s Health",
  "Forbes",
  "Fast Company",
  "GQ",
  "Wired",
]

/* ------------------------------------------------------------------ */
/*  Features                                                          */
/* ------------------------------------------------------------------ */

export const features = [
  {
    icon: Clock,
    title: "The 45-Min Protocol",
    description:
      "High-density sessions built for executives who measure their day in quarters. Every rep, rest period, and superset is pre-calculated to maximize stimulus in minimal time. Walk in. Execute. Walk out stronger.",
  },
  {
    icon: Shield,
    title: "Biomechanical Vault",
    description:
      "50+ HD video tutorials covering joint-by-joint mobility, corrective patterns, and bulletproof warm-ups. Understand why you move before you load. Longevity is the ultimate performance metric.",
  },
  {
    icon: Zap,
    title: "The Fuel Matrix",
    description:
      "Flexible performance nutrition without meal prep anxiety. Macro frameworks that adapt to your schedule, not the other way around. Eat for output \u2014 whether that\u2019s a boardroom or a barbell.",
  },
]

/* ------------------------------------------------------------------ */
/*  Testimonials                                                      */
/* ------------------------------------------------------------------ */

export const testimonials = [
  {
    name: "David Chen",
    age: 38,
    role: "VP of Product, Tech Startup",
    quote:
      "I used to spend 90 minutes in the gym and still felt like I was leaving results on the table. Marcus restructured everything into 45-minute sessions that actually respect biomechanics. In 12 weeks I dropped 14 pounds, added 40 lbs to my deadlift, and my chronic shoulder pain disappeared. This isn\u2019t a workout plan \u2014 it\u2019s an operating system for your body.",
    image: "/images/testimonial-david.jpg",
  },
  {
    name: "Sarah Miller",
    age: 35,
    role: "Corporate Attorney",
    quote:
      "Between 60-hour work weeks and two kids, I had 45 minutes max. Marcus didn\u2019t just make it work \u2014 he made those 45 minutes more effective than my old two-hour sessions ever were. I\u2019ve never felt this strong or this efficient. The Fuel Matrix alone changed how I think about nutrition entirely.",
    image: "/images/testimonial-sarah.jpg",
  },
]

/* ------------------------------------------------------------------ */
/*  Pricing                                                           */
/* ------------------------------------------------------------------ */

export const pricingContent = {
  title: "THE 12-WEEK BLUEPRINT",
  price: 147,
  cta: "Claim Your Blueprint \u2014 $147",
  guarantee: "60-Day Money-Back Guarantee",
  checklist: [
    "Lifetime Access to All Protocols",
    "Mobile Command Center",
    "The Fuel Matrix \u2014 Nutrition Framework",
    "Weekly Video Audits",
    "Biomechanical Vault (50+ Tutorials)",
    "Private Community Access",
  ],
}

/* ------------------------------------------------------------------ */
/*  FAQ                                                               */
/* ------------------------------------------------------------------ */

export const faqItems = [
  {
    question: "I have a packed schedule. Will this actually fit?",
    answer:
      "The entire program is engineered around a 45-minute training window, 3\u20134 days per week. Every session is pre-programmed with exact rest periods, supersets, and movement sequences. You open the app, press play, and execute. No thinking, no wasted time.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "A standard gym membership covers everything. Barbell, dumbbells, a cable machine, and a pull-up bar. No specialty equipment, no bands, no gimmicks. If your gym has the basics, you\u2019re set.",
  },
  {
    question: "I have an injury history. Is this safe?",
    answer:
      "The Biomechanical Vault includes 50+ tutorials specifically designed around joint health and movement integrity. Every exercise has a regression and progression. That said, consult your physician before starting any new program \u2014 Marcus is a coach, not a doctor.",
  },
  {
    question: "Is there a money-back guarantee?",
    answer:
      "Yes. 60-day, no-questions-asked refund. If the program doesn\u2019t deliver measurable results in the first 8 weeks, you get every dollar back. Marcus stakes his reputation on outcomes, not promises.",
  },
]

/* ------------------------------------------------------------------ */
/*  Checkout Modal                                                    */
/* ------------------------------------------------------------------ */

export const checkoutContent = {
  title: "The 12-Week Blueprint",
  subtitle: "by Marcus \u2018The Mechanic\u2019 Thorne",
  price: 147,
  features: [
    "Full 12-Week Training Protocol",
    "Biomechanical Vault (50+ Videos)",
    "The Fuel Matrix Nutrition System",
    "Mobile Command Center Access",
    "Weekly Video Audits",
    "Private Community",
  ],
  guarantee: "60-Day Money-Back Guarantee \u2014 No Questions Asked",
}
