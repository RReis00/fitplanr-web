import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AppLogo } from "@/pages/sharedComponents/app-logo";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-xl">
        <CardContent className="space-y-8 py-10">
          <AppLogo />
          <div className="space-y-3">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
              404
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">Página não encontrada</h1>
            <p className="text-sm leading-6 text-muted-foreground">
              A rota pedida não existe nesta fase do frontend do FitPlanr.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/dashboard">
                <Home />
                Dashboard
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/login">
                <ArrowLeft />
                Voltar ao login
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
