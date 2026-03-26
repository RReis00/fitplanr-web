import { FilePlus2 } from "lucide-react";

import { EmptyState } from "@/pages/sharedComponents/empty-state";
import { PageHeader } from "@/pages/sharedComponents/page-header";

export function TemplateNewPage() {
  return (
    <>
      <PageHeader
        badge="Templates"
        title="Novo template"
        description="Página base pronta para o futuro builder de treino com blocos e exercícios."
      />

      <EmptyState
        icon={FilePlus2}
        title="Formulário de criação por implementar"
        description="A rota já existe e está pronta para receber validação, builder visual e submissão à API."
      />
    </>
  );
}
