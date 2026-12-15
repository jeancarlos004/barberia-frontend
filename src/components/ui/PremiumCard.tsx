import { cn } from "@/lib/utils";
import { GRADIENTS, SHADOWS, TRANSITIONS } from "@/lib/design-system";
import { forwardRef, type HTMLAttributes } from "react";

interface PremiumCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "glass" | "elite" | "default";
}

export const PremiumCard = forwardRef<HTMLDivElement, PremiumCardProps>(
  ({ className, variant = "elite", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl border transition-all duration-300",
          variant === "glass" && "border-border/30 backdrop-blur-md",
          variant === "elite" && "border-border/60",
          variant === "default" && "border-border",
          className
        )}
        style={{
          background:
            variant === "glass"
              ? GRADIENTS.glass
              : variant === "elite"
              ? GRADIENTS.elite
              : "var(--color-card)",
          boxShadow: variant === "elite" ? SHADOWS.elite : variant === "glass" ? SHADOWS.card : undefined,
          transition: TRANSITIONS.default,
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

PremiumCard.displayName = "PremiumCard";
