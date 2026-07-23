"use client";

import { useEffect, useState } from "react";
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

const features = [
  {
    title: "Upload any CSV",
    description:
      "Drop in your own file and CSV Insights parses it on the spot - columns, types, and rows detected automatically.",
  },
  {
    title: "No CSV? No problem",
    description:
      "Pick from three richly populated sample datasets, preview the raw data, and explore right away.",
  },
  {
    title: "Instant charts",
    description:
      "Bar charts, trend lines, and summary stats are generated automatically from your data - no manual configuration.",
  },
  {
    title: "Secure sign-in",
    description:
      "Sign in with GitHub or Google. No passwords, no forms - your dashboard is private to you.",
  },
];

export function FeatureCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [autoplay] = useState(() =>
    Autoplay({ delay: 7000, stopOnInteraction: false })
  );

  useEffect(() => {
    if (!api) return;
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  const goTo = (index: number) => {
    api?.scrollTo(index);
    autoplay.reset();
  };

  return (
    <div className="relative w-full max-w-[504px] shrink-0">
      <Carousel setApi={setApi} plugins={[autoplay]}>
        <CarouselContent>
          {features.map((feature, index) => (
            <CarouselItem key={feature.title}>
              <Card className="relative gap-0 overflow-hidden py-0">
                <div className="h-64 border-b bg-white" />
                <CardHeader className="gap-2 px-8 py-8">
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                {index === current && (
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
            autoplay.reset();
          }}
        />
        <CarouselNext
          onClick={() => {
            api?.scrollNext();
            autoplay.reset();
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
