type LoadingScreenProps = {
  label?: string;
};

export function LoadingScreen({ label = "A carregar..." }: LoadingScreenProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="flex max-w-sm flex-col items-center gap-4 text-center">
        <div className="size-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground">
            Estamos a preparar a interface base do FitPlanr.
          </p>
        </div>
      </div>
    </div>
  );
}
