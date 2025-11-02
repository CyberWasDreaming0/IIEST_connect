"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { db } from "@/lib/db"
import { useRouter } from "next/navigation"

export default function EventsList() {
  const router = useRouter()
  const events = db.events.getAll()
  const upcomingEvents = events.slice(0, 3)

  const handleRegister = () => {
    router.push("/events")
  }

  return (
    <Card className="p-4 border border-border">
      <h3 className="font-bold mb-4">Upcoming Events</h3>
      <div className="space-y-4">
        {upcomingEvents.map((event) => (
          <div key={event.id} className="pb-4 border-b border-border last:border-b-0 last:pb-0">
            <p className="font-semibold text-sm">{event.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{new Date(event.date).toLocaleDateString()}</p>
            <p className="text-xs text-muted-foreground">{event.location}</p>
            <Button size="sm" variant="outline" className="mt-2 w-full text-xs bg-transparent" onClick={handleRegister}>
              Register
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}
