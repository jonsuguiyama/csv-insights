import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t px-6 py-8 text-center text-xs text-muted-foreground sm:px-10">
      Built by{" "}
      <Link
        href="https://github.com/jonsuguiyama"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold transition-colors hover:text-chart-accent"
      >
        Jon Suguiyama
      </Link>{" "}
      with Next.js, TypeScript, Tailwind CSS, shadcn/ui, Auth.js, Recharts,
      and Papa Parse.
    </footer>
  );
}
