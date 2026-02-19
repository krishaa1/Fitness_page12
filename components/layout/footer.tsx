import Link from "next/link"
import { Instagram, Youtube } from "lucide-react"
import { siteConfig } from "@/lib/site-data"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background" role="contentinfo">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row lg:px-6">
        <p className="text-sm text-muted-foreground">{siteConfig.copyright}</p>

        <div className="flex items-center gap-6">
          <Link
            href="/contact"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact
          </Link>
          <span className="text-sm text-muted-foreground">Terms</span>
          <span className="text-sm text-muted-foreground">Privacy</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={siteConfig.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow on Instagram"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a
            href={siteConfig.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Subscribe on YouTube"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Youtube className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
