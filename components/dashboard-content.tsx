"use client";

import { Activity, ShieldCheck, Zap, Database, Server, Layers, Cpu, CheckCircle2, ChevronRight, Users, Wrench } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Active Workers", value: "1,340", icon: Cpu },
  { label: "Completed Runs", value: "12,340", icon: CheckCircle2 },
  { label: "Artifacts Generated", value: "1,340", icon: Database },
];

const nextGoals = [
  { title: "It remains to execute", subtitle: "2 runs", progress: "34%", icon: Activity, color: "text-warning", bg: "bg-warning/10" },
  { title: "Invite 5 agents to system", subtitle: "3 invited", progress: "34%", icon: Users, color: "text-primary", bg: "bg-primary/10" },
  { title: "Generate turnover of", subtitle: "$10,000 / 0 done", progress: "72%", icon: Layers, color: "text-cognition", bg: "bg-cognition/10" },
  { title: "Invest in toolsets 2 times", subtitle: "1 ready", progress: "50%", icon: Wrench, color: "text-sandbox", bg: "bg-sandbox/10" },
];

export function DashboardContent() {
  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-extrabold tracking-tight">
          Welcome, <span className="text-on-surface-muted font-medium">Yehor</span>
        </h1>
        <div className="text-sm font-medium text-primary bg-primary-soft px-3 py-1.5 rounded-lg border border-primary/20 flex items-center gap-2">
          <Server className="w-4 h-4" />
          <span>System Healthy</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
        {/* Left Column: Rank / Status Card */}
        <div className="bg-surface rounded-3xl p-6 border border-border shadow-glass flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          
          <div className="flex flex-col items-center pt-4 pb-2 z-10">
            <div className="relative w-32 h-32 mb-4">
              <div className="absolute inset-0 border-4 border-dashed border-cognition/30 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-2 border-4 border-cognition rounded-full"></div>
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary to-cognition rounded-full m-3 shadow-glow">
                <ShieldCheck className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -bottom-2 inset-x-0 flex justify-center">
                <div className="bg-cognition text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg tracking-wider uppercase border border-white/20">
                  IronGate
                </div>
              </div>
            </div>
            <p className="text-sm text-on-surface-muted mt-4">Your current status is: <span className="font-semibold text-cognition">Chief</span></p>
          </div>

          <div className="flex items-center justify-between text-sm font-bold mt-2">
            <span>Next rank</span>
            <span className="text-primary tracking-wide uppercase">Commander</span>
          </div>

          <div className="space-y-3 z-10 w-full mb-2">
            {nextGoals.map((goal, i) => {
              const bgProgress = goal.progress.replace("%", "");
              return (
                <div key={i} className="bg-surface-container rounded-2xl p-4 flex flex-col gap-3 justify-center border border-border hover:border-primary/30 transition-colors relative overflow-hidden group">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 z-10", goal.bg, goal.color)}>
                      <goal.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0 z-10">
                      <p className="text-sm font-bold text-on-surface truncate">{goal.title}</p>
                      <p className="text-xs text-on-surface-muted mt-0.5 truncate">{goal.subtitle}</p>
                    </div>
                    <div className="text-sm font-bold z-10">{goal.progress}</div>
                  </div>
                  {/* Progress Line */}
                  <div className="h-1.5 w-full bg-border rounded-full overflow-hidden mt-1 z-10">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-1000", goal.color.replace('text-', 'bg-'))} 
                      style={{ width: goal.progress }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Stats & Banner */}
        <div className="flex flex-col gap-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="bg-surface rounded-3xl p-6 border border-border shadow-glass relative overflow-hidden group">
                <div className="absolute right-0 top-0 w-24 h-24 bg-primary/5 blur-2xl rounded-full group-hover:bg-primary/10 transition-colors"></div>
                <div className="flex items-center gap-3 mb-4 text-on-surface-muted">
                  <stat.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{stat.label}</span>
                </div>
                <div className="text-3xl font-display font-bold tracking-tight text-on-surface">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Banner */}
          <div className="bg-gradient-to-r from-[#4f46e5] to-[#db2777] rounded-3xl p-8 text-white shadow-glow relative overflow-hidden min-h-[220px] flex items-center">
            {/* Background decorative circles */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] border-4 border-white/10 rounded-full -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 right-10 w-[200px] h-[200px] bg-white/20 blur-3xl rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 blur-xl rounded-full"></div>
            
            <div className="relative z-10 max-w-sm drop-shadow-md">
              <h2 className="text-3xl font-display font-bold mb-2">Durable Sandbox 2.0</h2>
              <p className="text-white/80 font-medium mb-6">January 13, 2026</p>
              <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white px-6 py-2.5 rounded-xl font-semibold transition-all">
                More info
              </button>
            </div>
          </div>

          {/* List Events */}
          <div className="bg-surface rounded-3xl border border-border shadow-glass overflow-hidden flex-1">
            <div className="divide-y divide-border/50">
              {[
                { title: "Durable Sandbox 2.0 release", date: "Dec 12, 2025", time: "09:43", amount: "14.50" },
                { title: "New Agent integration (GPT-4.5)", date: "Dec 11, 2025", time: "08:43", amount: null }
              ].map((item, i) => (
                <div key={i} className="p-4 md:p-6 flex items-center justify-between group hover:bg-surface-container/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center border border-border">
                      <Zap className="w-5 h-5 text-cognition" />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface group-hover:text-primary transition-colors">{item.title}</p>
                      <p className="text-xs text-on-surface-muted mt-0.5">System notification</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs font-semibold text-on-surface-muted uppercase">{item.date}</p>
                      <p className="text-xs text-on-surface-muted">{item.time}</p>
                    </div>
                    {item.amount && (
                      <div className="font-mono text-sm font-bold">{item.amount}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
