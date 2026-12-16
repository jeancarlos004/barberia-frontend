import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useEffect, useRef, useState } from "react";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthLogo } from "@/components/auth/AuthLogo";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { PremiumInput } from "@/components/ui/PremiumInput";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { Mail, Lock, ArrowRight, ArrowLeft } from "lucide-react";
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
      { title: "Ingresar — Barberia YESIT" },
      { name: "description", content: "Accede a tu cuenta para reservar y gestionar tus turnos en Barberia YESIT." },
      { property: "og:title", content: "Ingresar — Barberia YESIT" },
      { property: "og:description", content: "Inicia sesión para reservar turnos." },
    ],
  }),
  component: Auth,
});

function Auth() {
  const navigate = useNavigate();
  const { login, register, isLoading } = useAuth();
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({ nombre: "", email: "", telefono: "", password: "" });
  const [isLoginView, setIsLoginView] = useState(true);
  const googleButtonRef = useRef<HTMLDivElement>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Cargar Google Identity Services
  useEffect(() => {
    const loadGoogleScript = () => {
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

    (window as any).handleGoogleCallback = async (response: google.credential.GoogleCredentialResponse) => {
      setIsGoogleLoading(true);
      try {
        const res = await loginWithGoogle(response.credential);
        if (!res.ok) {
          toast.error(res.error);
          return;
        }
        toast.success(`Bienvenido, ${res.user!.nombre}`);
        if (res.user!.role === "admin") {
          navigate({ to: "/admin", replace: true });
        } else {
          navigate({ to: "/mis-turnos", replace: true });
        }
      } catch (err) {
        toast.error("Error al iniciar sesión con Google");
      } finally {
        setIsGoogleLoading(false);
      }
    };

    return () => {
      // No eliminar nada para mantener persistencia
    };
  }, [navigate]);

  // Renderizar botón de Google cuando el script esté cargado
  useEffect(() => {
    const initializeGoogle = () => {
      if (!(window as any).google || !(window as any).google.accounts) {
        return;
      }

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

      googleButtonRef.current.innerHTML = "";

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

    initializeGoogle();
    renderGoogleButton();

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

    const handleResize = () => {
      renderGoogleButton();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, [isLoginView]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await login(loginData.email, loginData.password);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success(`Bienvenido, ${res.user!.nombre}`);
    if (res.user!.role === "admin") {
      navigate({ to: "/admin", replace: true });
    } else {
      navigate({ to: "/mis-turnos", replace: true });
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await register(regData);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("Cuenta creada correctamente");
    navigate({ to: "/mis-turnos", replace: true });
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Logo centrado con nombre debajo */}
        <div className="mb-2 flex-shrink-0">
          <AuthLogo />
        </div>

        {/* Tarjeta del formulario */}
        <div
          className="relative overflow-hidden rounded-2xl border border-primary/40 p-3 sm:p-5 w-full flex-shrink-0"
          style={{
            background: "linear-gradient(180deg, oklch(0.12 0.005 60 / 0.85), oklch(0.08 0.004 60 / 0.95))",
            boxShadow: "0 20px 60px -20px oklch(0 0 0 / 0.8), 0 0 40px oklch(0.75 0.12 85 / 0.15)",
          }}
        >
          {/* Separador decorativo superior */}
          <div className="mb-2 flex items-center justify-center gap-3 pt-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <div className="h-1 w-1 rounded-full bg-primary" />
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          </div>

          {/* Encabezado del formulario */}
          <div className="mb-2 text-center">
            <h2 className="font-display text-lg text-foreground sm:text-xl">
              {isLoginView ? "Iniciar sesión" : "Registrarse"}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {isLoginView
                ? "Accede a tu cuenta y gestiona tus turnos."
                : "Crea tu cuenta y comienza a reservar."}
            </p>
          </div>

          {/* Formulario */}
          {isLoginView ? (
            <form className="space-y-3" onSubmit={handleLoginSubmit}>
              <Field label="Correo electrónico">
                <PremiumInput
                  icon={Mail}
                  type="email"
                  required
                  placeholder="tu@email.com"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                />
              </Field>
              <Field label="Contraseña">
                <PremiumInput
                  icon={Lock}
                  type="password"
                  showPasswordToggle={true}
                  required
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                />
              </Field>
              <PremiumButton
                type="submit"
                className="w-full"
                disabled={isLoading}
                variant="gold"
              >
                {isLoading ? "Entrando..." : "Iniciar sesión"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </PremiumButton>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleRegisterSubmit}>
              <Field label="Nombre completo">
                <PremiumInput
                  icon={Mail}
                  required
                  placeholder="Juan Pérez"
                  value={regData.nombre}
                  onChange={(e) => setRegData({ ...regData, nombre: e.target.value })}
                />
              </Field>
              <Field label="Correo electrónico">
                <PremiumInput
                  icon={Mail}
                  type="email"
                  required
                  placeholder="tu@email.com"
                  value={regData.email}
                  onChange={(e) => setRegData({ ...regData, email: e.target.value })}
                />
              </Field>
              <Field label="Teléfono">
                <PremiumInput
                  icon={Lock}
                  required
                  placeholder="+1 234 567 890"
                  value={regData.telefono}
                  onChange={(e) => setRegData({ ...regData, telefono: e.target.value })}
                />
              </Field>
              <Field label="Contraseña">
                <PremiumInput
                  icon={Lock}
                  type="password"
                  showPasswordToggle={true}
                  required
                  minLength={8}
                  placeholder="Mínimo 8 caracteres"
                  value={regData.password}
                  onChange={(e) => setRegData({ ...regData, password: e.target.value })}
                />
              </Field>
              <PremiumButton
                type="submit"
                className="w-full"
                disabled={isLoading}
                variant="gold"
              >
                {isLoading ? "Creando..." : "Crear cuenta"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </PremiumButton>
            </form>
          )}

          {/* Separador elegante */}
          <div className="my-2 flex items-center gap-4">
            <div className="flex-1 border-t border-primary/30"></div>
            <span className="text-xs text-muted-foreground">o continúa con</span>
            <div className="flex-1 border-t border-primary/30"></div>
          </div>

          {/* Botón de Google */}
          <div className="w-full" ref={googleButtonRef as any}>
            {isGoogleLoading && (
              <div className="flex items-center justify-center py-2 text-sm text-muted-foreground">
                Conectando con Google...
              </div>
            )}
          </div>

          {/* Separador decorativo inferior */}
          <div className="mt-2 flex items-center justify-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            <div className="h-1 w-1 rounded-full bg-primary" />
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          </div>

          {/* Enlace a registro / login */}
          <div className="mt-2 text-center text-xs">
            {isLoginView ? (
              <>
                ¿No tienes una cuenta?{" "}
                <button
                  type="button"
                  onClick={() => setIsLoginView(false)}
                  className="font-semibold text-primary hover:underline"
                >
                  Regístrate
                </button>
              </>
            ) : (
              <>
                ¿Ya tienes una cuenta?{" "}
                <button
                  type="button"
                  onClick={() => setIsLoginView(true)}
                  className="font-semibold text-primary hover:underline"
                >
                  Inicia sesión
                </button>
              </>
            )}
          </div>
        </div>

        {/* Botón volver al inicio */}
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="mt-2 flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground flex-shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </button>
      </div>
    </AuthLayout>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-foreground/90">{label}</Label>
      {children}
    </div>
  );
}
