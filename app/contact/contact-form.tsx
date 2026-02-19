"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CTAButton } from "@/components/cta-button"

export function ContactForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        // Placeholder: wire to an API route or service
      }}
      className="mt-12 flex flex-col gap-6 rounded-lg border border-border bg-card p-6 md:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            placeholder="Your name"
            required
            autoComplete="name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@company.com"
            required
            autoComplete="email"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          id="contact-subject"
          placeholder="What is this about?"
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          placeholder="Tell us more..."
          rows={6}
          required
        />
      </div>

      <CTAButton className="w-full sm:w-auto sm:self-end" ariaLabel="Send message">
        Send Message
      </CTAButton>
    </form>
  )
}
