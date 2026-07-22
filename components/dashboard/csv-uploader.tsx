"use client";

import { useCallback, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CloudUploadIcon, Loading03Icon } from "@hugeicons/core-free-icons";
import { parseCsv } from "@/lib/csv/parse";
import type { ParsedCsv } from "@/types/csv";
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB — parsing happens in the browser

export function CsvUploader({
  onLoad,
}: {
  onLoad: (parsed: ParsedCsv) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      if (!file.name.toLowerCase().endsWith(".csv")) {
        setError("Please choose a .csv file.");
        return;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setError("This file is larger than 5MB — try a smaller sample.");
        return;
      }
      setIsLoading(true);
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result ?? "");
        const parsed = parseCsv(text, file.name);
        if (parsed.rows.length === 0) {
          setIsLoading(false);
          setError("This file doesn't seem to contain any rows.");
          return;
        }
        onLoad(parsed);
      };
      reader.onerror = () => {
        setIsLoading(false);
        setError("Could not read this file.");
      };
      reader.readAsText(file);
    },
    [onLoad]
  );

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-10 text-center transition-colors",
        isDragging ? "border-foreground bg-muted" : "border-border"
      )}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        if (isLoading) return;
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
      }}
    >
      <HugeiconsIcon
        icon={isLoading ? Loading03Icon : CloudUploadIcon}
        size={24}
        className={cn("text-muted-foreground", isLoading && "animate-spin")}
      />
      {isLoading ? (
        <p className="text-sm text-muted-foreground">Parsing…</p>
      ) : (
        <p className="text-sm">
          <button
            type="button"
            className="font-medium underline underline-offset-2 transition-colors hover:text-muted-foreground"
            onClick={() => inputRef.current?.click()}
          >
            Choose a CSV file
          </button>{" "}
          or drag it here
        </p>
      )}
      <input
        ref={inputRef}
        type="file"
        accept=".csv"
        className="sr-only"
        disabled={isLoading}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
