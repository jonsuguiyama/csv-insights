"use client";

import { useState, useTransition } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Loading03Icon } from "@hugeicons/core-free-icons";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SAMPLE_DATASETS, getSampleDatasetUrl } from "@/lib/sample-datasets";
import { parseCsv } from "@/lib/csv/parse";
import type { ParsedCsv } from "@/types/csv";

export function SampleDatasetPicker({
  onLoad,
}: {
  onLoad: (parsed: ParsedCsv) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const selected = SAMPLE_DATASETS.find((d) => d.id === selectedId) ?? null;

  function handleSelect(id: string | null) {
    if (!id) return;
    setSelectedId(id);
    setError(null);
    const dataset = SAMPLE_DATASETS.find((d) => d.id === id);
    if (!dataset) return;

    startTransition(async () => {
      try {
        const res = await fetch(getSampleDatasetUrl(dataset));
        const csvText = await res.text();
        onLoad(parseCsv(csvText, dataset.fileName));
      } catch {
        setError("Could not load this sample dataset.");
      }
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <Select value={selectedId} onValueChange={handleSelect}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Choose a sample dataset" />
        </SelectTrigger>
        <SelectContent>
          {SAMPLE_DATASETS.map((dataset) => (
            <SelectItem key={dataset.id} value={dataset.id}>
              {dataset.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {selected && (
        <p className="text-xs text-muted-foreground">{selected.description}</p>
      )}
      {isPending && (
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <HugeiconsIcon icon={Loading03Icon} size={14} className="animate-spin" />
          Loading…
        </p>
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
