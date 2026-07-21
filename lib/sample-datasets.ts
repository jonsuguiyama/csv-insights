import type { SampleDataset } from "@/types/csv";

export const SAMPLE_DATASETS: SampleDataset[] = [
  {
    id: "ecommerce-sales",
    name: "E-commerce Sales",
    description:
      "180 orders across categories, regions, and customer segments throughout 2025.",
    fileName: "ecommerce-sales.csv",
  },
  {
    id: "saas-metrics",
    name: "SaaS Metrics",
    description:
      "24 months of signups, churn, MRR, and NPS for a growing subscription business.",
    fileName: "saas-metrics.csv",
  },
  {
    id: "personal-finance",
    name: "Personal Finance",
    description:
      "A year of income and expense transactions across everyday budget categories.",
    fileName: "personal-finance.csv",
  },
];

export function getSampleDatasetUrl(dataset: SampleDataset) {
  return `/sample-data/${dataset.fileName}`;
}
