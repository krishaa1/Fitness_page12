"use client"

import { Check, ShieldCheck } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CTAButton } from "@/components/cta-button"
import { checkoutContent } from "@/lib/site-data"

interface CheckoutModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CheckoutModal({ open, onOpenChange }: CheckoutModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-background sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-extrabold tracking-tight text-foreground">
            {checkoutContent.title}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {checkoutContent.subtitle}
          </DialogDescription>
        </DialogHeader>

        {/* Price */}
        <div className="flex items-baseline gap-1 py-2">
          <span className="text-4xl font-extrabold tracking-tight text-primary">
            ${checkoutContent.price}
          </span>
          <span className="text-sm text-muted-foreground">one-time</span>
        </div>

        {/* Feature checklist */}
        <ul className="flex flex-col gap-2.5 border-y border-border py-4" role="list">
          {checkoutContent.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Guarantee */}
        <div className="flex items-center gap-2 rounded-md bg-card px-3 py-2.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-primary" />
          <span className="text-xs text-muted-foreground">
            {checkoutContent.guarantee}
          </span>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            // Placeholder: wire to Stripe Checkout in the future
          }}
          className="flex flex-col gap-4 pt-2"
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="checkout-name">Full Name</Label>
            <Input
              id="checkout-name"
              placeholder="Marcus Thorne"
              required
              autoComplete="name"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="checkout-email">Email</Label>
            <Input
              id="checkout-email"
              type="email"
              placeholder="you@company.com"
              required
              autoComplete="email"
            />
          </div>
          <CTAButton className="w-full" ariaLabel="Proceed to payment">
            Proceed to Payment
          </CTAButton>
          <p className="text-center text-xs text-muted-foreground">
            {"You\u2019ll be redirected to our secure payment processor."}
          </p>
        </form>
      </DialogContent>
    </Dialog>
  )
}
