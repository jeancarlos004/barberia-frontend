import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Calendar, Home, Scissors, User } from "lucide-react";

export function BottomNav() {
  const location = useLocation();

  const navItems = [
    { to: "/", icon: Home, label: "Inicio" },
    { to: "/servicios", icon: Scissors, label: "Servicios" },
    { to: "/reservar", icon: Calendar, label: "Reservar" },
    { to: "/mis-turnos", icon: User, label: "Mis turnos" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/60 bg-card/95 backdrop-blur-md sm:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.to;

          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-3 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive && "text-primary")} />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
