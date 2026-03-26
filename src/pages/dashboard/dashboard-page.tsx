import { ArrowUpRight, CalendarRange, ClipboardList, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MetricCard } from "@/pages/sharedComponents/metric-card";
import { PageHeader } from "@/pages/sharedComponents/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const upcomingTasks = [
  "Confirmar onboarding dos novos clientes desta semana",
  "Criar primeiro template de treino full-body",
  "Preparar fluxo de partilha por link privado",
];

const recentHighlights = [
  {
    title: "Clientes ativos",
    description: "Estrutura pronta para listar clientes com progresso, tags e estado.",
  },
  {
    title: "Templates reutilizáveis",
    description: "Base organizada para construir o editor na próxima fase.",
  },
  {
    title: "Rotas protegidas",
    description: "A autenticação já controla o acesso ao workspace autenticado.",
  },
];

export function DashboardPage() {
  return (
    <>
      <PageHeader
        badge="MVP"
        title="Dashboard"
        description="Painel inicial com visão rápida da operação e atalhos para as áreas principais do FitPlanr."
        actions={
          <Button size="lg">
            Novo template
            <ArrowUpRight />
          </Button>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={Users}
          label="Clientes ativos"
          value="24"
          helper="Base visual pronta para evoluir para dados reais."
        />
        <MetricCard
          icon={ClipboardList}
          label="Planos publicados"
          value="12"
          helper="Espaço preparado para gestão de atribuições."
        />
        <MetricCard
          icon={CalendarRange}
          label="Check-ins da semana"
          value="08"
          helper="Ideal para acrescentar métricas e agenda na próxima sprint."
        />
        <MetricCard
          icon={ArrowUpRight}
          label="Links partilhados"
          value="17"
          helper="Rota pública de partilha já configurada."
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Próximos blocos do MVP</CardTitle>
            <CardDescription>
              A base do frontend já está preparada para começar a preencher cada módulo.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {upcomingTasks.map((task) => (
              <div
                key={task}
                className="flex items-center gap-3 rounded-2xl border border-border bg-muted/30 px-4 py-3"
              >
                <span className="size-2 rounded-full bg-primary" />
                <p className="text-sm text-foreground">{task}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Highlights da arquitetura</CardTitle>
            <CardDescription>
              Organização pensada para escalar sem overengineering.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {recentHighlights.map((highlight) => (
              <div key={highlight.title} className="space-y-1 rounded-2xl border border-border px-4 py-4">
                <h3 className="font-medium">{highlight.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{highlight.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </>
  );
}
