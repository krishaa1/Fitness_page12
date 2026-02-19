"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface CTAButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  size?: "default" | "sm" | "lg"
  variant?: "solid" | "outline"
  ariaLabel?: string
}

export function CTAButton({
  children,
  onClick,
  className,
  size = "lg",
  variant = "solid",
  ariaLabel,
}: CTAButtonProps) {
  if (variant === "outline") {
    return (
      <Button
        onClick={onClick}
        size={size}
        variant="outline"
        aria-label={ariaLabel}
        className={cn(
          "border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold tracking-tight transition-all duration-300",
          className
        )}
      >
        {children}
      </Button>
    )
  }

  return (
    <Button
      onClick={onClick}
      size={size}
      aria-label={ariaLabel}
      className={cn(
        "bg-primary text-primary-foreground hover:bg-primary/90 font-bold tracking-tight transition-all duration-300 hover:shadow-[0_0_24px_hsl(19_100%_50%/0.4)]",
        className
      )}
    >
      {children}
    </Button>
  )
}
