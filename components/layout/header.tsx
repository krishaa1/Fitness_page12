"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { siteConfig } from "@/lib/site-data"
import { CTAButton } from "@/components/cta-button"
import { CheckoutModal } from "@/components/checkout-modal"
import { cn } from "@/lib/utils"

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-border bg-background/80 backdrop-blur-md"
            : "bg-transparent"
        )}
        role="banner"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-6">
          <Link
            href="/"
            className="text-lg font-extrabold uppercase tracking-tight text-foreground"
            aria-label={`${siteConfig.name} home`}
          >
            {siteConfig.name}
          </Link>

          <nav className="flex items-center gap-6" aria-label="Main navigation">
            <Link
              href="/contact"
              className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              Contact
            </Link>
            <CTAButton
              size="sm"
              onClick={() => setModalOpen(true)}
              ariaLabel="Get the Blueprint"
            >
              Get the Blueprint
            </CTAButton>
          </nav>
        </div>
      </header>

      <CheckoutModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
