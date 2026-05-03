import { AppShell } from "@/components/app-shell";

export default function RunsPage() {
  return (
    <AppShell>
      <div className="flex h-full items-center justify-center p-8 animate-in fade-in">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-surface-container rounded-2xl flex items-center justify-center mx-auto border border-border">
            <span className="text-2xl">⏳</span>
          </div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Runs Timeline</h2>
          <p className="text-on-surface-muted max-w-md">Detailed view of agent execution runs and state machines will be displayed here.</p>
        </div>
      </div>
    </AppShell>
  );
}
