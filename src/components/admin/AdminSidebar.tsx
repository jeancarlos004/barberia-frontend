import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface SidebarItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface AdminSidebarProps {
  items: SidebarItem[];
  activeSection: string;
  onSectionChange: (section: string) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ items, activeSection, onSectionChange, isMobile = false, onClose }: AdminSidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-sidebar-border bg-sidebar",
        isMobile ? "w-full" : "hidden md:flex w-60 sticky top-0 h-screen shrink-0 px-3 py-5"
      )}
    >
      {!isMobile && (
        <div className="px-2 mb-8">
          <Link to="/" onClick={onClose}>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-primary/40 bg-[oklch(0.95_0_0)] p-1">
                <img
                  src="/Logo-Barberia.png"
                  alt="Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="leading-none">
                <span className="block text-[0.5rem] tracking-[0.3em] text-muted-foreground">BARBERIA</span>
                <span className="block font-display text-xl tracking-[0.15em] text-gold">YESIT</span>
              </span>
            </div>
          </Link>
        </div>
      )}
      <nav className="flex flex-1 flex-col gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                onSectionChange(item.id);
                onClose?.();
              }}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="mt-auto pt-4 border-t border-sidebar-border">
        <Link
          to="/auth"
          onClick={() => {
            // Logout logic should be handled in parent
            onClose?.();
          }}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-destructive transition-colors"
        >
          Cerrar sesión
        </Link>
      </div>
    </aside>
  );
}
