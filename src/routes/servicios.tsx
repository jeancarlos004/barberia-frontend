import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";

import { SiteHeader } from "@/components/barber/SiteHeader";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { ServiceCard } from "@/components/user/ServiceCard";
import { formatPrecio, useBarberData, useCurrentUser } from "@/lib/barber-store";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios y precios — Barberia YESIT" },
      {
        name: "description",
        content: "Corte clásico, corte + barba, arreglo de barba y corte premium. Consulta duración y precios.",
      },
      { property: "og:title", content: "Servicios y precios — Barberia YESIT" },
      { property: "og:description", content: "Duración y precios de todos los servicios de Barberia YESIT." },
    ],
  }),
  component: Servicios,
});

function Servicios() {
  const user = useCurrentUser();
  const db = useBarberData(user);
  const servicios = db.services.filter((s) => s.activo);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
        <h1 className="font-display text-3xl uppercase sm:text-4xl">Servicios</h1>
        <p className="mt-2 text-muted-foreground">Precios en pesos colombianos.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => (
            <ServiceCard
              key={s.id}
              service={s}
              onClick={() => window.location.href = "/reservar"}
            />
          ))}
          {servicios.length === 0 && (
            <p className="text-muted-foreground col-span-full">No hay servicios activos por el momento.</p>
          )}
        </div>
      </main>
    </div>
  );
}
