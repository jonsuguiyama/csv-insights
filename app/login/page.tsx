import type { Metadata } from "next";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { OAuthButtons } from "@/components/auth/oauth-buttons";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <div id="main-content" className="flex flex-1 items-center justify-center px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <Link
            href="/"
            className="mb-6 text-sm font-semibold tracking-tight"
          >
            CSV Insights
          </Link>
          <CardTitle className="text-lg">Sign in</CardTitle>
          <CardDescription>
            Use GitHub or Google to access your dashboard.
            <br />
            No password, no forms - you&apos;re in within a click.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <OAuthButtons />
        </CardContent>
      </Card>
    </div>
  );
}
