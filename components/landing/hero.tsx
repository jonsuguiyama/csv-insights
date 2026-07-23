import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FeatureCarousel } from "@/components/landing/features";

export function Hero() {
  return (
    <section className="px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-16 xl:flex-row xl:items-center xl:gap-20">
        <div className="flex max-w-2xl flex-1 flex-col items-start gap-6">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            CSV → Charts, instantly
          </p>
          <h1 className="font-heading text-5xl font-bold tracking-tight text-balance sm:text-6xl">
            Turn a spreadsheet into a clear dashboard in seconds.
          </h1>
          <p className="max-w-md text-base text-muted-foreground">
            Upload a CSV (or pick a ready-made sample) and CSV Insights builds
            interactive charts automatically. No setup, no config, just
            answers.
          </p>
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/login">Sign in to try it</Link>}
          />
        </div>
        <div className="w-full max-w-[504px] shrink-0">
          <h2 className="font-heading mb-6 text-2xl font-bold tracking-tight xl:hidden">
            How it works
          </h2>
          <FeatureCarousel />
        </div>
      </div>
    </section>
  );
}
