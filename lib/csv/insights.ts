import type {
  CategoryDatum,
  CsvColumn,
  CsvInsights,
  CsvRow,
  ParsedCsv,
  StatTile,
  TimeSeriesDatum,
} from "@/types/csv";
import { humanizeColumnName } from "@/lib/format";

const MAX_CATEGORIES = 8;
const MAX_RAW_TIME_POINTS = 60;

function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(
    value
  );
}

function rankNumericColumnsByMagnitude(
  rows: CsvRow[],
  numericColumns: CsvColumn[]
): CsvColumn[] {
  return numericColumns
    .map((column) => {
      const sum = rows.reduce((acc, row) => {
        const value = row[column.name];
        return acc + (typeof value === "number" ? Math.abs(value) : 0);
      }, 0);
      return { column, sum };
    })
    .sort((a, b) => b.sum - a.sum)
    .map((entry) => entry.column);
}

function buildStats(parsed: ParsedCsv, numericColumns: CsvColumn[]): StatTile[] {
  const stats: StatTile[] = [
    { label: "Rows", value: formatNumber(parsed.rowCount) },
    { label: "Columns", value: formatNumber(parsed.columns.length) },
  ];

  for (const column of numericColumns.slice(0, 2)) {
    const values = parsed.rows
      .map((row) => row[column.name])
      .filter((v): v is number => typeof v === "number");
    if (values.length === 0) continue;
    const sum = values.reduce((a, b) => a + b, 0);
    stats.push({
      label: `Total ${humanizeColumnName(column.name)}`,
      value: formatNumber(sum),
    });
  }

  return stats;
}

function pickCategoryColumn(
  columns: CsvColumn[],
  rows: CsvRow[]
): CsvColumn | null {
  const stringColumns = columns.filter((c) => c.type === "string");
  let best: { column: CsvColumn; distinct: number; coverage: number } | null =
    null;

  for (const column of stringColumns) {
    const values = rows
      .map((row) => row[column.name])
      .filter((v): v is string => v !== null);
    const distinct = new Set(values).size;
    if (distinct < 2 || distinct > 30) continue;

    // Coverage = how much of the data the top MAX_CATEGORIES buckets explain.
    // A column fully covered by <= MAX_CATEGORIES buckets always scores 1,
    // so among those we prefer the richer (more distinct) split; a column
    // that would dump most of its rows into "Other" scores lower and loses.
    const counts = new Map<string, number>();
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
    const sortedCounts = [...counts.values()].sort((a, b) => b - a);
    const topSum = sortedCounts
      .slice(0, MAX_CATEGORIES)
      .reduce((a, b) => a + b, 0);
    const coverage = values.length === 0 ? 0 : topSum / values.length;

    if (
      !best ||
      coverage > best.coverage ||
      (coverage === best.coverage && distinct > best.distinct)
    ) {
      best = { column, distinct, coverage };
    }
  }

  return best?.column ?? null;
}

function buildCategoryBreakdown(
  parsed: ParsedCsv,
  categoryColumn: CsvColumn | null,
  numericColumn: CsvColumn | null
): CsvInsights["categoryBreakdown"] {
  if (!categoryColumn) return null;

  const totals = new Map<string, number>();
  for (const row of parsed.rows) {
    const key = row[categoryColumn.name];
    if (key === null) continue;
    const label = String(key);
    const amount = numericColumn
      ? typeof row[numericColumn.name] === "number"
        ? (row[numericColumn.name] as number)
        : 0
      : 1;
    totals.set(label, (totals.get(label) ?? 0) + amount);
  }

  const sorted = [...totals.entries()].sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, MAX_CATEGORIES);
  const rest = sorted.slice(MAX_CATEGORIES);

  const data: CategoryDatum[] = top.map(([category, value]) => ({
    category,
    value,
  }));

  if (rest.length > 0) {
    const otherTotal = rest.reduce((sum, [, value]) => sum + value, 0);
    data.push({ category: "Other", value: otherTotal });
  }

  const title = numericColumn
    ? `${humanizeColumnName(numericColumn.name)} by ${humanizeColumnName(categoryColumn.name)}`
    : `Count by ${humanizeColumnName(categoryColumn.name)}`;

  return { title, data };
}

function monthKey(dateStr: string): string {
  return dateStr.slice(0, 7);
}

function buildTimeSeries(
  parsed: ParsedCsv,
  dateColumn: CsvColumn | null,
  numericColumn: CsvColumn | null
): CsvInsights["timeSeries"] {
  if (!dateColumn) return null;

  const dateValues = parsed.rows
    .map((row) => row[dateColumn.name])
    .filter((v): v is string => typeof v === "string");
  const distinctDates = new Set(dateValues).size;
  const bucketByMonth = distinctDates > MAX_RAW_TIME_POINTS;

  const totals = new Map<string, number>();
  for (const row of parsed.rows) {
    const raw = row[dateColumn.name];
    if (typeof raw !== "string") continue;
    const period = bucketByMonth ? monthKey(raw) : raw;
    const amount = numericColumn
      ? typeof row[numericColumn.name] === "number"
        ? (row[numericColumn.name] as number)
        : 0
      : 1;
    totals.set(period, (totals.get(period) ?? 0) + amount);
  }

  const data: TimeSeriesDatum[] = [...totals.entries()]
    .map(([period, value]) => ({ period, value }))
    .sort((a, b) => a.period.localeCompare(b.period));

  const title = numericColumn
    ? `${humanizeColumnName(numericColumn.name)} over time`
    : "Records over time";

  return { title, data };
}

export function buildInsights(parsed: ParsedCsv): CsvInsights {
  const numericColumns = parsed.columns.filter((c) => c.type === "number");
  const rankedNumeric = rankNumericColumnsByMagnitude(
    parsed.rows,
    numericColumns
  );
  const dateColumn = parsed.columns.find((c) => c.type === "date") ?? null;
  const categoryColumn = pickCategoryColumn(parsed.columns, parsed.rows);
  const primaryNumeric = rankedNumeric[0] ?? null;

  const stats = buildStats(parsed, rankedNumeric);
  const categoryBreakdown = buildCategoryBreakdown(
    parsed,
    categoryColumn,
    primaryNumeric
  );
  const timeSeries = buildTimeSeries(parsed, dateColumn, primaryNumeric);

  return { stats, categoryBreakdown, timeSeries };
}
