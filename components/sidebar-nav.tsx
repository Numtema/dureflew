"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Activity,
  TowerControl,
  Users,
  Bot,
  GitGraph,
  ServerCog,
  FileCheck2,
  Wrench,
  Library,
  Briefcase,
  Layers,
  Container,
  UserCheck,
  PackageSearch,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/runs", label: "Runs Timeline", icon: Activity },
  { path: "/tower", label: "Chief Tower", icon: TowerControl },
  { path: "/teams", label: "Teams", icon: Users },
  { path: "/agents", label: "Agents", icon: Bot },
  { path: "/flows", label: "Flow Builder", icon: GitGraph },
  { path: "/protocols", label: "Protocol Inspector", icon: ServerCog },
  { path: "/blueprint", label: "Blueprint Governance", icon: FileCheck2 },
  { path: "/skills", label: "Skills Manager", icon: Wrench },
  { path: "/templates", label: "Templates", icon: Library },
  { path: "/toolbox", label: "Toolbox", icon: Briefcase },
  { path: "/mcp", label: "MCP Bridge", icon: Layers },
  { path: "/sandbox", label: "Sandbox", icon: Container },
  { path: "/hitl", label: "HITL Blocks", icon: UserCheck },
  { path: "/artifacts", label: "Artifacts", icon: PackageSearch },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="w-[280px] bg-background flex flex-col h-full border-r border-border/50 hidden md:flex">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-cognition flex items-center justify-center shrink-0 shadow-glow">
          <Layers className="w-5 h-5 text-white" />
        </div>
        <div className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-on-surface to-on-surface-muted">
          DurableFlew
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1 custom-scrollbar">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.path || (pathname === '/' && item.path === '/dashboard');
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
                isActive
                  ? "bg-primary-soft text-primary shadow-[inset_4px_0_0_0_var(--color-primary)] bg-gradient-to-r from-primary-soft to-transparent"
                  : "text-on-surface-muted hover:text-on-surface hover:bg-surface-container"
              )}
            >
              <Icon
                className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-primary" : "text-on-surface-muted group-hover:text-on-surface"
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 mt-auto">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-on-surface-muted hover:text-on-surface hover:bg-surface-container group",
             pathname === "/settings" && "bg-primary-soft text-primary shadow-[inset_4px_0_0_0_var(--color-primary)]"
          )}
        >
          <Settings className={cn("w-5 h-5", pathname === "/settings" ? "text-primary": "group-hover:text-on-surface" )} />
          Settings
        </Link>
      </div>
    </div>
  );
}
