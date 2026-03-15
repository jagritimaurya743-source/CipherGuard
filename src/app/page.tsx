"use client"

import { useState } from "react"
import { SidebarNav } from "@/components/sidebar-nav"
import { DashboardModule } from "@/components/dashboard-module"
import { PhishingModule } from "@/components/phishing-module"
import { LoginModule } from "@/components/login-module"
import { Bell, Search, ShieldCheck } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"

export default function Home() {
  const [activeModule, setActiveModule] = useState('dashboard')
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar')

  const renderModule = () => {
    switch(activeModule) {
      case 'dashboard': return <DashboardModule />
      case 'phishing': return <PhishingModule />
      case 'auth': return <LoginModule />
      default: return <DashboardModule />
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav 
        activeModule={activeModule} 
        onModuleChange={setActiveModule} 
        collapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      
      <main className={cn(
        "flex-1 p-8 transition-all duration-300 ease-in-out",
        isSidebarCollapsed ? "ml-20" : "ml-64"
      )}>
        <header className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
          <div className="flex items-center gap-4 w-full max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search threats, logs, or users..." className="pl-10 bg-white/5 border-white/5 h-10 w-full rounded-full focus:ring-primary/50" />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-tighter">Encrypted Session</span>
            </div>
            
            <button className="relative p-2 rounded-full hover:bg-white/5 transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full ring-2 ring-background" />
            </button>
            
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-none">Alex Rivera</p>
                <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Level 4 Admin</p>
              </div>
              <Avatar className="h-10 w-10 border-2 border-primary/20 p-0.5">
                <AvatarImage 
                  src={userAvatar?.imageUrl} 
                  alt="Admin Avatar" 
                  data-ai-hint={userAvatar?.imageHint}
                />
                <AvatarFallback className="bg-primary/10 text-primary">AR</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {renderModule()}
        </div>
      </main>
    </div>
  )
}
