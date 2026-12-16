import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { CalendarDays, Clock, XCircle, Zap, CalendarPlus, Crown } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { BackgroundImage } from "@/components/ui/BackgroundImage";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { EstadoBadge } from "@/components/barber/EstadoBadge";
import { SiteHeader } from "@/components/barber/SiteHeader";
import { BottomNav } from "@/components/user/BottomNav";
import { ReservationCard } from "@/components/user/ReservationCard";
import { ServiceCard } from "@/components/user/ServiceCard";
import { LunchBreakNotification } from "@/components/user/LunchBreakNotification";
import { IMAGES } from "@/lib/design-system";
import {
  ApiError,
  crearTurno,
  formatFecha,
  formatHora,
  formatPrecio,
  invalidateBarber,
  toKey,
  turnoExpress,
  useBarberData,
  useCurrentUser,
} from "@/lib/barber-store";

export const Route = createFileRoute("/mis-turnos")({
  head: () => ({
    meta: [
      { title: "Mis turnos — Barberia YESIT" },
      { name: "description", content: "Consulta, cancela y gestiona tus turnos reservados en Barberia YESIT." },
      { property: "og:title", content: "Mis turnos — Barberia YESIT" },
      { property: "og:description", content: "Tu próximo turno, historial y turno express en un solo lugar." },
    ],
  }),
  component: MisTurnos,
});

