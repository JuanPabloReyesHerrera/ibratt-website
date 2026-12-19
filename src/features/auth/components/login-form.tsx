"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  loginSchema,
  type LoginFormData,
} from "@/features/auth/schemas/auth.schemas";
import { loginAction } from "../actions/auth.actions";
import { safeNextPath } from "../core/redirect";
import { GoogleAuthButton } from "./google-auth-button";

type LoginFormProps = {
  // Si se pasa, el formulario no navega: el contenedor decide qué hacer (checkout)
  onSuccess?: () => void;
  // Ruta interna a la que se vuelve después del login (?next=)
  next?: string;
  // Mensaje inicial, por ejemplo cuando falla el callback de OAuth
  initialError?: string;
};

export function LoginForm({ onSuccess, next, initialError }: LoginFormProps) {
  const router = useRouter();
  const nextPath = safeNextPath(next);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormData) {
    const result = await loginAction(data);
    if (result.error !== null) {
      setError("root", { message: result.error });
      return;
    }

    if (onSuccess) {
      onSuccess();
      return;
    }
    router.replace(nextPath);
    router.refresh();
  }

  const rootError = errors.root?.message ?? initialError;

  return (
    <Card className="dark w-full bg-black z-10">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="link" asChild>
            <Link
              href={
                nextPath === "/"
                  ? "/signup"
                  : `/signup?next=${encodeURIComponent(nextPath)}`
              }
            >
              Sign Up
            </Link>
          </Button>
        </CardAction>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent>
          <div className="flex flex-col gap-6 my-8">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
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
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="/forgot-password"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                {...register("password")}
              />
              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            {rootError && (
              <p role="alert" className="text-sm text-destructive">
                {rootError}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
          <GoogleAuthButton label="Login with Google" next={nextPath} />
        </CardFooter>
      </form>
    </Card>
  );
}
