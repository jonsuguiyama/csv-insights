import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroChartMockup } from "@/components/landing/hero-chart-mockup";

export function Hero() {
  return (
    <section className="grid gap-12 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-32">
      <div className="flex flex-col gap-6">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          CSV → Charts, instantly
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Turn a spreadsheet into a clear dashboard in seconds.
        </h1>
        <p className="max-w-md text-base text-muted-foreground">
          Upload a CSV — or pick a ready-made sample — and CSV Insights
          builds interactive charts automatically. No setup, no config,
          just answers.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/login">Sign in to try it</Link>}
          />
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href="#features">See how it works</Link>}
          />
        </div>
      </div>
      <div className="flex justify-center lg:justify-end">
        <HeroChartMockup />
      </div>
    </section>
  );
}
