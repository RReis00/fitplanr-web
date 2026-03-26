import { ClipboardList, Send } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";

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
