export type CsvCellValue = string | number | null;

export interface CsvRow {
  [column: string]: CsvCellValue;
}

export type CsvColumnType = "string" | "number" | "date";

export interface CsvColumn {
  name: string;
  type: CsvColumnType;
}

export interface ParsedCsv {
  columns: CsvColumn[];
  rows: CsvRow[];
  fileName: string;
  rowCount: number;
}

export interface SampleDataset {
  id: string;
  name: string;
  description: string;
  fileName: string;
}
