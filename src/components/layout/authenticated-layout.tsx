import { useState } from "react";
import { Outlet } from "react-router-dom";

import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Sheet, SheetContent } from "@/components/ui/sheet";

export function AuthenticatedLayout() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        <div className="hidden w-80 shrink-0 border-r border-sidebar-border lg:block">
          <AppSidebar />
        </div>

        <Sheet open={isMobileSidebarOpen} onOpenChange={setIsMobileSidebarOpen}>
          <SheetContent side="left" className="w-[320px] bg-sidebar p-0 text-sidebar-foreground">
            <AppSidebar onNavigate={() => setIsMobileSidebarOpen(false)} />
          </SheetContent>
        </Sheet>

        <div className="flex min-h-screen flex-1 flex-col">
          <AppHeader onOpenSidebar={() => setIsMobileSidebarOpen(true)} />
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
