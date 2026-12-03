"use client";

import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <p className="text-muted-foreground">
          {error.message && !error.digest ? error.message : "Please try again. If it keeps happening, contact the controller."}
        </p>
        <Button onClick={reset}>Try again</Button>
      </main>
    </div>
  );
}
