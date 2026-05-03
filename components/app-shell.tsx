import { SidebarNav } from "./sidebar-nav"
import { TopCommandBar } from "./top-command-bar"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-background overflow-hidden selection:bg-primary/30">
      <SidebarNav />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative bg-background-2 md:rounded-l-3xl md:border-l border-border md:my-2 md:mr-2 shadow-2xl transition-colors duration-300">
        <TopCommandBar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  )
}
