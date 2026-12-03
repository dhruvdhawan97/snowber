import { BrandLink } from "./brand";
import { ThemeToggle } from "./theme-toggle";

/**
 * Minimal header for pages outside the role apps (404, error): the Snowber logo
 * (links home) and the theme toggle, matching the sign-in and landing headers.
 */
export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center px-4">
        <BrandLink className="text-lg" />
        <ThemeToggle className="ml-auto" />
      </div>
    </header>
  );
}
