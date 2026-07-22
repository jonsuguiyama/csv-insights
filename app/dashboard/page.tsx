import { auth } from "@/lib/auth";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <div className="flex flex-1 flex-col">
      <DashboardNav user={session?.user ?? {}} />
      <DashboardShell />
    </div>
  );
}
