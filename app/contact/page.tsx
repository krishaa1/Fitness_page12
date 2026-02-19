import type { Metadata } from "next"
import { ContactForm } from "./contact-form"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BackToTop } from "@/components/back-to-top"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Marcus Thorne. Questions about the 12-Week Blueprint, coaching inquiries, or partnership opportunities.",
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen items-center pt-16">
        <div className="mx-auto w-full max-w-2xl px-4 py-24 lg:px-6">
          <div className="flex flex-col gap-3 text-center">
            <span className="font-mono text-sm uppercase tracking-widest text-primary">
              Get in Touch
            </span>
            <h1 className="text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Contact Us
            </h1>
            <p className="text-pretty text-muted-foreground">
              Questions about the Blueprint, coaching inquiries, or partnership
              opportunities? Send us a message.
            </p>
          </div>

          <ContactForm />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
