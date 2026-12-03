"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { Field, useIsClient } from "@/components/forms";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PasswordInput } from "@/components/ui/password-input";
import { Alert, AlertDescription } from "@/components/ui/misc";
import { authClient } from "@/lib/auth-client";

const MIN_LENGTH = 8;

// The emailed link goes through /api/auth/reset-password/<token>, which checks the
// token and redirects here with ?token=… (valid) or ?error=INVALID_TOKEN (used/expired).
const subscribeNoop = () => () => {};
const readQuery = () => window.location.search;

export function ResetPasswordForm() {
  const router = useRouter();
  const search = useSyncExternalStore(subscribeNoop, readQuery, () => "");
  const params = new URLSearchParams(search);
  const token = params.get("token");
  const linkError = params.get("error");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const hydrated = useIsClient();

  const submit = () => {
    if (password.length < MIN_LENGTH) return setError(`Use at least ${MIN_LENGTH} characters.`);
    if (password !== confirm) return setError("The two passwords don't match.");
    startTransition(async () => {
      setError(null);
      const { error } = await authClient.resetPassword({ newPassword: password, token: token! });
      if (error) {
        setError(
          error.code === "INVALID_TOKEN"
            ? "This reset link has expired or was already used. Ask for a new one."
            : (error.message ?? "We couldn't change your password. Please try again."),
        );
        return;
      }
      router.push("/sign-in?reset=1");
    });
  };

  const invalid = hydrated && (!token || linkError);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Choose a new password</CardTitle>
        <CardDescription>You&apos;ll be signed out everywhere else once it&apos;s changed.</CardDescription>
      </CardHeader>
      <CardContent>
        {invalid ? (
          <div className="grid gap-4">
            <Alert variant="destructive">
              <AlertCircle aria-hidden />
              <AlertDescription>This reset link has expired or was already used.</AlertDescription>
            </Alert>
            <Button asChild size="lg">
              <Link href="/forgot-password">Send a new link</Link>
            </Button>
          </div>
        ) : (
          <form
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <Field label="New password" htmlFor="password" hint={`At least ${MIN_LENGTH} characters.`}>
              <PasswordInput
                id="password"
                autoComplete="new-password"
                autoFocus
                required
                minLength={MIN_LENGTH}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <Field label="Confirm new password" htmlFor="confirm">
              <PasswordInput
                id="confirm"
                autoComplete="new-password"
                required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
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
              Save new password
            </Button>
          </form>
        )}
      </CardContent>
      <CardFooter className="text-sm text-muted-foreground">
        <Link href="/sign-in" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      </CardFooter>
    </Card>
  );
}
