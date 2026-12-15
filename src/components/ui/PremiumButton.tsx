import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GRADIENTS, SHADOWS, TRANSITIONS } from "@/lib/design-system";

interface PremiumButtonProps extends ButtonProps {
  variant?: "gold" | "default";
}

export function PremiumButton({ variant = "gold", className, ...props }: PremiumButtonProps) {
  if (variant === "gold") {
    return (
      <Button
        className={cn(
          "relative overflow-hidden border-0 bg-gradient-to-r text-foreground transition-all duration-300 hover:scale-105 hover:shadow-glow active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          className
        )}
        style={{
          background: GRADIENTS.goldButton,
          boxShadow: SHADOWS.gold,
          transition: TRANSITIONS.default,
        }}
        {...props}
      />
    );
  }

  return <Button className={cn(className, "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2")} {...props} />;
}
