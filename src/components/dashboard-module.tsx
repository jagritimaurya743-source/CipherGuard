
"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { Activity, ShieldCheck, Zap, AlertCircle, Terminal, Globe, UserX, Cpu } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { NetworkChart } from "@/components/network-chart"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const initialLogs = [
  { id: 1, type: 'warning', msg: 'Suspicious login attempt from 192.168.1.45', time: '2m ago' },
  { id: 2, type: 'info', msg: 'Firewall rules updated successfully', time: '5m ago' },
  { id: 3, type: 'critical', msg: 'Potential SQL Injection attempt blocked on /api/v1/auth', time: '12m ago' },
  { id: 4, type: 'info', msg: 'System backup completed (45.2 GB)', time: '20m ago' },
  { id: 5, type: 'warning', msg: 'High bandwidth usage detected on Port 443', time: '25m ago' },
]

export function DashboardModule() {
  const [logs, setLogs] = useState(initialLogs)

  // Simulate live logs
  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        type: Math.random() > 0.7 ? 'critical' : Math.random() > 0.4 ? 'warning' : 'info',
        msg: `Routine heartbeat check - Node ${Math.floor(Math.random() * 99)} online`,
        time: 'Just now'
      }
      setLogs(prev => [newLog, ...prev].slice(0, 10))
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Network Overview</h1>
          <p className="text-muted-foreground">Live security diagnostics and traffic profiling</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 px-3 py-1 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            LIVE STATUS
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={<Activity className="text-accent" />} label="Avg Traffic" value="1.2 GB/s" trend="+5.2%" />
        <StatsCard icon={<ShieldCheck className="text-primary" />} label="Threats Blocked" value="142" trend="+12" />
        <StatsCard icon={<Zap className="text-yellow-500" />} label="Latency" value="18ms" trend="-2ms" />
        <StatsCard icon={<UserX className="text-destructive" />} label="Failed Logins" value="28" trend="+4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-panel">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Cpu className="h-5 w-5 text-primary" />
              Real-time Traffic Ingress/Egress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <NetworkChart />
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Terminal className="h-5 w-5 text-accent" />
              Live Security Feed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px] w-full pr-4">
              <div className="space-y-4">
                {logs.map(log => (
                  <div key={log.id} className="group relative flex gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                    <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${log.type === 'critical' ? 'bg-destructive' : log.type === 'warning' ? 'bg-yellow-500' : 'bg-accent'}`} />
                    <div className="space-y-1">
                      <p className="text-xs font-medium leading-none group-hover:text-foreground text-muted-foreground transition-colors">
                        {log.msg}
                      </p>
                      <p className="text-[10px] text-muted-foreground/60">
                        {log.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatsCard({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string, trend: string }) {
  return (
    <Card className="glass-panel hover:bg-card/80 transition-all border-white/5">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 rounded-lg bg-background/50 border border-white/5">
            {icon}
          </div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${trend.startsWith('+') ? 'text-accent bg-accent/10' : 'text-primary bg-primary/10'}`}>
            {trend}
          </span>
        </div>
        <div className="space-y-1">
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</p>
        </div>
      </CardContent>
    </Card>
  )
}
