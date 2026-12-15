import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Eye, EyeOff, LucideIcon } from "lucide-react";
import { useState } from "react";

interface PremiumInputProps extends InputProps {
  icon?: LucideIcon;
  showPasswordToggle?: boolean;
}

export function PremiumInput({
  icon: Icon,
  showPasswordToggle = false,
  type = "text",
  className,
  ...props
}: PremiumInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <Icon className="h-4 w-4" />
        </div>
      )}
      <Input
        type={showPasswordToggle && showPassword ? "text" : type}
        className={cn(
          "border-border/60 bg-card/50 backdrop-blur-sm transition-colors focus:border-primary/80 focus:ring-primary/30",
          Icon && "pl-10",
          showPasswordToggle && "pr-10",
          className
        )}
        {...props}
      />
      {showPasswordToggle && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
          tabIndex={-1}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}
