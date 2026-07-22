import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import type { ParsedCsv } from "@/types/csv";

const PREVIEW_ROWS = 8;

export function CsvPreviewTable({ parsed }: { parsed: ParsedCsv }) {
  const rows = parsed.rows.slice(0, PREVIEW_ROWS);

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            {parsed.columns.map((column) => (
              <TableHead key={column.name}>{column.name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, i) => (
            <TableRow key={i}>
              {parsed.columns.map((column) => (
                <TableCell key={column.name} className="tabular-nums">
                  {row[column.name] ?? "—"}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
