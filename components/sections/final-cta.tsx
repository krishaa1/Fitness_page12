"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CTAButton } from "@/components/cta-button"
import { CheckoutModal } from "@/components/checkout-modal"

export function FinalCTASection() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section className="relative overflow-hidden py-24 lg:py-32" aria-label="Call to action">
        {/* Subtle gradient accent */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(19_100%_50%/0.06),transparent_60%)]" />

        <div className="relative mx-auto max-w-6xl px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <span className="font-mono text-sm uppercase tracking-widest text-primary">
              Ready?
            </span>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Build the Body. Own the Blueprint.
            </h2>
            <p className="max-w-xl text-pretty text-lg text-muted-foreground">
              Join hundreds of professionals who traded wasted hours for measurable results. Your 12-week transformation starts now.
            </p>
            <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row">
              <CTAButton
                onClick={() => setModalOpen(true)}
                className="px-10 py-6 text-base"
                ariaLabel="Claim your Blueprint for $147"
              >
                {"Claim Your Blueprint \u2014 $147"}
              </CTAButton>
            </div>
            <p className="text-sm text-muted-foreground">
              {"One-time payment \u00B7 Lifetime access \u00B7 60-day guarantee"}
            </p>
          </motion.div>
        </div>
      </section>

      <CheckoutModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
