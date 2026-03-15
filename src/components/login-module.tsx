
"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { Shield, Lock, Mail, ArrowRight, Eye, EyeOff, CheckCircle2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"

export function LoginModule() {
  const [step, setStep] = useState<'login' | 'otp'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [otp, setOtp] = useState('')
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const calculateStrength = (pass: string) => {
    let score = 0
    if (pass.length > 8) score += 25
    if (/[A-Z]/.test(pass)) score += 25
    if (/[0-9]/.test(pass)) score += 25
    if (/[^A-Za-z0-9]/.test(pass)) score += 25
    return score
  }

  useEffect(() => {
    setPasswordStrength(calculateStrength(password))
  }, [password])

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast({
        title: "Validation Error",
        description: "Please enter both email and password.",
        variant: "destructive"
      })
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setStep('otp')
      toast({
        title: "2FA Required",
        description: "A verification code has been sent to your email.",
      })
    }, 1500)
  }

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (otp.length !== 6) {
      toast({
        title: "Invalid Code",
        description: "Please enter the 6-digit code sent to your email.",
        variant: "destructive"
      })
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Authenticated",
        description: "Welcome back, Operator.",
      })
    }, 1500)
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-12rem)] animate-fade-in">
      <Card className="w-full max-w-md glass-panel">
        <CardHeader className="space-y-1">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-primary/20 ring-1 ring-primary/40">
              <Shield className="w-8 h-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl text-center font-headline">
            {step === 'login' ? 'System Access' : 'Two-Factor Authentication'}
          </CardTitle>
          <CardDescription className="text-center">
            {step === 'login' ? 'Enter credentials to authorize access' : `Verify access for ${email}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    placeholder="operator@cipherguard.io" 
                    className="pl-10 bg-background/50" 
                    type="email" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Security Key</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    className="pl-10 pr-10 bg-background/50" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {password.length > 0 && (
                  <div className="space-y-1 mt-2">
                    <div className="flex justify-between text-[10px] uppercase tracking-wider font-bold">
                      <span className="text-muted-foreground">Strength Meter</span>
                      <span className={passwordStrength > 50 ? "text-accent" : "text-destructive"}>
                        {passwordStrength === 100 ? 'Secure' : passwordStrength > 50 ? 'Medium' : 'Weak'}
                      </span>
                    </div>
                    <Progress value={passwordStrength} className="h-1 bg-white/5" indicatorClassName={passwordStrength > 75 ? "bg-accent" : passwordStrength > 40 ? "bg-primary" : "bg-destructive"} />
                  </div>
                )}
              </div>
              <Button className="w-full cyber-gradient border-0 hover:opacity-90 transition-opacity" type="submit" disabled={isLoading}>
                {isLoading ? "Validating..." : "Initialize Session"}
                {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="otp">Security Code</Label>
                <Input 
                  id="otp" 
                  placeholder="0 0 0 0 0 0" 
                  className="text-center text-2xl tracking-[0.5rem] bg-background/50 h-14" 
                  maxLength={6}
                  required 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                />
                <p className="text-xs text-muted-foreground text-center">
                  Verification code expires in 4:59
                </p>
              </div>
              <Button className="w-full cyber-gradient border-0" type="submit" disabled={isLoading}>
                {isLoading ? "Verifying..." : "Verify Identity"}
              </Button>
              <Button variant="ghost" className="w-full text-xs" onClick={() => setStep('login')} disabled={isLoading}>
                Back to Login
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <div className="flex items-center gap-2 p-2 rounded bg-primary/10 border border-primary/20 w-full">
            <Shield className="w-3 h-3 text-primary shrink-0" />
            <span className="text-[10px] text-muted-foreground">CipherGuard SSL Encryption Active (AES-256)</span>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
