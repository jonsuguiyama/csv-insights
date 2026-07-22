import { Card, CardContent } from "@/components/ui/card";
import type { StatTile as StatTileData } from "@/types/csv";

export function StatTile({ label, value }: StatTileData) {
  return (
    <Card size="sm">
      <CardContent className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-2xl font-semibold">{value}</span>
      </CardContent>
    </Card>
  );
}
