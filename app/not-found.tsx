import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div
      id="main-content"
      className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center"
    >
      <Link href="/" className="text-sm font-semibold tracking-tight">
        CSV Insights
      </Link>
      <div className="flex flex-col items-center gap-2">
        <h1 className="font-heading text-4xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have
          moved.
        </p>
      </div>
      <Button nativeButton={false} render={<Link href="/">Back to home</Link>} />
    </div>
  );
}
