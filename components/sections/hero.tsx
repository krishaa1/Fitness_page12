"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { heroContent } from "@/lib/site-data"
import { CTAButton } from "@/components/cta-button"
import { CheckoutModal } from "@/components/checkout-modal"

export function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section
        id="hero"
        className="relative flex min-h-screen items-center overflow-hidden"
        aria-label="Hero"
      >
        {/* Grid pattern background */}
        <div className="grid-pattern pointer-events-none absolute inset-0" />

        {/* Radial fade from center */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(240_10%_3.9%)_80%)]" />

        {/* Hero background image with overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: "url(/images/hero-bg.jpg)" }}
        />
        <div className="absolute inset-0 bg-background/60" />

        <div className="relative mx-auto max-w-6xl px-4 py-32 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex max-w-3xl flex-col gap-6"
          >
            <span className="font-mono text-sm uppercase tracking-widest text-primary">
              Functional Strength & Longevity
            </span>

            <h1 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              {heroContent.headline}
            </h1>

            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              {heroContent.subtext}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <CTAButton
                onClick={() => setModalOpen(true)}
                className="px-8 py-6 text-base"
                ariaLabel="Start your transformation"
              >
                {heroContent.cta}
              </CTAButton>
              <span className="text-sm text-muted-foreground">
                {"One-time payment \u00B7 60-day guarantee"}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <CheckoutModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
