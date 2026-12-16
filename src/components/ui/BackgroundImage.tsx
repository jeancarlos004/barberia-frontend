import { cn } from "@/lib/utils";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

interface BackgroundImageProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  overlay?: boolean;
  overlayColor?: string;
  mode?: "cover" | "contain";
  position?: "center" | "top" | "bottom" | "left" | "right";
  children?: ReactNode;
}

export const BackgroundImage = forwardRef<HTMLDivElement, BackgroundImageProps>(
  ({ src, overlay = true, overlayColor = "oklch(0 0 0 / 0.6)", mode = "cover", position = "center", className, children, ...props }, ref) => {
    const positionClass = position === "center" ? "bg-center" :
                        position === "top" ? "bg-top" :
                        position === "bottom" ? "bg-bottom" :
                        position === "left" ? "bg-left" :
                        position === "right" ? "bg-right" : "bg-center";

    return (
      <div
        ref={ref}
        className={cn("relative min-h-dvh w-full bg-black", className)}
        {...props}
      >
        {/* Background image */}
        <div
          className={cn(
            "absolute inset-0 bg-no-repeat",
            mode === "cover" ? `bg-cover ${positionClass}` : `bg-contain ${positionClass}`
          )}
          style={{
            backgroundImage: `url(${src})`,
          }}
        />
        {/* Overlay for readability */}
        {overlay && (
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: overlayColor,
            }}
          />
        )}
        {/* Content */}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

BackgroundImage.displayName = "BackgroundImage";
