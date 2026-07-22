export function formatCompact(value: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

const KNOWN_ACRONYMS = new Set([
  "arpu",
  "arr",
  "mrr",
  "nps",
  "roi",
  "ctr",
  "kpi",
  "id",
  "url",
  "api",
  "sku",
]);

export function humanizeColumnName(name: string): string {
  return name
    .replace(/[_-]+/g, " ")
    .trim()
    .split(" ")
    .map((word) =>
      KNOWN_ACRONYMS.has(word.toLowerCase())
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}
