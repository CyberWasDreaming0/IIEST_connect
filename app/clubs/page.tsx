"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import { db, type User, type Club } from "@/lib/db"
import Sidebar from "@/components/sidebar"

export default function ClubsPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [clubs, setClubs] = useState<Club[]>([])

  useEffect(() => {
    const user = auth.getCurrentUser()
    if (!user) {
      router.push("/login")
      return
    }
    setCurrentUser(user)
    setClubs(db.clubs.getAll())
  }, [router])

  const handleJoinClub = (clubId: string) => {
    if (!currentUser) return

    db.clubs.join(currentUser.id, clubId)
    setClubs(db.clubs.getAll())
  }

  const handleLeaveClub = (clubId: string) => {
    if (!currentUser) return

    db.clubs.leave(currentUser.id, clubId)
    setClubs(db.clubs.getAll())
  }

  const handleClubClick = (clubId: string) => {
    router.push(`/clubs/${clubId}`)
  }

  if (!currentUser) return null

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentUser={currentUser} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Campus Clubs</h1>
            <p className="text-muted-foreground">Join communities and explore student organizations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {clubs.map((club) => (
              <Card
                key={club.id}
                className="border border-border cursor-pointer hover:shadow-lg transition overflow-hidden"
                onClick={() => handleClubClick(club.id)}
              >
                <div className="bg-gradient-to-br from-accent/10 to-primary/10 h-40">
                  <img
                    src={club.image || `/placeholder.svg?height=160&width=300&query=${encodeURIComponent(club.name)}`}
                    alt={club.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold mb-2">{club.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{club.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">{club.members.length} members</span>
                    <Button
                      size="sm"
                      className={club.members.includes(currentUser.id) ? "bg-primary" : "bg-accent"}
                      onClick={(e) => {
                        e.stopPropagation()
                        if (club.members.includes(currentUser.id)) {
                          handleLeaveClub(club.id)
                        } else {
                          handleJoinClub(club.id)
                        }
                      }}
                    >
                      {club.members.includes(currentUser.id) ? "Joined" : "Join"}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
