import { Dumbbell, Plus } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";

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
