import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function NavBar() {
  return (
    <header className="flex items-center justify-between px-6 py-5 sm:px-10">
      <span className="text-sm font-semibold tracking-tight">
        CSV Insights
      </span>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button
          size="sm"
          nativeButton={false}
          render={<Link href="/login">Sign in</Link>}
        />
      </div>
    </header>
  );
}
