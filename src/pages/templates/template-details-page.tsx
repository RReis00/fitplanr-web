import { FileStack } from "lucide-react";
import { useParams } from "react-router-dom";

import { EmptyState } from "@/pages/sharedComponents/empty-state";
import { PageHeader } from "@/pages/sharedComponents/page-header";

export function TemplateDetailsPage() {
  const { id } = useParams();

  return (
    <>
      <PageHeader
        badge="Templates"
        title={`Template ${id ?? ""}`}
        description="Página base para edição de blocos, exercícios, notas e parâmetros do template."
      />

      <EmptyState
        icon={FileStack}
        title="Detalhe do template preparado"
        description="A rota dinâmica está funcional e pronta para ligar o editor na próxima etapa."
      />
    </>
  );
}
