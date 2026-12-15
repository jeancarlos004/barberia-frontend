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
      overlayColor="oklch(0 0 0 / 0.7)"
      className={cn("min-h-screen flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12", className)}
    >
      {children}
    </BackgroundImage>
  );
}
