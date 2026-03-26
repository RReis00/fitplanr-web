import { CalendarDays, LockKeyhole, Share2 } from "lucide-react";
import { useParams } from "react-router-dom";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AppLogo } from "@/pages/sharedComponents/app-logo";

const mockExercises = [
  { name: "Goblet Squat", sets: "4 x 10", note: "Controlo na descida" },
  { name: "Romanian Deadlift", sets: "4 x 8", note: "Foco em cadeia posterior" },
  { name: "Incline Push-Up", sets: "3 x 12", note: "Ritmo constante" },
];

export function SharePlanPage() {
  const { token } = useParams();

  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <div className="flex items-center justify-between rounded-3xl border border-border bg-card/90 px-6 py-5">
          <AppLogo />
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <LockKeyhole className="size-3.5" />
            Link privado
          </div>
        </div>

        <Card className="overflow-hidden">
          <CardHeader className="bg-muted/40 py-8">
            <CardTitle className="text-3xl">Plano partilhado</CardTitle>
            <CardDescription className="max-w-2xl text-sm leading-6">
              Experiência pública base para apresentar planos de treino por token privado.
              Token atual: <span className="font-medium text-foreground">{token}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-8 py-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              {mockExercises.map((exercise) => (
                <div
                  key={exercise.name}
                  className="rounded-2xl border border-border bg-muted/20 px-5 py-4"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="font-medium">{exercise.name}</h2>
                      <p className="text-sm text-muted-foreground">{exercise.note}</p>
                    </div>
                    <div className="inline-flex w-fit rounded-full bg-card px-3 py-1 text-sm font-medium text-foreground">
                      {exercise.sets}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4">
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <CalendarDays className="size-5 text-primary" />
                  <div>
                    <p className="font-medium">Semana 1</p>
                    <p className="text-sm text-muted-foreground">Treino A • Full body</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center gap-3">
                  <Share2 className="size-5 text-primary" />
                  <div>
                    <p className="font-medium">Partilha segura</p>
                    <p className="text-sm text-muted-foreground">
                      Esta página é a base para a experiência pública do cliente.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
