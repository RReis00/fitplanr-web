import { Layers3, Plus } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/pages/sharedComponents/empty-state";
import { PageHeader } from "@/pages/sharedComponents/page-header";

export function TemplatesPage() {
  return (
    <>
      <PageHeader
        badge="Templates"
        title="Templates de treino"
        description="Base pronta para listagem, filtros por objetivo e criação rápida de modelos reutilizáveis."
        actions={
          <Button asChild size="lg">
            <Link to="/templates/new">
              <Plus />
              Novo template
            </Link>
          </Button>
        }
      />

      <EmptyState
        icon={Layers3}
        title="Estrutura de templates preparada"
        description="Já tens as rotas `/templates`, `/templates/new` e `/templates/:id` ligadas a um layout consistente."
      />
    </>
  );
}
