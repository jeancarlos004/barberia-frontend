import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useCallback, useEffect, useRef } from "react";

import { Logo } from "@/components/barber/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { crearTurno } from "@/lib/barber-store";
import { loginWithGoogle } from "@/lib/barber-store";

// Declarar tipo global para Google callback
declare global {
  interface Window {
    handleGoogleCallback: (response: google.credential.GoogleCredentialResponse) => Promise<void>;
  }
}

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Ingresar o registrarse — Barberia YESIT" },
      { name: "description", content: "Accede a tu cuenta para reservar y gestionar tus turnos en Barberia YESIT." },
      { property: "og:title", content: "Ingresar o registrarse — Barberia YESIT" },
      { property: "og:description", content: "Inicia sesión o crea tu cuenta para reservar turnos." },
    ],
  }),
  component: Auth,
});

function Auth() {
  const navigate = useNavigate();
  const { login, register, isLoading, user } = useAuth();
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({ nombre: "", email: "", telefono: "", password: "" });
  const [activeTab, setActiveTab] = useState("login");
  const googleButtonRef = useRef<HTMLDivElement>(null);

  // Cargar Google Identity Services
  useEffect(() => {
    const loadGoogleScript = () => {
      // Solo cargar si no está ya cargado
      if ((window as any).google && (window as any).google.accounts) {
        return;
      }

      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = () => {
        console.log("Google Identity Services cargado");
      };
      document.body.appendChild(script);
    };

    loadGoogleScript();

    // Exponer callback globalmente para Google
    (window as any).handleGoogleCallback = async (response: google.credential.GoogleCredentialResponse) => {
      try {
        const res = await loginWithGoogle(response.credential);
        if (!res.ok) {
          toast.error(res.error);
          return;
        }
        toast.success(`Bienvenido, ${res.user!.nombre}`);
        // Check for pending reservation
        await handlePendingReservation();
        // Navigate based on user role if no pending reservation
        if (res.user!.role === "admin") {
          navigate({ to: "/admin", replace: true });
        } else {
          navigate({ to: "/mis-turnos", replace: true });
        }
      } catch (err) {
        toast.error("Error al iniciar sesión con Google");
      }
    };

    return () => {
      // No eliminar nada para mantener persistencia
    };
  }, [navigate, handlePendingReservation]);

  // Función para restaurar reserva pendiente después de login/registro exitoso
  const handlePendingReservation = useCallback(async () => {
    const pendingReservation = sessionStorage.getItem("pendingReservation");
    if (!pendingReservation) return;

    try {
      const { servicio, fecha, hora } = JSON.parse(pendingReservation);
      await crearTurno({ servicio, fecha, hora });
      toast.success("¡Turno reservado!");
      sessionStorage.removeItem("pendingReservation");
      navigate({ to: "/mis-turnos" });
    } catch (err) {
      toast.error("No se pudo completar la reserva automáticamente. Por favor, inténtalo nuevamente.");
      sessionStorage.removeItem("pendingReservation");
    }
  }, [crearTurno, navigate]);

  // Renderizar botón de Google cuando el script esté cargado
  useEffect(() => {
    const initializeGoogle = () => {
      if (!(window as any).google || !(window as any).google.accounts) {
        return;
      }

      // Inicializar Google Identity Services
      (window as any).google.accounts.id.initialize({
        client_id: import.meta.env['VITE_GOOGLE_CLIENT_ID'],
        callback: (window as any).handleGoogleCallback,
        auto_select: false,
        ux_mode: "popup",
      });
    };

    const renderGoogleButton = () => {
      if (!(window as any).google || !(window as any).google.accounts || !googleButtonRef.current) {
        return;
      }

      // Limpiar contenido previo
      googleButtonRef.current.innerHTML = "";

      // Renderizar botón
      (window as any).google.accounts.id.renderButton(googleButtonRef.current, {
        type: "standard",
        shape: "rectangular",
        theme: "outline",
        text: "signin_with",
        size: "large",
        logo_alignment: "left",
        width: googleButtonRef.current.offsetWidth || 300,
      });
    };

    // Intentar inicializar y renderizar inmediatamente
    initializeGoogle();
    renderGoogleButton();

    // Si Google no está listo, intentar varias veces
    let attempts = 0;
    const maxAttempts = 10;
    const interval = setInterval(() => {
      attempts++;
      if ((window as any).google && (window as any).google.accounts) {
        clearInterval(interval);
        initializeGoogle();
        renderGoogleButton();
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
      }
    }, 100);

    // Renderizar también cuando cambie el tamaño de la ventana
    const handleResize = () => {
      renderGoogleButton();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, [activeTab]); // Re-renderizar cuando cambie el tab

  const goHome = (role: string) =>
    navigate({ to: role === "admin" ? "/admin" : "/mis-turnos", replace: true });

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-3 py-8 sm:px-4 sm:py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="surface-elite rounded-xl p-4 sm:rounded-2xl sm:p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Iniciar sesión</TabsTrigger>
              <TabsTrigger value="registro">Registrarse</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-6">
              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const res = await login(loginData.email, loginData.password);
                  if (!res.ok) {
                    toast.error(res.error);
                    return;
                  }
                  toast.success(`Bienvenido, ${res.user!.nombre}`);
                  // Check for pending reservation
                  await handlePendingReservation();
                  // Navigate based on user role if no pending reservation
                  if (res.user!.role === "admin") {
                    navigate({ to: "/admin", replace: true });
                  } else {
                    navigate({ to: "/mis-turnos", replace: true });
                  }
                }}
              >
                <Field label="Correo">
                  <Input
                    type="email"
                    required
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  />
                </Field>
                <Field label="Contraseña">
                  <Input
                    type="password"
                    required
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  />
                </Field>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Entrando…" : "Entrar"}
                </Button>
              </form>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex-1 border-t border-border/60"></div>
                <span className="text-xs text-muted-foreground">o</span>
                <div className="flex-1 border-t border-border/60"></div>
              </div>

              <div className="w-full" ref={googleButtonRef as any}></div>
            </TabsContent>

            <TabsContent value="registro" className="mt-6">
              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const res = await register(regData);
                  if (!res.ok) {
                    toast.error(res.error);
                    return;
                  }
                  toast.success("Cuenta creada correctamente");
                  // Check for pending reservation
                  await handlePendingReservation();
                  // Navigate to mis-turnos after registration if no pending reservation
                  navigate({ to: "/mis-turnos", replace: true });
                }}
              >
                <Field label="Nombre completo">
                  <Input
                    required
                    value={regData.nombre}
                    onChange={(e) => setRegData({ ...regData, nombre: e.target.value })}
                  />
                </Field>
                <Field label="Correo">
                  <Input
                    type="email"
                    required
                    value={regData.email}
                    onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                  />
                </Field>
                <Field label="Teléfono">
                  <Input
                    required
                    value={regData.telefono}
                    onChange={(e) => setRegData({ ...regData, telefono: e.target.value })}
                  />
                </Field>
                <Field label="Contraseña">
                  <Input
                    type="password"
                    required
                    minLength={8}
                    value={regData.password}
                    onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                  />
                </Field>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Creando…" : "Crear cuenta"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
