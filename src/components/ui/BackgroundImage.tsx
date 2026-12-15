import { cn } from "@/lib/utils";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

interface BackgroundImageProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  overlay?: boolean;
  overlayColor?: string;
  children?: ReactNode;
}

export const BackgroundImage = forwardRef<HTMLDivElement, BackgroundImageProps>(
  ({ src, overlay = true, overlayColor = "oklch(0 0 0 / 0.6)", className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("relative min-h-screen w-full bg-background", className)}
        {...props}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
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
