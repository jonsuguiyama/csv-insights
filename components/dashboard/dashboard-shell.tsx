"use client";

import { useState } from "react";
import { CsvUploader } from "@/components/dashboard/csv-uploader";
import { SampleDatasetPicker } from "@/components/dashboard/sample-dataset-picker";
import { CsvPreviewTable } from "@/components/dashboard/csv-preview-table";
import { InsightsView } from "@/components/dashboard/insights-view";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildInsights } from "@/lib/csv/insights";
import type { ParsedCsv } from "@/types/csv";

export function DashboardShell() {
  const [parsed, setParsed] = useState<ParsedCsv | null>(null);

  if (!parsed) {
    return (
      <div
        id="main-content"
        className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-16 sm:px-10"
      >
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Load a CSV to get started
          </h1>
          <p className="text-sm text-muted-foreground">
            Upload your own file, or pick a sample dataset to see the
            dashboard in action.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Upload your CSV</CardTitle>
              <CardDescription>
                Parsed entirely in your browser.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CsvUploader onLoad={setParsed} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Or try a sample</CardTitle>
              <CardDescription>
                No file? Explore real-looking data instead.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SampleDatasetPicker onLoad={setParsed} />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const insights = buildInsights(parsed);

  return (
    <div
      id="main-content"
      className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-10 sm:px-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-semibold">{parsed.fileName}</h1>
          <Badge variant="secondary">
            {parsed.rowCount} rows · {parsed.columns.length} columns
          </Badge>
        </div>
        <Button variant="outline" size="sm" onClick={() => setParsed(null)}>
          Change dataset
        </Button>
      </div>

      <InsightsView insights={insights} />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Raw data preview</CardTitle>
          <CardDescription>First 8 rows of {parsed.rowCount}.</CardDescription>
        </CardHeader>
        <CardContent>
          <CsvPreviewTable parsed={parsed} />
        </CardContent>
      </Card>
    </div>
  );
}
