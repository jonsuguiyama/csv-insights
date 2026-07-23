import { describe, expect, it } from "vitest";
import { buildInsights } from "./insights";
import type { ParsedCsv } from "@/types/csv";

function makeParsed(overrides: Partial<ParsedCsv>): ParsedCsv {
  return {
    columns: [],
    rows: [],
    fileName: "test.csv",
    rowCount: 0,
    ...overrides,
  };
}

describe("buildInsights", () => {
  it("always includes a Rows and Columns stat tile", () => {
    const parsed = makeParsed({
      columns: [{ name: "value", type: "number" }],
      rows: [{ value: 1 }, { value: 2 }],
      rowCount: 2,
    });
    const insights = buildInsights(parsed);
    expect(insights.stats[0]).toEqual({ label: "Rows", value: "2" });
    expect(insights.stats[1]).toEqual({ label: "Columns", value: "1" });
  });

  it("picks the numeric column with the largest sum of absolute values as primary", () => {
    const parsed = makeParsed({
      columns: [
        { name: "small", type: "number" },
        { name: "big", type: "number" },
      ],
      rows: [
        { small: 5, big: 1000 },
        { small: -5, big: -1000 },
      ],
      rowCount: 2,
    });
    const insights = buildInsights(parsed);
    // The primary numeric column drives the "Total X" stat label.
    expect(insights.stats.some((s) => s.label === "Total Big")).toBe(true);
  });

  it("returns null category breakdown when there's no usable string column", () => {
    const parsed = makeParsed({
      columns: [{ name: "value", type: "number" }],
      rows: [{ value: 1 }],
      rowCount: 1,
    });
    const insights = buildInsights(parsed);
    expect(insights.categoryBreakdown).toBeNull();
  });

  it("skips a string column with fewer than 2 distinct values as a category", () => {
    const parsed = makeParsed({
      columns: [
        { name: "status", type: "string" },
        { name: "value", type: "number" },
      ],
      rows: [
        { status: "active", value: 1 },
        { status: "active", value: 2 },
      ],
      rowCount: 2,
    });
    const insights = buildInsights(parsed);
    expect(insights.categoryBreakdown).toBeNull();
  });

  it("skips a string column with more than 30 distinct values as a category", () => {
    const columns = [
      { name: "id", type: "string" as const },
      { name: "value", type: "number" as const },
    ];
    const rows = Array.from({ length: 31 }, (_, i) => ({
      id: `row-${i}`,
      value: 1,
    }));
    const parsed = makeParsed({ columns, rows, rowCount: rows.length });
    const insights = buildInsights(parsed);
    expect(insights.categoryBreakdown).toBeNull();
  });

  it("buckets categories beyond the top 8 into an Other bucket", () => {
    const columns = [
      { name: "category", type: "string" as const },
      { name: "amount", type: "number" as const },
    ];
    // 10 distinct categories, each appearing once with an ascending amount -
    // more than the top-8 cutoff, so the two smallest should merge into "Other".
    const rows = Array.from({ length: 10 }, (_, i) => ({
      category: `cat-${i}`,
      amount: i + 1,
    }));
    const parsed = makeParsed({ columns, rows, rowCount: rows.length });
    const insights = buildInsights(parsed);

    expect(insights.categoryBreakdown).not.toBeNull();
    const data = insights.categoryBreakdown!.data;
    expect(data).toHaveLength(9); // top 8 + "Other"
    expect(data.at(-1)?.category).toBe("Other");
    // cat-0 (amount 1) and cat-1 (amount 2) are the two smallest, merged into Other.
    expect(data.at(-1)?.value).toBe(1 + 2);
  });

  it("sums amounts per category using the primary numeric column", () => {
    const columns = [
      { name: "category", type: "string" as const },
      { name: "amount", type: "number" as const },
    ];
    const rows = [
      { category: "a", amount: 10 },
      { category: "a", amount: 5 },
      { category: "b", amount: 3 },
    ];
    const parsed = makeParsed({ columns, rows, rowCount: rows.length });
    const insights = buildInsights(parsed);
    const data = insights.categoryBreakdown!.data;
    expect(data.find((d) => d.category === "a")?.value).toBe(15);
    expect(data.find((d) => d.category === "b")?.value).toBe(3);
  });

  it("returns null time series when there's no date column", () => {
    const parsed = makeParsed({
      columns: [{ name: "value", type: "number" }],
      rows: [{ value: 1 }],
      rowCount: 1,
    });
    const insights = buildInsights(parsed);
    expect(insights.timeSeries).toBeNull();
  });

  it("builds a time series keyed by exact date when there are few distinct dates", () => {
    const columns = [
      { name: "date", type: "date" as const },
      { name: "amount", type: "number" as const },
    ];
    const rows = [
      { date: "2025-01-01", amount: 10 },
      { date: "2025-01-02", amount: 20 },
    ];
    const parsed = makeParsed({ columns, rows, rowCount: rows.length });
    const insights = buildInsights(parsed);
    const data = insights.timeSeries!.data;
    expect(data).toEqual([
      { period: "2025-01-01", value: 10 },
      { period: "2025-01-02", value: 20 },
    ]);
  });

  it("buckets by month when there are more than 60 distinct dates", () => {
    const columns = [
      { name: "date", type: "date" as const },
      { name: "amount", type: "number" as const },
    ];
    // 61 distinct daily dates in January/February 2025 - should collapse to
    // two monthly buckets ("2025-01", "2025-02") rather than 61 raw points.
    const rows = Array.from({ length: 61 }, (_, i) => {
      const date = new Date(Date.UTC(2025, 0, 1 + i));
      return {
        date: date.toISOString().slice(0, 10),
        amount: 1,
      };
    });
    const parsed = makeParsed({ columns, rows, rowCount: rows.length });
    const insights = buildInsights(parsed);
    const periods = insights.timeSeries!.data.map((d) => d.period);
    expect(periods.every((p) => /^\d{4}-\d{2}$/.test(p))).toBe(true);
    expect(new Set(periods).size).toBeLessThan(61);
  });

  it("sorts the time series chronologically", () => {
    const columns = [
      { name: "date", type: "date" as const },
      { name: "amount", type: "number" as const },
    ];
    const rows = [
      { date: "2025-03-01", amount: 1 },
      { date: "2025-01-01", amount: 1 },
      { date: "2025-02-01", amount: 1 },
    ];
    const parsed = makeParsed({ columns, rows, rowCount: rows.length });
    const insights = buildInsights(parsed);
    const periods = insights.timeSeries!.data.map((d) => d.period);
    expect(periods).toEqual(["2025-01-01", "2025-02-01", "2025-03-01"]);
  });
});
