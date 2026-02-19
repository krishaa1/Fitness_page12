"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, ShieldCheck } from "lucide-react"
import { pricingContent } from "@/lib/site-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CTAButton } from "@/components/cta-button"
import { CheckoutModal } from "@/components/checkout-modal"

export function PricingSection() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section
        id="pricing"
        className="py-24 lg:py-32"
        aria-labelledby="pricing-heading"
      >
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
              Invest in Yourself
            </span>
            <h2
              id="pricing-heading"
              className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              One Plan. Complete Access.
            </h2>
          </motion.div>

          {/* Pricing card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-16 max-w-md"
          >
            <Card className="orange-glow border-primary/30 bg-card">
              <CardHeader className="items-center pb-2 text-center">
                <span className="font-mono text-xs uppercase tracking-widest text-primary">
                  Most Popular
                </span>
                <CardTitle className="text-2xl font-extrabold tracking-tight text-foreground">
                  {pricingContent.title}
                </CardTitle>
                <div className="flex items-baseline gap-1 pt-2">
                  <span className="text-5xl font-extrabold tracking-tight text-foreground">
                    ${pricingContent.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    one-time
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-6 pt-4">
                {/* Checklist */}
                <ul className="flex flex-col gap-3" role="list">
                  {pricingContent.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-foreground"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <CTAButton
                  className="w-full py-6 text-base"
                  onClick={() => setModalOpen(true)}
                  ariaLabel={pricingContent.cta}
                >
                  {pricingContent.cta}
                </CTAButton>

                {/* Guarantee */}
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted-foreground">
                    {pricingContent.guarantee}
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <CheckoutModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
