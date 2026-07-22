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
      if (raw === "") {
        row[column.name] = null;
      } else if (column.type === "number") {
        const num = Number(raw);
        row[column.name] = Number.isNaN(num) ? null : num;
      } else {
        row[column.name] = raw;
      }
    }
    return row;
  });

  return { columns, rows, fileName, rowCount: rows.length };
}
