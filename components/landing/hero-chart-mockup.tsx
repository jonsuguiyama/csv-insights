import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

// Same series as the SaaS metrics sample, just enough points for a
// convincing sparkline. Straight segments on purpose — this is a static
// marketing illustration, not a live chart.
const points = [
  { x: 10, y: 94.8 },
  { x: 52.9, y: 77.2 },
  { x: 95.7, y: 86.0 },
  { x: 138.6, y: 62.9 },
  { x: 181.4, y: 69.5 },
  { x: 224.3, y: 48.6 },
  { x: 267.1, y: 55.2 },
  { x: 310, y: 32.1 },
];

const lastPoint = points.at(-1)!;
const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
const areaPath = `${linePath} L${lastPoint.x},130 L${points[0].x},130 Z`;

export function HeroChartMockup() {
  return (
    <Card className="w-full max-w-md shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Monthly revenue</CardTitle>
          <CardDescription>Generated from revenue.csv</CardDescription>
        </div>
        <span className="rounded-full bg-[#0ca30c]/10 px-2 py-0.5 text-xs font-medium text-[#0ca30c]">
          +24%
        </span>
      </CardHeader>
      <CardContent>
        <svg viewBox="0 0 320 140" className="w-full" aria-hidden="true">
          <defs>
            <linearGradient id="heroRevenueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-accent)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--chart-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="10" y1="30" x2="310" y2="30" stroke="var(--border)" strokeWidth="1" />
          <line x1="10" y1="80" x2="310" y2="80" stroke="var(--border)" strokeWidth="1" />
          <line x1="10" y1="130" x2="310" y2="130" stroke="var(--border)" strokeWidth="1" />
          <path d={areaPath} fill="url(#heroRevenueFill)" />
          <path
            d={linePath}
            fill="none"
            stroke="var(--chart-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="4.5"
            fill="var(--chart-accent)"
            stroke="var(--card)"
            strokeWidth="2"
          />
        </svg>
        <div className="mt-1 flex justify-between text-xs text-muted-foreground">
          <span>Jan</span>
          <span>Apr</span>
          <span>Aug</span>
          <span>Dec</span>
        </div>
      </CardContent>
    </Card>
  );
}
