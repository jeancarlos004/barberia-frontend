import logoImage from "@/assets/Logo-Barberia.png";

export function AuthLogo() {
  return (
    <div className="flex flex-col items-center justify-center animate-fade-in">
      {/* Logo con aro circular dorado */}
      <div className="relative mb-2">
        <div
          className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-primary/60 bg-[oklch(0.95_0_0)] p-1"
          style={{
            boxShadow: "0 0 30px oklch(0.75 0.12 85 / 0.4), inset 0 0 15px oklch(0.75 0.12 85 / 0.15)",
          }}
        >
          <img
            src={logoImage}
            alt="Logo Barberia YESIT"
            width={64}
            height={64}
            className="h-full w-full object-contain"
          />
        </div>
        {/* Aro decorativo externo */}
        <div
          className="absolute inset-0 -m-1 rounded-full border border-primary/20"
          style={{
            boxShadow: "0 0 15px oklch(0.75 0.12 85 / 0.2)",
          }}
        />
      </div>

      {/* Nombre comercial */}
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-3">
          <div className="h-px w-6 bg-gradient-to-r from-transparent to-primary/50" />
          <span className="text-[0.65rem] tracking-[0.35em] text-foreground/90 font-medium">
            BARBERÍA
          </span>
          <div className="h-px w-6 bg-gradient-to-l from-transparent to-primary/50" />
        </div>
        <span className="mt-0.5 font-display text-2xl tracking-[0.18em] text-gold sm:text-3xl">
          YESIT
        </span>
      </div>
    </div>
  );
}
