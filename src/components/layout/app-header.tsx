import { Menu, Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/use-auth";
import { AppLogo } from "@/pages/sharedComponents/app-logo";
import { getRouteMeta } from "@/routes/app-routes";

type AppHeaderProps = {
  onOpenSidebar: () => void;
};

export function AppHeader({ onOpenSidebar }: AppHeaderProps) {
  const location = useLocation();
  const { logout, user } = useAuth();
  const meta = getRouteMeta(location.pathname);

  const initials = `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="flex min-h-20 items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden"
          onClick={onOpenSidebar}
          aria-label="Abrir menu"
        >
          <Menu className="size-4" />
        </Button>

        <div className="lg:hidden">
          <AppLogo compact />
        </div>

        <div className="hidden min-w-0 flex-1 lg:block">
          <p className="text-sm font-semibold tracking-tight">{meta.title}</p>
          <p className="truncate text-sm text-muted-foreground">{meta.description}</p>
        </div>

        <div className="hidden w-full max-w-sm items-center gap-2 rounded-2xl border border-border bg-card px-3 lg:flex">
          <Search className="size-4 text-muted-foreground" />
          <Input
            className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
            placeholder="Pesquisar clientes, templates ou planos..."
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="ml-auto h-auto rounded-2xl px-2 py-1.5">
              <Avatar size="sm">
                <AvatarFallback>{initials || "PT"}</AvatarFallback>
              </Avatar>
              <span className="hidden text-left sm:block">
                <span className="block text-sm font-medium">
                  {user ? `${user.firstName} ${user.lastName}` : "Personal Trainer"}
                </span>
                <span className="block text-xs text-muted-foreground">{user?.email ?? ""}</span>
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuLabel>Minha conta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/dashboard">Ir para dashboard</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={logout}>Terminar sessão</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
