"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Quote } from "lucide-react"
import { testimonials } from "@/lib/site-data"
import { Card, CardContent } from "@/components/ui/card"

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-y border-border bg-card/30 py-24 lg:py-32"
      aria-labelledby="testimonials-heading"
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
            Transformations
          </span>
          <h2
            id="testimonials-heading"
            className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Real Results from Real Professionals
          </h2>
        </motion.div>

        {/* Testimonial cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-8 md:grid-cols-2"
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={fadeUp}>
              <Card className="h-full border-border bg-card">
                <CardContent className="flex flex-col gap-6 p-6 md:p-8">
                  {/* Image */}
                  <div className="relative h-56 w-full overflow-hidden rounded-lg sm:h-64">
                    <Image
                      src={t.image}
                      alt={`${t.name}, ${t.role} - transformation result`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  {/* Quote */}
                  <div className="flex flex-col gap-4">
                    <Quote className="h-6 w-6 text-primary/40" />
                    <blockquote className="leading-relaxed text-foreground">
                      {`\u201C${t.quote}\u201D`}
                    </blockquote>
                  </div>

                  {/* Attribution */}
                  <div className="mt-auto border-t border-border pt-4">
                    <p className="font-bold text-foreground">
                      {t.name}, {t.age}
                    </p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
