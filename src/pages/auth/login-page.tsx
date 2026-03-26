import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { applyFormApiErrors, getFormErrorMessage } from "@/pages/auth/auth-form-utils";
import { loginFormSchema, type LoginFormValues } from "@/pages/auth/auth-form-schemas";
import { AuthShell } from "@/pages/auth/components/auth-shell";
import { FieldError } from "@/pages/sharedComponents/field-error";
import { FormAlert } from "@/pages/sharedComponents/form-alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/features/auth/use-auth";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [submitError, setSubmitError] = useState<string>();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
  });

  const redirectTo =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || "/dashboard";

  const handleSubmit = form.handleSubmit(async (values) => {
    setSubmitError(undefined);

    try {
      await login(values);
      toast.success("Sessao iniciada com sucesso.");
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const hasFieldErrors = applyFormApiErrors(error, form.setError);
      const message = getFormErrorMessage(error, "Nao foi possivel iniciar sessao.");

      if (!hasFieldErrors) {
        setSubmitError(message);
      }

      toast.error(message);
    }
  });

  return (
    <AuthShell
      eyebrow="Login"
      title="Entrar no FitPlanr"
      description="Acede ao teu workspace para gerir clientes, templates e planos de treino."
      footer={
        <>
          Ainda nao tens conta?{" "}
          <Link className="font-medium text-primary hover:underline" to="/register">
            Criar conta
          </Link>
        </>
      }
    >
      <Card className="bg-card/90 shadow-sm">
        <CardHeader>
          <CardTitle>Autenticacao</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="grid gap-5"
            onSubmit={handleSubmit}
            onChangeCapture={() => {
              if (submitError) {
                setSubmitError(undefined);
              }
            }}
          >
            <FormAlert message={submitError} />

            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="coach@fitplanr.com"
                aria-invalid={Boolean(form.formState.errors.email)}
                {...form.register("email")}
              />
              <FieldError message={form.formState.errors.email?.message} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="A tua password"
                aria-invalid={Boolean(form.formState.errors.password)}
                {...form.register("password")}
              />
              <FieldError message={form.formState.errors.password?.message} />
            </div>

            <Button className="w-full" size="lg" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? <LoaderCircle className="animate-spin" /> : null}
              Entrar
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
