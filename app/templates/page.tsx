import { AppShell } from "@/components/app-shell";

export default function TemplatesPage() {
  return (
    <AppShell>
      <div className="flex h-full items-center justify-center p-8 animate-in fade-in">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-surface-container rounded-2xl flex items-center justify-center mx-auto border border-border">
            <span className="text-2xl">📑</span>
          </div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Templates</h2>
          <p className="text-on-surface-muted max-w-md">RAG, research-agent, and tower-saas-app templates.</p>
        </div>
      </div>
    </AppShell>
  );
}
