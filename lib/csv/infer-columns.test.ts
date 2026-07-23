import { describe, expect, it } from "vitest";
import { inferColumns } from "./infer-columns";

describe("inferColumns", () => {
  it("infers a numeric column when every non-empty value parses as a number", () => {
    const rows = [{ amount: "10" }, { amount: "20.5" }, { amount: "-3" }];
    const [column] = inferColumns(["amount"], rows);
    expect(column.type).toBe("number");
  });

  it("infers a date column for ISO date strings", () => {
    const rows = [{ date: "2025-01-01" }, { date: "2025-06-15" }];
    const [column] = inferColumns(["date"], rows);
    expect(column.type).toBe("date");
  });

  it("infers a date column for ISO datetime strings", () => {
    const rows = [
      { date: "2025-01-01T10:00:00Z" },
      { date: "2025-06-15T00:00:00.000+00:00" },
    ];
    const [column] = inferColumns(["date"], rows);
    expect(column.type).toBe("date");
  });

  it("falls back to string when values are mixed", () => {
    const rows = [{ value: "10" }, { value: "hello" }];
    const [column] = inferColumns(["value"], rows);
    expect(column.type).toBe("string");
  });

  it("falls back to string when a date-shaped value isn't a real calendar date", () => {
    const rows = [{ date: "2025-13-40" }];
    const [column] = inferColumns(["date"], rows);
    expect(column.type).toBe("string");
  });

  it("treats a fully empty column as string", () => {
    const rows = [{ value: "" }, { value: "" }];
    const [column] = inferColumns(["value"], rows);
    expect(column.type).toBe("string");
  });

  it("ignores empty values when inferring type from the rest of the column", () => {
    const rows = [{ amount: "" }, { amount: "5" }, { amount: "10" }];
    const [column] = inferColumns(["amount"], rows);
    expect(column.type).toBe("number");
  });

  it("only samples the first 50 non-empty values", () => {
    // 50 numbers followed by one non-numeric value beyond the sample window.
    const rows = [
      ...Array.from({ length: 50 }, (_, i) => ({ value: String(i) })),
      { value: "not-a-number" },
    ];
    const [column] = inferColumns(["value"], rows);
    expect(column.type).toBe("number");
  });

  it("returns one column per header, in header order", () => {
    const rows = [{ a: "1", b: "x", c: "2025-01-01" }];
    const columns = inferColumns(["a", "b", "c"], rows);
    expect(columns.map((c) => c.name)).toEqual(["a", "b", "c"]);
    expect(columns.map((c) => c.type)).toEqual(["number", "string", "date"]);
  });

  it("treats a missing key on a row the same as an empty value", () => {
    const rows = [{ amount: "5" }, {}];
    const [column] = inferColumns(["amount"], rows);
    expect(column.type).toBe("number");
  });
});
