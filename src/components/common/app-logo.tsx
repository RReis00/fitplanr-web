import { cn } from "@/lib/utils";

type AppLogoProps = {
  compact?: boolean;
  className?: string;
};

export function AppLogo({ compact = false, className }: AppLogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex size-10 items-center justify-center rounded-2xl bg-primary text-sm font-semibold text-primary-foreground shadow-sm shadow-primary/30">
        FP
      </div>
      {!compact ? (
        <div>
          <p className="text-sm font-semibold tracking-tight">FitPlanr</p>
          <p className="text-xs text-muted-foreground">Trainer SaaS Workspace</p>
        </div>
      ) : null}
    </div>
  );
}
