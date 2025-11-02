"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import type { User } from "@/lib/db"
import { auth } from "@/lib/auth"

interface SidebarProps {
  currentUser: User
}

export default function Sidebar({ currentUser }: SidebarProps) {
  const router = useRouter()

  const handleLogout = () => {
    auth.setCurrentUser(null)
    router.push("/")
  }

  const menuItems = [
    { label: "Home", href: "/home", icon: "🏠" },
    { label: "Profile", href: `/profile/${currentUser.id}`, icon: "👤" },
    { label: "Find Your Peer", href: "/find-peers", icon: "🔍" },
    { label: "Clubs", href: "/clubs", icon: "🎯" },
    { label: "Events", href: "/events", icon: "📅" },
    { label: "Campus Map", href: "/explore-campus", icon: "🗺️" },
    { label: "Classrooms", href: "/classrooms", icon: "🎓" },
    { label: "Badges", href: "/badges", icon: "🏆" },
  ]

  return (
    <aside className="w-64 border-r border-border p-6 overflow-y-auto hidden md:block">
      <Link href="/" className="text-2xl font-bold text-primary mb-8 block">
        IIEST CONNECT
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={currentUser.photo || "/placeholder.svg?key=user"}
            alt={currentUser.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-bold text-sm">{currentUser.name}</p>
            <p className="text-xs text-muted-foreground">{currentUser.branch}</p>
          </div>
        </div>
      </div>

      <nav className="space-y-2 mb-8">
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button variant="ghost" className="w-full justify-start text-lg">
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>

      <Button
        onClick={handleLogout}
        variant="outline"
        className="w-full border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
      >
        Log Out
      </Button>
    </aside>
  )
}
