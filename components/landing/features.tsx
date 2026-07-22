import type { ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CloudUploadIcon,
  SparklesIcon,
  UnfoldMoreIcon,
} from "@hugeicons/core-free-icons";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { GitHubIcon, GoogleIcon } from "@/components/icons";

function IllustrationFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 flex h-20 items-center justify-center rounded-lg bg-muted/50">
      {children}
    </div>
  );
}

function UploadIllustration() {
  return (
    <IllustrationFrame>
      <div className="flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 shadow-sm">
        <HugeiconsIcon
          icon={CloudUploadIcon}
          size={14}
          className="text-chart-accent"
        />
        <span className="text-xs font-medium">revenue.csv</span>
      </div>
    </IllustrationFrame>
  );
}

function SampleIllustration() {
  return (
    <IllustrationFrame>
      <div className="flex items-center gap-2 rounded-md border bg-card px-3 py-1.5 shadow-sm">
        <HugeiconsIcon
          icon={SparklesIcon}
          size={14}
          className="text-chart-accent"
        />
        <span className="text-xs font-medium">E-commerce Sales</span>
        <HugeiconsIcon
          icon={UnfoldMoreIcon}
          size={12}
          className="text-muted-foreground"
        />
      </div>
    </IllustrationFrame>
  );
}

const chartBars = [40, 65, 50, 85, 60];

function ChartIllustration() {
  return (
    <div className="mb-3 flex h-20 items-end justify-center gap-2 rounded-lg bg-muted/50 px-4 pt-4 pb-3">
      {chartBars.map((height, i) => (
        <div
          key={i}
          className="w-3.5 rounded-t-sm bg-chart-accent"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

function SignInIllustration() {
  return (
    <IllustrationFrame>
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center rounded-md border bg-card p-2 shadow-sm">
          <GitHubIcon className="size-4" />
        </div>
        <div className="flex items-center justify-center rounded-md border bg-card p-2 shadow-sm">
          <GoogleIcon className="size-4" />
        </div>
      </div>
    </IllustrationFrame>
  );
}

const features = [
  {
    illustration: <UploadIllustration />,
    title: "Upload any CSV",
    description:
      "Drop in your own file and CSV Insights parses it on the spot - columns, types, and rows detected automatically.",
  },
  {
    illustration: <SampleIllustration />,
    title: "No CSV? No problem",
    description:
      "Pick from three richly populated sample datasets, preview the raw data, and explore right away.",
  },
  {
    illustration: <ChartIllustration />,
    title: "Instant charts",
    description:
      "Bar charts, trend lines, and summary stats are generated automatically from your data - no manual configuration.",
  },
  {
    illustration: <SignInIllustration />,
    title: "Secure sign-in",
    description:
      "Sign in with GitHub or Google. No passwords, no forms - your dashboard is private to you.",
  },
];

export function Features() {
  return (
    <section id="features" className="px-6 py-16 sm:px-10 sm:py-24">
      <h2 className="font-heading mx-auto mb-8 max-w-5xl text-4xl font-bold tracking-tight">
        How it works
      </h2>
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              {feature.illustration}
              <CardTitle className="text-base">{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
