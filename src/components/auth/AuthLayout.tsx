import { BackgroundImage } from "@/components/ui/BackgroundImage";
import { IMAGES } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  variant?: "auth";
  className?: string;
}

export function AuthLayout({ children, variant = "auth", className }: AuthLayoutProps) {
  const background =
    variant === "auth"
      ? window.innerWidth >= 768
        ? IMAGES.backgrounds.authDesktop
        : IMAGES.backgrounds.authMobile
      : IMAGES.backgrounds.authMobile;

  return (
    <BackgroundImage
      src={background}
      overlay={true}
      overlayColor="oklch(0 0 0 / 0.15)"
      mode="cover"
      className={cn("flex items-center justify-center px-4 py-4 sm:px-6 sm:py-6 relative overflow-y-auto", className)}
    >
      {/* Elementos decorativos diagonales en las esquinas */}
      <div className="absolute top-0 left-0 h-32 w-32 border-l-2 border-t-2 border-primary/20 pointer-events-none" />
      <div className="absolute top-0 right-0 h-32 w-32 border-r-2 border-t-2 border-primary/20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-32 w-32 border-l-2 border-b-2 border-primary/20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-32 w-32 border-r-2 border-b-2 border-primary/20 pointer-events-none" />

      {/* Brillos metálicos controlados */}
      <div
        className="absolute top-20 left-10 h-20 w-20 rounded-full blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.12 85 / 0.15) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-20 right-10 h-24 w-24 rounded-full blur-3xl pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.82 0.14 88 / 0.12) 0%, transparent 70%)",
        }}
      />

      <div className="flex items-center justify-center w-full min-h-0 py-4">
        {children}
      </div>
    </BackgroundImage>
  );
}
