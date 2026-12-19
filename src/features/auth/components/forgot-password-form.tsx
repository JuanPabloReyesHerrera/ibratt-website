"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from "../schemas/auth.schemas";
import { requestPasswordResetAction } from "../actions/auth.actions";

export function ForgotPasswordForm() {
  // true cuando ya se pidió el link (el mensaje es el mismo exista o no la cuenta)
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  async function onSubmit(data: ForgotPasswordFormData) {
    const result = await requestPasswordResetAction(data.email);
    if (result.error !== null) {
      setError("root", { message: result.error });
      return;
    }
    setSent(true);
  }

  return (
    <Card className="dark w-full bg-black shadow-sm shadow-foreground/20 z-10">
      <CardHeader>
        <CardTitle>Forgot your password?</CardTitle>
        <CardDescription>
          {sent
            ? "If an account exists for that email, you'll receive a reset link in a few minutes."
            : "Enter your email and we'll send you a link to reset your password"}
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        {!sent && (
          <CardContent className="pb-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                autoComplete="email"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
              {errors.root && (
                <p role="alert" className="text-sm text-destructive">
                  {errors.root.message}
                </p>
              )}
            </div>
          </CardContent>
        )}

        <CardFooter className="flex-col gap-2">
          {!sent && (
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Sending link..." : "Send reset link"}
            </Button>
          )}
          <Button variant="link" asChild className="w-full">
            <Link href="/login">Back to login</Link>
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
