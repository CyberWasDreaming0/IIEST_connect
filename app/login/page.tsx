"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { db } from "@/lib/db"
import { auth } from "@/lib/auth"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Simulate network delay
    setTimeout(() => {
      const users = db.users.getAll()
      const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase())

      if (!user) {
        setError("User not found. Try: suraj@students.iiests.ac.in or any other demo account.")
        setLoading(false)
        return
      }

      auth.setCurrentUser(user)
      setLoading(false)
      router.push("/home")
    }, 500)
  }

  const demoAccounts = [
    "suraj@students.iiests.ac.in",
    "priya@students.iiests.ac.in",
    "aman@students.iiests.ac.in",
    "neha@students.iiests.ac.in",
    "vikram@students.iiests.ac.in",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border border-border">
        <div className="p-8">
          <Link href="/" className="text-2xl font-bold text-primary mb-6 block">
            IIEST CONNECT
          </Link>

          <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
          <p className="text-muted-foreground mb-6">Log in to your account</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">College Email</label>
              <Input
                type="email"
                placeholder="your.name@students.iiests.ac.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
            <p className="text-xs font-medium text-muted-foreground mb-2">Demo Accounts:</p>
            <div className="space-y-1">
              {demoAccounts.map((account) => (
                <button
                  key={account}
                  onClick={() => setEmail(account)}
                  className="block w-full text-left text-xs text-accent hover:underline truncate"
                >
                  {account}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="text-accent hover:underline">
              Sign up
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}
