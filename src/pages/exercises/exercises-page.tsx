import { Dumbbell, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/pages/sharedComponents/empty-state";
import { PageHeader } from "@/pages/sharedComponents/page-header";

export function ExercisesPage() {
  return (
    <>
      <PageHeader
        badge="Biblioteca"
        title="Exercícios"
        description="Área pronta para catálogo de exercícios, categorias, media, tags e pesquisa."
        actions={
          <Button size="lg">
            <Plus />
            Novo exercício
          </Button>
        }
      />

      <EmptyState
        icon={Dumbbell}
        title="Biblioteca base criada"
        description="A organização do frontend já suporta uma feature isolada para exercícios sem misturar responsabilidades."
      />
    </>
  );
}
