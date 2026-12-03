"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { AlertCircle, Loader2, MailCheck } from "lucide-react";
import { Field, useIsClient } from "@/components/forms";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/misc";
import { authClient } from "@/lib/auth-client";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const hydrated = useIsClient();

  const submit = () =>
    startTransition(async () => {
      setError(null);
      const { error } = await authClient.requestPasswordReset({ email, redirectTo: "/reset-password" });
      if (error) {
        setError(error.message ?? "We couldn't send the reset link. Please try again.");
        return;
      }
      // Same message whether or not the account exists, so emails can't be probed.
      setSentTo(email);
    });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Forgot your password?</CardTitle>
        <CardDescription>Enter your account email and we&apos;ll send you a link to choose a new one.</CardDescription>
      </CardHeader>
      <CardContent>
        {sentTo ? (
          <Alert>
            <MailCheck aria-hidden />
            <AlertDescription>
              If an account exists for <strong>{sentTo}</strong>, a reset link is on its way. It works for 1 hour.
              {process.env.NODE_ENV !== "production" && (
                <span className="mt-1 block text-xs text-muted-foreground">
                  Local development: the link is printed in the terminal running <code>npm run dev</code>.
                </span>
              )}
            </AlertDescription>
          </Alert>
        ) : (
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <Field label="Email" htmlFor="email">
              <Input
                id="email"
                type="email"
                autoComplete="email"
                autoFocus
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            {error && (
              <Alert variant="destructive">
                <AlertCircle aria-hidden />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" size="lg" disabled={pending || !hydrated}>
              {pending && <Loader2 className="animate-spin" aria-hidden />}
              Send reset link
            </Button>
          </form>
        )}
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        Remembered it?&nbsp;
        <Link href="/sign-in" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      </CardFooter>
    </Card>
  );
}
