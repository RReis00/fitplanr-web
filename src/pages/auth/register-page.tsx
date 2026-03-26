import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { applyFormApiErrors, getFormErrorMessage } from "@/pages/auth/auth-form-utils";
import { registerFormSchema, type RegisterFormValues } from "@/pages/auth/auth-form-schemas";
import { AuthShell } from "@/pages/auth/components/auth-shell";
import { FieldError } from "@/pages/sharedComponents/field-error";
import { FormAlert } from "@/pages/sharedComponents/form-alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/features/auth/use-auth";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [submitError, setSubmitError] = useState<string>();

  const timezone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Lisbon",
    [],
  );

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onBlur",
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setSubmitError(undefined);

    try {
      await register({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
        timezone,
      });

      toast.success("Conta criada com sucesso.");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      const hasFieldErrors = applyFormApiErrors(error, form.setError);
      const message = getFormErrorMessage(error, "Nao foi possivel criar a conta.");

      if (!hasFieldErrors) {
        setSubmitError(message);
      }

      toast.error(message);
    }
  });

  const passwordValue = form.watch("password");
  const passwordRules = [
    { label: "Minimo 8 caracteres", valid: passwordValue.length >= 8 },
    { label: "Uma letra maiuscula", valid: /[A-Z]/.test(passwordValue) },
    { label: "Uma letra minuscula", valid: /[a-z]/.test(passwordValue) },
    { label: "Um numero", valid: /[0-9]/.test(passwordValue) },
  ];

  return (
    <AuthShell
      eyebrow="Register"
      title="Criar conta no FitPlanr"
      description="Regista o teu workspace de personal trainer com uma base preparada para escalar."
      footer={
        <>
          Ja tens conta?{" "}
          <Link className="font-medium text-primary hover:underline" to="/login">
            Iniciar sessao
          </Link>
        </>
      }
    >
      <Card className="bg-card/90 shadow-sm">
        <CardHeader>
          <CardTitle>Novo personal trainer</CardTitle>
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

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="firstName">Primeiro nome</Label>
                <Input
                  id="firstName"
                  aria-invalid={Boolean(form.formState.errors.firstName)}
                  {...form.register("firstName")}
                />
                <FieldError message={form.formState.errors.firstName?.message} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lastName">Apelido</Label>
                <Input
                  id="lastName"
                  aria-invalid={Boolean(form.formState.errors.lastName)}
                  {...form.register("lastName")}
                />
                <FieldError message={form.formState.errors.lastName?.message} />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="register-email">Email</Label>
              <Input
                id="register-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(form.formState.errors.email)}
                {...form.register("email")}
              />
              <FieldError message={form.formState.errors.email?.message} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="register-password">Password</Label>
              <Input
                id="register-password"
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(form.formState.errors.password)}
                {...form.register("password")}
              />
              <FieldError message={form.formState.errors.password?.message} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="register-confirm-password">Confirmar password</Label>
              <Input
                id="register-confirm-password"
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(form.formState.errors.confirmPassword)}
                {...form.register("confirmPassword")}
              />
              <FieldError message={form.formState.errors.confirmPassword?.message} />
            </div>

            <div className="rounded-2xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
              Timezone detetada: <span className="font-medium text-foreground">{timezone}</span>
            </div>

            <div className="grid gap-2 rounded-2xl border border-border bg-card px-4 py-4">
              {passwordRules.map((rule) => (
                <div key={rule.label} className="flex items-center gap-2 text-sm">
                  <CheckCircle2
                    className={rule.valid ? "size-4 text-primary" : "size-4 text-muted-foreground"}
                  />
                  <span className={rule.valid ? "text-foreground" : "text-muted-foreground"}>
                    {rule.label}
                  </span>
                </div>
              ))}
            </div>

            <Button className="w-full" size="lg" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? <LoaderCircle className="animate-spin" /> : null}
              Criar conta
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
