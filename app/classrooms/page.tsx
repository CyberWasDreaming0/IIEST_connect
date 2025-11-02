"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import type { User } from "@/lib/db"
import Sidebar from "@/components/sidebar"
import { Search, MapPin, Clock, Users } from "lucide-react"

interface Classroom {
  id: string
  name: string
  building: string
  floor: string
  capacity: number
  features: string[]
  busyHours: string
  reservationStatus: "available" | "booked" | "maintenance"
}

const classrooms: Classroom[] = [
  {
    id: "a101",
    name: "A-101 Lecture Hall",
    building: "A-Block",
    floor: "Ground Floor",
    capacity: 100,
    features: ["Projector", "Whiteboard", "AC", "WiFi"],
    busyHours: "9 AM - 5 PM",
    reservationStatus: "available",
  },
  {
    id: "a202",
    name: "A-202 Computer Lab",
    building: "A-Block",
    floor: "2nd Floor",
    capacity: 50,
    features: ["50 PCs", "Projector", "AC", "WiFi"],
    busyHours: "10 AM - 4 PM",
    reservationStatus: "booked",
  },
  {
    id: "b105",
    name: "B-105 Study Hall",
    building: "B-Block",
    floor: "1st Floor",
    capacity: 200,
    features: ["Tables", "Chairs", "AC", "WiFi"],
    busyHours: "8 AM - 6 PM",
    reservationStatus: "available",
  },
  {
    id: "c301",
    name: "C-301 Physics Lab",
    building: "C-Block",
    floor: "3rd Floor",
    capacity: 40,
    features: ["Instruments", "Ventilation", "Safety Equipment"],
    busyHours: "2 PM - 5 PM",
    reservationStatus: "available",
  },
  {
    id: "d102",
    name: "D-102 Chemistry Lab",
    building: "D-Block",
    floor: "1st Floor",
    capacity: 35,
    features: ["Fume Hood", "Safety Equipment", "Emergency Exit"],
    busyHours: "1 PM - 4 PM",
    reservationStatus: "maintenance",
  },
  {
    id: "e203",
    name: "E-203 Design Studio",
    building: "E-Block",
    floor: "2nd Floor",
    capacity: 60,
    features: ["Drawing Tables", "Natural Light", "Printing Facilities"],
    busyHours: "10 AM - 6 PM",
    reservationStatus: "available",
  },
]

export default function ClassroomsPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBuilding, setSelectedBuilding] = useState("all")

  useEffect(() => {
    const user = auth.getCurrentUser()
    if (!user) {
      router.push("/login")
      return
    }
    setCurrentUser(user)
  }, [router])

  if (!currentUser) return null

  const buildings = ["all", ...new Set(classrooms.map((c) => c.building))]

  const filteredClassrooms = classrooms.filter((classroom) => {
    const matchesSearch =
      classroom.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      classroom.building.toLowerCase().includes(searchTerm.toLowerCase()) ||
      classroom.features.some((f) => f.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesBuilding = selectedBuilding === "all" || classroom.building === selectedBuilding
    return matchesSearch && matchesBuilding
  })

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentUser={currentUser} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Classroom & Lab Finder</h1>
            <p className="text-muted-foreground">Find and reserve campus classrooms and laboratory spaces</p>
          </div>

          {/* Search & Filters */}
          <Card className="p-6 mb-8 border border-border">
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
                <Input
                  type="text"
                  placeholder="Search classrooms, labs, or features..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background"
                />
              </div>

              {/* Filters */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium block mb-2">Building</label>
                  <select
                    value={selectedBuilding}
                    onChange={(e) => setSelectedBuilding(e.target.value)}
                    className="w-full p-2 rounded border border-border bg-background"
                  >
                    {buildings.map((building) => (
                      <option key={building} value={building}>
                        {building === "all" ? "All Buildings" : building}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </Card>

          {/* Results */}
          {filteredClassrooms.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClassrooms.map((classroom) => (
                <Card key={classroom.id} className="border border-border overflow-hidden hover:shadow-lg transition">
                  <div className="p-6">
                    {/* Header */}
                    <div className="mb-4">
                      <h3 className="text-lg font-bold">{classroom.name}</h3>
                      <p className="text-sm text-muted-foreground">{classroom.building}</p>
                    </div>

                    {/* Details */}
                    <div className="space-y-3 mb-6 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin size={16} />
                        <span>{classroom.floor}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users size={16} />
                        <span>Capacity: {classroom.capacity} people</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock size={16} />
                        <span>{classroom.busyHours}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <p className="text-xs font-medium mb-2">Features:</p>
                      <div className="flex flex-wrap gap-1">
                        {classroom.features.map((feature, idx) => (
                          <span key={idx} className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button
                      className="w-full bg-accent hover:bg-accent/90"
                      onClick={() => {
                        const mapsUrl = `https://www.google.com/maps/search/IIEST+Shibpur+${encodeURIComponent(classroom.name)}`
                        window.open(mapsUrl, "_blank")
                      }}
                    >
                      Direction
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold mb-2">No classrooms found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your search or filters.</p>
              <button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedBuilding("all")
                }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
