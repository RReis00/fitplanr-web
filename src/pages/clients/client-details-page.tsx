import { FileUser, Plus } from "lucide-react";
import { useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/pages/sharedComponents/empty-state";
import { PageHeader } from "@/pages/sharedComponents/page-header";

export function ClientDetailsPage() {
  const { id } = useParams();

  return (
    <>
      <PageHeader
        badge="Cliente"
        title={`Cliente ${id ?? ""}`}
        description="Espaço base para resumo do cliente, métricas, histórico, notas e plano atual."
        actions={
          <Button size="lg">
            <Plus />
            Novo plano
          </Button>
        }
      />

      <EmptyState
        icon={FileUser}
        title="Detalhe individual preparado"
        description="A rota dinâmica já está ligada. Na próxima fase podemos acrescentar tabs, KPIs e timeline do cliente."
      />
    </>
  );
}
