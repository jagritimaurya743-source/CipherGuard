
"use client"

import * as React from "react"
import { useState } from "react"
import { Search, ShieldAlert, ShieldCheck, Globe, AlertTriangle, Info, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { scanUrl, type PhishingUrlScannerOutput } from "@/ai/flows/phishing-url-scanner"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function PhishingModule() {
  const [url, setUrl] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<PhishingUrlScannerOutput | null>(null)

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url) return
    setIsLoading(true)
    setResult(null)
    try {
      const data = await scanUrl({ url })
      setResult(data)
    } catch (error) {
      console.error("Scan failed", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-slide-up">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-headline font-bold text-foreground">Phishing Intelligence</h1>
        <p className="text-muted-foreground">AI-powered URL behavioral analysis and risk profiling</p>
      </div>

      <Card className="glass-panel overflow-hidden border-primary/20">
        <div className="h-1 cyber-gradient w-full" />
        <CardContent className="pt-6">
          <form onSubmit={handleScan} className="flex gap-2">
            <div className="relative flex-1">
              <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="https://suspicious-domain.com/login" 
                className="pl-10 bg-background/50 h-11"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <Button disabled={isLoading || !url} type="submit" className="bg-primary hover:bg-primary/90 h-11 px-6">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
              {isLoading ? "Analyzing..." : "Start Scan"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
          <Card className="glass-panel border-white/5 col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground font-bold">Threat Level</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-4 py-8">
              <div className="relative flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-white/5"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="58"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 - (364.4 * result.riskScore) / 100}
                    className={result.riskScore > 70 ? "text-destructive" : result.riskScore > 30 ? "text-primary" : "text-accent"}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">{result.riskScore}</span>
                  <span className="text-[10px] text-muted-foreground font-bold uppercase">Risk Score</span>
                </div>
              </div>
              <div className="text-center">
                <p className={`font-bold text-lg ${result.riskScore > 70 ? "text-destructive" : result.riskScore > 30 ? "text-primary" : "text-accent"}`}>
                  {result.riskScore > 70 ? "Critical Threat" : result.riskScore > 30 ? "Moderate Concern" : "Safe Environment"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-panel border-white/5 md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-accent" />
                Analysis Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {result.explanation}
              </p>
              
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Indicators Detected</h4>
                <div className="flex flex-wrap gap-2">
                  {result.phishingIndicators.length > 0 ? result.phishingIndicators.map((indicator, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-bold">
                      <AlertTriangle className="h-3 w-3" />
                      {indicator}
                    </div>
                  )) : (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold">
                      <ShieldCheck className="h-3 w-3" />
                      No malformed patterns identified
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Alert className="bg-background/40 border-white/5">
          <ShieldAlert className="h-4 w-4 text-primary" />
          <AlertTitle className="text-xs font-bold uppercase">Proactive Protection</AlertTitle>
          <AlertDescription className="text-xs text-muted-foreground">
            Our engine checks typosquatting, TLD reputation, and HTTPS certificate validity in real-time.
          </AlertDescription>
        </Alert>
        <Alert className="bg-background/40 border-white/5">
          <Info className="h-4 w-4 text-accent" />
          <AlertTitle className="text-xs font-bold uppercase">Usage Notice</AlertTitle>
          <AlertDescription className="text-xs text-muted-foreground">
            Validation is for educational purposes. Always verify domains via official channels.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  )
}
