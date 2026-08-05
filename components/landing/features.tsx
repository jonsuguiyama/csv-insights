"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const features = [
  {
    title: "Upload any CSV",
    description:
      "Drop in your own file and CSV Insights parses it on the spot - columns, types, and rows detected automatically.",
    image: "/images/features/upload-csv.png",
    alt: "Placeholder illustration: a person drops a CSV file into an open box that has a chevron logo on it.",
  },
  {
    title: "No CSV? No problem",
    description:
      "Pick from three richly populated sample datasets, preview the raw data, and explore right away.",
    image: "/images/features/sample-datasets.png",
    alt: "Placeholder illustration: three CSV file icons floating up out of an open box with a chevron logo.",
  },
  {
    title: "Instant charts",
    description:
      "Bar charts, trend lines, and summary stats are generated automatically from your data - no manual configuration.",
    image: "/images/features/instant-charts.png",
    alt: "Placeholder illustration: a CSV file with an arrow pointing to a browser window showing a bar chart.",
  },
  {
    title: "Secure sign-in",
    description:
      "Sign in with GitHub or Google. No passwords, no forms - your dashboard is private to you.",
    image: "/images/features/secure-sign-in.png",
    alt: "Placeholder illustration: a person turning a key shaped like a pie chart in a large keyhole-shaped door.",
  },
];

export function FeatureCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [autoplay] = useState(() =>
    Autoplay({ delay: 7000, stopOnInteraction: false })
  );
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!api) return;
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  const goTo = (index: number) => {
    api?.scrollTo(index);
    if (!prefersReducedMotion) autoplay.reset();
  };

  return (
    <div className="relative w-full max-w-[504px] shrink-0">
      <Carousel setApi={setApi} plugins={prefersReducedMotion ? [] : [autoplay]}>
        <CarouselContent>
          {features.map((feature, index) => (
            <CarouselItem key={feature.title}>
              <Card className="relative gap-0 overflow-hidden py-0">
                <div className="relative h-[265px] border-b bg-white">
                  <Image
                    src={feature.image}
                    alt={`${feature.alt} (placeholder illustration, final artwork coming soon)`}
                    fill
                    sizes="504px"
                    className="object-contain object-bottom"
                    priority={index === 0}
                  />
                </div>
                <CardHeader className="gap-2 px-8 py-8">
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                {index === current && !prefersReducedMotion && (
                  <div className="absolute inset-x-0 bottom-0 h-0.5 bg-border">
                    <div
                      key={current}
                      className="h-full w-full origin-left animate-carousel-progress bg-foreground/40"
                    />
                  </div>
                )}
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          onClick={() => {
            api?.scrollPrev();
            if (!prefersReducedMotion) autoplay.reset();
          }}
        />
        <CarouselNext
          onClick={() => {
            api?.scrollNext();
            if (!prefersReducedMotion) autoplay.reset();
          }}
        />
      </Carousel>
      <div className="absolute inset-x-0 top-full mt-6 flex justify-center">
        {features.map((feature, index) => (
          <button
            key={feature.title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => goTo(index)}
            className="flex size-6 items-center justify-center outline-none"
          >
            <span
              className={
                index === current
                  ? "size-2 rounded-full bg-foreground"
                  : "size-2 rounded-full bg-border"
              }
            />
          </button>
        ))}
      </div>
    </div>
  );
}
