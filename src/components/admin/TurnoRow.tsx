import { cn } from "@/lib/utils";
import { formatFecha, formatHora } from "@/lib/barber-store";
import { CalendarDays, Clock, Scissors, User } from "lucide-react";
import { EstadoBadge } from "@/components/barber/EstadoBadge";
import { type Appointment } from "@/lib/barber-store";

interface TurnoRowProps {
  appointment: Appointment;
  serviceName?: string;
  className?: string;
}

export function TurnoRow({ appointment, serviceName, className }: TurnoRowProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-4 rounded-lg border border-border/60 bg-card/50 p-4 transition-colors hover:border-primary/40",
        className
      )}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium text-foreground truncate">{appointment.clienteNombre}</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Scissors className="h-3 w-3" />
            <span className="truncate">{serviceName || "Servicio"}</span>
          </div>
          <div className="flex items-center gap-1">
            <CalendarDays className="h-3 w-3" />
            <span>{formatFecha(appointment.fecha)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{formatHora(appointment.hora)}</span>
          </div>
        </div>
      </div>
      <EstadoBadge estado={appointment.estado} />
    </div>
  );
}
