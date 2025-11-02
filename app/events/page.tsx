"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import { db, type User, type Event } from "@/lib/db"
import Sidebar from "@/components/sidebar"

export default function EventsPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [events, setEvents] = useState<Event[]>([])

  useEffect(() => {
    const user = auth.getCurrentUser()
    if (!user) {
      router.push("/login")
      return
    }
    setCurrentUser(user)
    setEvents(db.events.getAll())
  }, [router])

  if (!currentUser) return null

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentUser={currentUser} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6">
          <h1 className="text-4xl font-bold mb-8">Campus Events</h1>

          <div className="grid gap-6">
            {events.map((event) => (
              <Card key={event.id} className="p-6 border border-border hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">{event.title}</h2>
                    <p className="text-muted-foreground mt-1">{event.description}</p>
                  </div>
                  {event.registerLink ? (
                    <Button
                      onClick={() => window.open(event.registerLink, "_blank")}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Register
                    </Button>
                  ) : event.needsOnSpotRegistration ? (
                    <Button disabled className="bg-amber-500 hover:bg-amber-600 text-black font-semibold">
                      On Spot Registration
                    </Button>
                  ) : (
                    <Button disabled className="bg-muted">
                      No Registration
                    </Button>
                  )}
                </div>

                <div className="flex gap-6 text-sm text-muted-foreground">
                  <span>📅 {new Date(event.date).toLocaleDateString()}</span>
                  <span>📍 {event.location}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
