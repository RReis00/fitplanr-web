import { NavLink } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AppLogo } from "@/pages/sharedComponents/app-logo";
import { navigationItems } from "@/routes/app-routes";

type AppSidebarProps = {
  onNavigate?: () => void;
};

export function AppSidebar({ onNavigate }: AppSidebarProps) {
  return (
    <aside className="flex h-full w-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="border-b border-sidebar-border px-5 py-5">
        <AppLogo />
      </div>

      <div className="flex-1 px-3 py-4">
        <nav className="space-y-1.5">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition-colors",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-xl border",
                        isActive
                          ? "border-white/15 bg-white/10"
                          : "border-transparent bg-white/5",
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium">{item.label}</span>
                      <span className="block text-xs opacity-70">{item.description}</span>
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-3xl bg-white/6 p-4">
          <p className="text-sm font-medium">MVP frontend ready</p>
          <p className="mt-1 text-xs leading-5 text-sidebar-foreground/70">
            Router, auth guard e layout base prontos para evoluir por módulos.
          </p>
          <Button className="mt-4 w-full" variant="secondary">
            Próxima sprint
          </Button>
        </div>
      </div>
    </aside>
  );
}
