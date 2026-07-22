import type { CsvColumn, CsvColumnType } from "@/types/csv";

const DATE_PATTERN =
  /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:\d{2})?)?$/;

function isNumeric(value: string): boolean {
  if (value.trim() === "") return false;
  return !Number.isNaN(Number(value));
}

function isDate(value: string): boolean {
  if (!DATE_PATTERN.test(value.trim())) return false;
  return !Number.isNaN(Date.parse(value));
}

function inferColumnType(values: string[]): CsvColumnType {
  const sample = values.filter((v) => v.trim() !== "").slice(0, 50);
  if (sample.length === 0) return "string";

  if (sample.every(isDate)) return "date";
  if (sample.every(isNumeric)) return "number";
  return "string";
}

export function inferColumns(
  headers: string[],
  rawRows: Record<string, string>[]
): CsvColumn[] {
  return headers.map((name) => {
    const values = rawRows.map((row) => row[name] ?? "");
    return { name, type: inferColumnType(values) };
  });
}
