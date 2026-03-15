"use client"

import * as React from "react"
import { Shield, LayoutDashboard, Search, Lock, LogOut, ChevronRight, Menu, Settings } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type NavItem = {
  id: string
  label: string
  icon: React.ElementType
  module: string
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, module: 'dashboard' },
  { id: 'phishing', label: 'URL Scanner', icon: Search, module: 'phishing' },
  { id: 'auth', label: 'Auth Lab', icon: Lock, module: 'auth' },
]

interface SidebarNavProps {
  activeModule: string
  onModuleChange: (id: string) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

export function SidebarNav({ activeModule, onModuleChange, collapsed, onToggleCollapse }: SidebarNavProps) {
  return (
    <aside className={cn(
      "fixed left-0 top-0 z-40 h-screen transition-all duration-300 ease-in-out flex flex-col glass-panel border-r border-white/5",
      collapsed ? "w-20" : "w-64"
    )}>
      <div className="p-6 flex items-center gap-3">
        <div className="p-2 rounded-xl bg-primary cyber-gradient shrink-0">
          <Shield className="w-6 h-6 text-white" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in whitespace-nowrap overflow-hidden">
            <h1 className="text-xl font-headline font-bold text-foreground tracking-tight">CipherGuard</h1>
            <p className="text-[10px] font-bold text-accent tracking-[0.2rem] uppercase -mt-1">Suite v2.4</p>
          </div>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onModuleChange(item.module)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all relative group overflow-hidden",
              activeModule === item.module 
                ? "bg-primary/20 text-primary border border-primary/20" 
                : "text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent"
            )}
          >
            <item.icon className={cn("w-5 h-5 shrink-0 transition-transform group-hover:scale-110", activeModule === item.module ? "text-primary" : "text-muted-foreground")} />
            {!collapsed && <span className="text-sm font-medium animate-fade-in whitespace-nowrap">{item.label}</span>}
            {activeModule === item.module && !collapsed && <ChevronRight className="ml-auto w-4 h-4" />}
            {activeModule === item.module && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5 space-y-2">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground transition-colors">
          <Settings className="w-5 h-5 shrink-0" />
          {!collapsed && <span className="text-sm font-medium whitespace-nowrap">Settings</span>}
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 text-destructive hover:text-destructive/80 transition-colors">
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span className="text-sm font-medium whitespace-nowrap">Log Out</span>}
        </button>
        
        <div className="pt-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onToggleCollapse}
            className="w-full h-10 hover:bg-white/5 text-muted-foreground"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </aside>
  )
}
