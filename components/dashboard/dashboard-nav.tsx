import Link from "next/link";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { signOutAction } from "@/lib/actions/auth";

interface DashboardUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export function DashboardNav({ user }: { user: DashboardUser }) {
  const initials = (user.name ?? user.email ?? "?").slice(0, 1).toUpperCase();

  return (
    <header className="flex items-center justify-between border-b px-6 py-4 sm:px-10">
      <Link href="/" className="text-sm font-semibold tracking-tight">
        CSV Insights
      </Link>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="flex items-center gap-2">
          <Avatar size="sm">
            {user.image && (
              <AvatarImage src={user.image} alt={user.name ?? "User avatar"} />
            )}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <span className="hidden text-sm font-medium sm:inline">
            {user.name ?? user.email}
          </span>
        </div>
        <form action={signOutAction}>
          <Button type="submit" variant="ghost" size="sm">
            Sign out
          </Button>
        </form>
      </div>
    </header>
  );
}
