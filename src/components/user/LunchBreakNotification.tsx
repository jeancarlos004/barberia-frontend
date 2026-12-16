import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface LunchBreakNotificationProps {
  className?: string;
}

export function LunchBreakNotification({ className }: LunchBreakNotificationProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-primary/40 p-4",
        "bg-gradient-to-br from-card to-black/90",
        "animate-fade-in",
        className
      )}
      style={{
        boxShadow: "0 8px 24px -8px oklch(0 0 0 / 0.6), 0 0 20px oklch(0.75 0.12 85 / 0.1)",
      }}
    >
      {/* Icono centrado en el borde superior */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-background border-2 border-primary">
        <Clock className="h-4 w-4 text-primary" />
      </div>

      {/* Separador decorativo superior */}
      <div className="mb-3 flex items-center justify-center gap-2 pt-3">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="h-0.5 w-0.5 rounded-full bg-primary" />
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      {/* Contenido */}
      <div className="text-center">
        <h3 className="font-display text-base text-foreground sm:text-lg">Horario de almuerzo</h3>
        <p className="mt-1 text-lg font-semibold text-primary">12:30 p. m. — 2:00 p. m.</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Durante este horario no se realizan servicios ni se reciben citas.
        </p>
      </div>

      {/* Separador decorativo inferior */}
      <div className="mt-3 flex items-center justify-center gap-2">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="h-0.5 w-0.5 rounded-full bg-primary" />
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>
    </div>
  );
}
