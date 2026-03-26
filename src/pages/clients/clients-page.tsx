import { Plus, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/pages/sharedComponents/empty-state";
import { PageHeader } from "@/pages/sharedComponents/page-header";

export function ClientsPage() {
  return (
    <>
      <PageHeader
        badge="Clientes"
        title="Gestão de clientes"
        description="Área preparada para tabela, filtros, detalhe individual e próximos fluxos de onboarding."
        actions={
          <Button size="lg">
            <Plus />
            Novo cliente
          </Button>
        }
      />

      <EmptyState
        icon={Users}
        title="Página base de clientes criada"
        description="O layout já está pronto para receber listagem, pesquisa, filtros, paginação e ações rápidas por cliente."
      />
    </>
  );
}
