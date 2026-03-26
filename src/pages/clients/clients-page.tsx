import { Plus, Users } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";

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
