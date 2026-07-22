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

export interface StatTile {
  label: string;
  value: string;
}

export interface CategoryDatum {
  category: string;
  value: number;
}

export interface TimeSeriesDatum {
  period: string;
  value: number;
}

export interface CsvInsights {
  stats: StatTile[];
  categoryBreakdown: { title: string; data: CategoryDatum[] } | null;
  timeSeries: { title: string; data: TimeSeriesDatum[] } | null;
}
