import { IMAGES } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { formatPrecio } from "@/lib/barber-store";
import { Crown, Scissors } from "lucide-react";
import { type Service } from "@/lib/barber-store";

interface ServiceCardProps {
  service: Service;
  onClick?: () => void;
  className?: string;
}

export function ServiceCard({ service, onClick, className }: ServiceCardProps) {
  // Mapear servicio a imagen correspondiente
  const getImage = (nombre: string) => {
    const lowerName = nombre.toLowerCase();
    if (lowerName.includes("ceja")) {
      return IMAGES.services.cejas;
    }
    if (lowerName.includes("corte") && lowerName.includes("barba")) {
      return IMAGES.services.corteBarba;
    }
    if (lowerName.includes("barba")) {
      return IMAGES.services.corteBarba;
    }
    if (lowerName.includes("premium")) {
      return IMAGES.services.corteBarba;
    }
    return IMAGES.services.corteClasico;
  };

  const Icon = service.icono === "crown" ? Crown : Scissors;

  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border/60 transition-all duration-300 hover:border-primary/60 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
        className
      )}
      aria-label={`Reservar ${service.nombre} - ${formatPrecio(service.precio)}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <img
          src={getImage(service.nombre)}
          alt={service.nombre}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
            <span className="text-xs text-muted-foreground">{service.duracion} min</span>
          </div>
          <h3 className="font-display text-lg text-foreground">{service.nombre}</h3>
          <p className="mt-1 text-sm font-semibold text-primary">{formatPrecio(service.precio)}</p>
        </div>
      </div>
    </button>
  );
}
