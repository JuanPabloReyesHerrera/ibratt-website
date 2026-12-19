"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@/components/ui";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type SignupFormData } from "@/features/auth/schemas/auth.schemas";
import { signupFormSchema } from "@/features/auth/schemas/signup-form.schema";
import PhoneInput from "react-phone-number-input";
import { signupAction } from "../actions/auth.actions";
import { safeNextPath } from "../core/redirect";
import { GoogleAuthButton } from "./google-auth-button";

type SignUpFormProps = {
  // Si se pasa, el formulario no navega: el contenedor decide qué hacer (checkout)
  onSuccess?: () => void;
  // Ruta interna a la que se vuelve después del registro (?next=)
  next?: string;
};

export function SignUpForm({ onSuccess, next }: SignUpFormProps) {
  const router = useRouter();
  const nextPath = safeNextPath(next);
  // Email al que se envió la confirmación (cuando Supabase la exige)
  const [confirmationSentTo, setConfirmationSentTo] = useState<string | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupFormSchema),
  });

  async function onSubmit(data: SignupFormData) {
    const result = await signupAction(data, nextPath);
    if (result.error !== null) {
      setError("root", { message: result.error });
      return;
    }

    // Sin sesión todavía: hay que confirmar el email antes de entrar
    if (result.data.needsEmailConfirmation) {
      setConfirmationSentTo(data.email);
      return;
    }

    if (onSuccess) {
      onSuccess();
      return;
    }
    router.replace(nextPath);
    router.refresh();
  }

  if (confirmationSentTo) {
    return (
      <Card className="dark w-full bg-black z-10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MailCheck className="size-5 text-amber-400" />
            Check your email
          </CardTitle>
          <CardDescription>
            We sent a confirmation link to{" "}
            <span className="text-foreground">{confirmationSentTo}</span>. Open
            it to activate your account.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button variant="link" asChild className="px-0">
            <Link href="/login">Back to login</Link>
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="dark w-full bg-black z-10">
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your details below to create your account
        </CardDescription>
        <CardAction>
          <Button variant="link" asChild>
            <Link
              href={
                nextPath === "/"
                  ? "/login"
                  : `/login?next=${encodeURIComponent(nextPath)}`
              }
            >
              Sign In
            </Link>
          </Button>
        </CardAction>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent>
          <div className="flex flex-col gap-6 mb-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Juan Esteban"
                autoComplete="name"
                required
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="esteban@gmail.com"
                autoComplete="email"
                required
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <Controller
                name="phone"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <PhoneInput
                    id="phone"
                    international
                    defaultCountry="CO"
                    value={value}
                    onChange={onChange}
                    inputComponent={Input}
                    className="flex"
                  />
                )}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                required
                {...register("password")}
              />
              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className="text-sm text-destructive">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {errors.root && (
              <p role="alert" className="text-sm text-destructive">
                {errors.root.message}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
          <GoogleAuthButton label="Sign up with Google" next={nextPath} />
        </CardFooter>
      </form>
    </Card>
  );
}
