import { describe, expect, it } from "vitest";
import { formatCompact, humanizeColumnName } from "./format";

describe("formatCompact", () => {
  it("formats large numbers with compact notation", () => {
    expect(formatCompact(1500)).toBe("1.5K");
    expect(formatCompact(2500000)).toBe("2.5M");
  });

  it("leaves small numbers unabbreviated", () => {
    expect(formatCompact(42)).toBe("42");
  });
});

describe("humanizeColumnName", () => {
  it("replaces underscores and hyphens with spaces", () => {
    expect(humanizeColumnName("order_date")).toBe("Order Date");
    expect(humanizeColumnName("order-date")).toBe("Order Date");
  });

  it("capitalizes each word", () => {
    expect(humanizeColumnName("customer name")).toBe("Customer Name");
  });

  it("uppercases known acronyms regardless of input case", () => {
    expect(humanizeColumnName("mrr")).toBe("MRR");
    expect(humanizeColumnName("monthly_arr")).toBe("Monthly ARR");
    expect(humanizeColumnName("customer_id")).toBe("Customer ID");
  });

  it("collapses repeated separators", () => {
    expect(humanizeColumnName("a__b--c")).toBe("A B C");
  });
});
