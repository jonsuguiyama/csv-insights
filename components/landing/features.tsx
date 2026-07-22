import { HugeiconsIcon } from "@hugeicons/react";
import {
  CloudUploadIcon,
  BarChartIcon,
  SparklesIcon,
  Shield02Icon,
} from "@hugeicons/core-free-icons";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const features = [
  {
    icon: CloudUploadIcon,
    title: "Upload any CSV",
    description:
      "Drop in your own file and CSV Insights parses it on the spot - columns, types, and rows detected automatically.",
  },
  {
    icon: SparklesIcon,
    title: "No CSV? No problem",
    description:
      "Pick from three richly populated sample datasets, preview the raw data, and explore right away.",
  },
  {
    icon: BarChartIcon,
    title: "Instant charts",
    description:
      "Bar charts, trend lines, and summary stats are generated automatically from your data - no manual configuration.",
  },
  {
    icon: Shield02Icon,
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
              <div className="mb-2 flex size-9 items-center justify-center rounded-md bg-chart-accent/10 text-chart-accent">
                <HugeiconsIcon icon={feature.icon} size={18} />
              </div>
              <CardTitle className="text-base">{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
