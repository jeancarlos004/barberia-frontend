import { cn } from "@/lib/utils";
import { formatFecha, formatHora } from "@/lib/barber-store";
import { CalendarDays, Clock, Scissors } from "lucide-react";
import { type Appointment } from "@/lib/barber-store";

interface ReservationCardProps {
  appointment: Appointment;
  serviceName?: string;
  onCancel?: () => void;
  className?: string;
}

export function ReservationCard({ appointment, serviceName, onCancel, className }: ReservationCardProps) {
  return (
    <div
      className={cn(
        "surface-elite rounded-xl p-5 transition-all duration-300 hover:border-primary/40",
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Scissors className="h-4 w-4 text-primary" />
            <h3 className="font-display text-lg">{serviceName || "Servicio"}</h3>
          </div>
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4" /> {formatFecha(appointment.fecha)}
            </p>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" /> {formatHora(appointment.hora)}
            </p>
          </div>
        </div>
      </div>
      {onCancel && (
        <button
          onClick={onCancel}
          className="mt-4 w-full rounded-lg border border-border/60 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-destructive/60 hover:text-destructive"
        >
          Cancelar turno
        </button>
      )}
    </div>
  );
}
