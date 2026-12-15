import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useEffect, useRef, useState } from "react";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { Logo } from "@/components/barber/Logo";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { PremiumInput } from "@/components/ui/PremiumInput";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { Mail, Lock, User, Phone } from "lucide-react";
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
  const { login, register, isLoading } = useAuth();
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [regData, setRegData] = useState({ nombre: "", email: "", telefono: "", password: "" });
  const [activeTab, setActiveTab] = useState("login");
  const googleButtonRef = useRef<HTMLDivElement>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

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
      setIsGoogleLoading(true);
      try {
        const res = await loginWithGoogle(response.credential);
        if (!res.ok) {
          toast.error(res.error);
          return;
        }
        toast.success(`Bienvenido, ${res.user!.nombre}`);
        // Navigate based on user role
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
    <AuthLayout>
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo size="large" />
        </div>
        <PremiumCard variant="glass" className="p-6 sm:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Iniciar sesión</TabsTrigger>
              <TabsTrigger value="registro">Registrarse</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-6">
              <form
                className="space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const res = await login(loginData.email, loginData.password);
                  if (!res.ok) {
                    toast.error(res.error);
                    return;
                  }
                  toast.success(`Bienvenido, ${res.user!.nombre}`);
                  // Navigate based on user role
                  if (res.user!.role === "admin") {
                    navigate({ to: "/admin", replace: true });
                  } else {
                    navigate({ to: "/mis-turnos", replace: true });
                  }
                }}
              >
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
                  {isLoading ? "Entrando…" : "Entrar"}
                </PremiumButton>
              </form>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex-1 border-t border-border/40"></div>
                <span className="text-xs text-muted-foreground">o</span>
                <div className="flex-1 border-t border-border/40"></div>
              </div>

              <div className="w-full" ref={googleButtonRef as any}>
                {isGoogleLoading && (
                  <div className="flex items-center justify-center py-4 text-sm text-muted-foreground">
                    Conectando con Google...
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="registro" className="mt-6">
              <form
                className="space-y-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const res = await register(regData);
                  if (!res.ok) {
                    toast.error(res.error);
                    return;
                  }
                  toast.success("Cuenta creada correctamente");
                  // Navigate to mis-turnos after registration
                  navigate({ to: "/mis-turnos", replace: true });
                }}
              >
                <Field label="Nombre completo">
                  <PremiumInput
                    icon={User}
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
                    icon={Phone}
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
                  {isLoading ? "Creando…" : "Crear cuenta"}
                </PremiumButton>
              </form>
            </TabsContent>
          </Tabs>
        </PremiumCard>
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
