"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { features } from "@/lib/site-data"
import { Card, CardContent } from "@/components/ui/card"
import { CTAButton } from "@/components/cta-button"
import { CheckoutModal } from "@/components/checkout-modal"

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export function FeaturesSection() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section id="method" className="py-24 lg:py-32" aria-labelledby="features-heading">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <span className="font-mono text-sm uppercase tracking-widest text-primary">
              The Method
            </span>
            <h2
              id="features-heading"
              className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              {"The Mechanic\u2019s Method"}
            </h2>
            <p className="max-w-2xl text-pretty text-muted-foreground">
              Three pillars engineered for professionals who demand results without wasting time.
            </p>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-16 grid gap-6 md:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <motion.div key={feature.title} variants={fadeUp}>
                  <Card className="h-full border-border bg-card transition-colors hover:border-primary/30">
                    <CardContent className="flex flex-col gap-4 p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold tracking-tight text-foreground">
                        {feature.title}
                      </h3>
                      <p className="leading-relaxed text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          {/* CTA after features */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 flex justify-center"
          >
            <CTAButton
              onClick={() => setModalOpen(true)}
              ariaLabel="Unlock the Method"
            >
              Unlock the Method
            </CTAButton>
          </motion.div>
        </div>
      </section>

      <CheckoutModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
