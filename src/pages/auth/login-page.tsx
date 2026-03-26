import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { FieldError } from "@/components/common/field-error";
import { FormAlert } from "@/components/common/form-alert";
import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  applyApiFormErrors,
  getApiErrorMessage,
} from "@/features/auth/auth-errors";
import {
  loginFormSchema,
  type LoginFormValues,
} from "@/features/auth/auth-schemas";
import { useAuth } from "@/features/auth/use-auth";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [submitError, setSubmitError] = useState<string | undefined>();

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
      const result = await login(values);
      toast.success(result.message);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const hasFieldErrors = applyApiFormErrors(error, form.setError);
      const message = getApiErrorMessage(error, "Unable to sign in right now.");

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
          <CardTitle>Authentication</CardTitle>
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
                placeholder="Enter your password"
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
