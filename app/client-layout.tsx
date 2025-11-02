"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { initializeDatabase } from "@/lib/db"
import { ThemeProvider } from "next-themes"

function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    initializeDatabase()
  }, [])

  if (!mounted) return null

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      {children}
    </ThemeProvider>
  )
}

export { ClientLayout }
export default ClientLayout
