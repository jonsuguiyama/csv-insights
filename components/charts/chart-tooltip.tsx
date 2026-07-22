"use client";

import { formatCompact } from "@/lib/format";

interface ChartTooltipProps {
  active?: boolean;
  label?: string;
  payload?: { value?: number }[];
}

export function ChartTooltip({ active, label, payload }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const value = payload[0].value;

  return (
    <div className="rounded-md border bg-popover px-3 py-2 text-xs shadow-sm">
      <p className="font-semibold text-popover-foreground">
        {typeof value === "number" ? formatCompact(value) : ""}
      </p>
      <p className="text-muted-foreground">{label}</p>
    </div>
  );
}
