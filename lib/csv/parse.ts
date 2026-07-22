import Papa from "papaparse";
import type { CsvRow, ParsedCsv } from "@/types/csv";
import { inferColumns } from "./infer-columns";

export function parseCsv(csvText: string, fileName: string): ParsedCsv {
  const result = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  const headers = result.meta.fields ?? [];
  const rawRows = result.data;
  const columns = inferColumns(headers, rawRows);

  const rows: CsvRow[] = rawRows.map((rawRow) => {
    const row: CsvRow = {};
    for (const column of columns) {
      const raw = (rawRow[column.name] ?? "").trim();
      row[column.name] =
        raw === "" ? null : column.type === "number" ? Number(raw) : raw;
    }
    return row;
  });

  return { columns, rows, fileName, rowCount: rows.length };
}
