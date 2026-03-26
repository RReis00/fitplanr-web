import { ClipboardList, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/pages/sharedComponents/empty-state";
import { PageHeader } from "@/pages/sharedComponents/page-header";

export function PlansPage() {
  return (
    <>
      <PageHeader
        badge="Planos"
        title="Planos atribuídos"
        description="Página base para controlar estado de publicação, cliente associado e partilha segura."
        actions={
          <Button size="lg">
            <Send />
            Partilhar plano
          </Button>
        }
      />

      <EmptyState
        icon={ClipboardList}
        title="Gestão de planos pronta para evoluir"
        description="Aqui podemos acrescentar listagem, status, ações rápidas e geração de links privados."
      />
    </>
  );
}