function MisTurnos() {
  const user = useCurrentUser();
  const db = useBarberData(user);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [mounted, setMounted] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  // Redirect to auth if not authenticated
  if (!user) {
    navigate({ to: "/auth", replace: true });
    return null;
  }

  const hoy = toKey(new Date());
  const míos = db.appointments.filter((a) => a.userId === user.id);
  const proximos = míos.filter((a) => a.fecha >= hoy && a.estado !== "cancelado" && a.estado !== "completado");
  const historial = míos.filter((a) => !proximos.includes(a)).reverse();
  const servicio = (id: string, nombre?: string) => nombre ?? "Servicio";

  const express = async () => {
    if (!user) {
      toast.error("Debes iniciar sesión para usar turno express");
      navigate({ to: "/auth" });
      return;
    }

    const servicioActivo = db.services.filter((s) => s.activo)[0];
    if (!servicioActivo) {
      toast.error("No hay servicios disponibles");
      return;
    }

    setBusy(true);
    try {
      await turnoExpress(servicioActivo.id);
      await invalidateBarber(queryClient);
      toast.success("¡Turno express reservado!");
      navigate({ to: "/mis-turnos" });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        toast.error("Tu sesión ha expirado. Inicia sesión nuevamente para continuar");
        navigate({ to: "/auth" });
      } else {
        toast.error(err instanceof ApiError ? err.message : "No se pudo reservar el turno express");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-16 sm:pb-0">
      <BackgroundImage
        src={IMAGES.backgrounds.user}
        overlay={true}
        overlayColor="oklch(0 0 0 / 0.85)"
        className="min-h-screen"
      >
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 py-7 sm:py-10">
          {/* Bienvenida personalizada */}
          <div className="mb-8">
            <h1 className="font-display text-3xl sm:text-4xl text-gold">
              Bienvenido, {user.nombre}
            </h1>
            <p className="mt-2 text-muted-foreground">Gestiona tus turnos y servicios en BARBERÍA YESIT</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
            <div className="min-w-0 space-y-6">
              {/* Tarjeta destacada para reservar */}
              <PremiumCard variant="glass" className="overflow-hidden p-0 animate-scale-in">
                <div className="relative h-48 sm:h-56">
                  <img
                    src={IMAGES.banners.booking}
                    alt="Reserva tu turno"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h2 className="font-display text-2xl text-foreground">Reserva tu turno</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Elige servicio, fecha y hora que prefieras</p>
                    <PremiumButton
                      variant="gold"
                      className="mt-4"
                      onClick={() => navigate({ to: "/reservar" })}
                    >
                      <CalendarPlus className="mr-2 h-4 w-4" />
                      Reservar ahora
                    </PremiumButton>
                  </div>
                </div>
              </PremiumCard>

              {/* Notificación de bloqueos próximos */}
              {db.blocks.length > 0 && (
                <PremiumCard variant="glass" className="p-4">
                  <div className="flex items-start gap-3">
                    <XCircle className="size-5 text-warning mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-warning">Bloqueos próximos</h3>
                      <div className="mt-2 space-y-2">
                        {db.blocks.map((b) => (
                          <div key={b.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border border-warning/30 bg-background/50 px-3 py-2 text-sm">
                            <span className="min-w-0 sm:flex-1">{formatFecha(b.fecha)}</span>
                            <span className="text-muted-foreground">
                              {formatHora(b.desde)} - {formatHora(b.hasta)}
                            </span>
                            <span className="col-span-2 text-muted-foreground sm:col-span-1">{b.motivo || "Sin motivo"}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </PremiumCard>
              )}

              {/* Notificación de horario de almuerzo */}
              <LunchBreakNotification />

              {/* Próximos turnos */}
              <div>
                <h2 className="font-display text-xl text-foreground">Próximos turnos</h2>
                <div className="mt-3 space-y-3">
                  {proximos.map((a) => (
                    <ReservationCard
                      key={a.id}
                      appointment={a}
                      serviceName={servicio(a.serviceId, a.servicioNombre)}
                      onCancel={() => {
                        toast.info("Función temporalmente deshabilitada");
                      }}
                    />
                  ))}
                  {proximos.length === 0 && (
                    <PremiumCard variant="glass" className="p-6 text-center">
                      <p className="text-sm text-muted-foreground">
                        No tienes turnos próximos.{" "}
                        <Link to="/reservar" className="text-primary underline">
                          Reserva uno
                        </Link>
                      </p>
                    </PremiumCard>
                  )}
                </div>
              </div>

              {/* Servicios */}
              <div>
                <h2 className="font-display text-xl text-foreground">Nuestros servicios</h2>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {db.services.filter((s) => s.activo).map((service, index) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      onClick={() => navigate({ to: "/reservar" })}
                      className="animate-fade-in"
                      style={{ animationDelay: `${index * 100}ms` }}
                    />
                  ))}
                </div>
              </div>

              {/* Historial de turnos */}
              <div>
                <h2 className="font-display text-xl text-foreground">Historial de turnos</h2>
                <div className="mt-3 space-y-3 sm:hidden">
                  {historial.map((a) => (
                    <PremiumCard key={a.id} variant="glass" className="p-4">
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-medium">{servicio(a.serviceId, a.servicioNombre)}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{formatFecha(a.fecha)} · {formatHora(a.hora)}</p>
                        </div>
                        <EstadoBadge estado={a.estado} />
                      </div>
                    </PremiumCard>
                  ))}
                  {historial.length === 0 && (
                    <PremiumCard variant="glass" className="p-6 text-center">
                      <p className="text-sm text-muted-foreground">Sin historial todavía</p>
                    </PremiumCard>
                  )}
                </div>
                <div className="mt-3 hidden overflow-x-auto rounded-xl border border-border sm:block">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/50 text-left text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3 font-normal">Fecha</th>
                        <th className="px-4 py-3 font-normal">Servicio</th>
                        <th className="px-4 py-3 font-normal">Hora</th>
                        <th className="px-4 py-3 font-normal">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historial.map((a) => (
                        <tr key={a.id} className="border-t border-border/60">
                          <td className="px-4 py-3">{a.fecha}</td>
                          <td className="px-4 py-3">{servicio(a.serviceId, a.servicioNombre)}</td>
                          <td className="px-4 py-3">{formatHora(a.hora)}</td>
                          <td className="px-4 py-3">
                            <EstadoBadge estado={a.estado} />
                          </td>
                        </tr>
                      ))}
                      {historial.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-4 py-6 text-center text-muted-foreground">
                            Sin historial todavía
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Sidebar - Turno Express */}
            <aside className="space-y-6">
              <PremiumCard variant="glass" className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <h2 className="font-display text-lg">Turno express</h2>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Reservamos automáticamente el próximo espacio disponible.
                </p>
                <PremiumButton
                  variant="gold"
                  className="mt-4 w-full"
                  onClick={express}
                  disabled={busy}
                >
                  {busy ? "Buscando…" : "Reservar turno express"}
                </PremiumButton>
                <p className="mt-4 text-xs text-muted-foreground">
                  Servicio: {db.services.filter((s) => s.activo)[0]?.nombre} ·{" "}
                  {formatPrecio(db.services.filter((s) => s.activo)[0]?.precio ?? 0)}
                </p>
              </PremiumCard>
            </aside>
          </div>
        </main>
        <BottomNav />
      </BackgroundImage>
    </div>
  );
}
