import type { ReactNode } from "react";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  footer: ReactNode;
  children: ReactNode;
};

export function AuthShell({
  eyebrow,
  title,
  description,
  footer,
  children,
}: AuthShellProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden overflow-hidden bg-sidebar px-10 py-12 text-sidebar-foreground lg:flex">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(52,211,153,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(125,211,252,0.14),transparent_35%)]" />
        <div className="relative flex max-w-lg flex-col justify-between">
          <div className="space-y-6">
            <span className="inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-sidebar-foreground/80">
              {eyebrow}
            </span>
            <div className="space-y-3">
              <h1 className="text-5xl font-semibold tracking-tight">
                Operações de treino com a clareza de um SaaS moderno.
              </h1>
              <p className="text-base leading-7 text-sidebar-foreground/72">
                A base do FitPlanr já fica pronta para gestão de clientes,
                templates, planos e partilha segura por link privado.
              </p>
            </div>
          </div>
          <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <p className="text-sm font-medium">Nesta fase já tens:</p>
            <ul className="grid gap-2 text-sm text-sidebar-foreground/72">
              <li>
                Router completo com rotas públicas, privadas e página partilhada
              </li>
              <li>
                Layout autenticado com sidebar responsiva e header reutilizável
              </li>
              <li>
                Auth context, protected routes e `api client` centralizado
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-xl space-y-8">
          <div className="space-y-3">
            <span className="inline-flex rounded-full border border-border bg-card px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {eyebrow}
            </span>
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
              <p className="text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </div>
          </div>

          {children}

          <div className="text-sm text-muted-foreground">{footer}</div>
        </div>
      </section>
    </div>
  );
}
