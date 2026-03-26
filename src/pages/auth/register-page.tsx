import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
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
  registerFormSchema,
  type RegisterFormValues,
} from "@/features/auth/auth-schemas";
import { useAuth } from "@/features/auth/use-auth";

export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [submitError, setSubmitError] = useState<string | undefined>();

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
      const result = await register({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
        timezone,
      });

      toast.success(result.message);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      const hasFieldErrors = applyApiFormErrors(error, form.setError);
      const message = getApiErrorMessage(error, "Unable to create your account right now.");

      if (!hasFieldErrors) {
        setSubmitError(message);
      }

      toast.error(message);
    }
  });

  const passwordValue = form.watch("password");
  const passwordChecklist = [
    {
      label: "At least 8 characters",
      valid: passwordValue.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(passwordValue),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(passwordValue),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(passwordValue),
    },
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
              <Label htmlFor="register-confirm-password">Confirm password</Label>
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
              {passwordChecklist.map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm">
                  <CheckCircle2
                    className={item.valid ? "size-4 text-primary" : "size-4 text-muted-foreground"}
                  />
                  <span className={item.valid ? "text-foreground" : "text-muted-foreground"}>
                    {item.label}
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
