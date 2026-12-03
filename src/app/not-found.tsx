import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-semibold">We couldn&apos;t find that page</h1>
        <p className="text-muted-foreground">It may have moved, or you may not have access to it.</p>
        <Button asChild>
          <Link href="/dashboard">Go to my dashboard</Link>
        </Button>
      </main>
    </div>
  );
}
