import { Link } from "@tanstack/react-router";

import logoImage from "@/assets/Logo-Barberia.png";

export function Logo({ className = "", size = "default" }: { className?: string; size?: "default" | "large" }) {
  const sizeClasses = size === "large" ? "h-16 w-16" : "h-12 w-12";
  const textSize = size === "large" ? "text-3xl" : "text-2xl";
  const labelSize = size === "large" ? "text-[0.75rem]" : "text-[0.65rem]";

  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`}>
      <span
        className={`flex ${sizeClasses} items-center justify-center overflow-hidden rounded-full border-2 border-primary/40 bg-[oklch(0.95_0_0)] p-1 transition-all duration-300 group-hover:border-primary/80 group-hover:shadow-glow`}
        style={{
          boxShadow: "0 0 30px oklch(0.75 0.12 85 / 0.4)",
        }}
      >
        <img
          src={logoImage}
          alt="Logo Barberia YESIT"
          width={size === "large" ? 64 : 48}
          height={size === "large" ? 64 : 48}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="leading-none">
        <span className={`block ${labelSize} tracking-[0.3em] text-muted-foreground`}>BARBERIA</span>
        <span className={`block font-display ${textSize} tracking-[0.15em] text-gold`}>YESIT</span>
      </span>
    </Link>
  );
}
