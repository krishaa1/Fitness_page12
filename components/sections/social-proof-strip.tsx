"use client"

import { motion } from "framer-motion"
import { socialProofLogos } from "@/lib/site-data"

export function SocialProofStrip() {
  return (
    <section className="border-y border-border bg-card/50" aria-label="Featured in">
      <div className="mx-auto max-w-6xl px-4 py-8 lg:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            As Seen In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {socialProofLogos.map((logo) => (
              <span
                key={logo}
                className="text-lg font-bold tracking-tight text-muted-foreground/50 transition-colors hover:text-muted-foreground md:text-xl"
              >
                {logo}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
