"use client";

import { useTheme } from "next-themes";
import { Bell, Moon, Sun, Search, Menu, Command, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

export function TopCommandBar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <header className="h-[72px] px-6 flex items-center justify-between border-b border-border bg-glass backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <button className="p-2 md:hidden text-on-surface-muted hover:text-on-surface transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        
        {/* Workspace Selectors mimicking USD / Eng dropdowns from image */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-surface-container rounded-lg border border-border/50 text-sm font-semibold hover:bg-surface-container-high transition-colors text-on-surface">
            <span>DurableHQ</span>
            <ChevronDown className="w-4 h-4 text-on-surface-muted" />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-surface-container rounded-lg border border-border/50 text-sm font-semibold hover:bg-surface-container-high transition-colors text-on-surface">
            <span>Production</span>
            <ChevronDown className="w-4 h-4 text-on-surface-muted" />
          </button>
        </div>

        {/* Search Bar / Command */}
        <div className="hidden md:flex flex-1 max-w-md items-center gap-2 px-3 py-1.5 bg-surface-container rounded-lg border border-border/50 text-sm text-on-surface-muted focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all ml-4">
          <Search className="w-4 h-4" />
          <input
            type="text"
            placeholder="Search / Command..."
            className="bg-transparent border-none outline-none flex-1 placeholder:text-on-surface-muted/50 text-on-surface"
          />
          <div className="flex items-center gap-1 text-[10px] font-mono bg-surface-container-high px-1.5 py-0.5 rounded text-on-surface-muted">
            <Command className="w-3 h-3" />K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 ml-4 shrink-0">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-full hover:bg-surface-container text-on-surface-muted hover:text-on-surface transition-colors border border-border/50 bg-surface shadow-sm relative"
          aria-label="Toggle theme"
        >
          {mounted ? (
            theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )
          ) : (
            <div className="w-4 h-4" />
          )}
        </button>

        <button className="p-2 rounded-full hover:bg-surface-container text-on-surface-muted hover:text-on-surface transition-colors border border-border/50 bg-surface shadow-sm relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-background"></span>
        </button>

        <div className="h-8 w-[1px] bg-border mx-2"></div>

        <button className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-surface-container transition-colors border border-transparent hover:border-border/50">
          <div className="flex flex-col items-end hidden sm:flex text-right">
            <span className="text-sm font-bold text-on-surface leading-tight">Yehor</span>
            <span className="text-xs font-semibold text-on-surface-muted">Admin User</span>
          </div>
          <Image
            src="https://picsum.photos/seed/yehor/100/100"
            alt="User profile"
            width={36}
            height={36}
            className="rounded-full ring-2 ring-surface border border-border shadow-sm object-cover"
            referrerPolicy="no-referrer"
          />
        </button>
      </div>
    </header>
  );
}
