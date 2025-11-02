"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"
import { Search, MapPin, Clock, ArrowRight, X } from "lucide-react"

interface Location {
  id: string
  name: string
  category: "building" | "classroom" | "cafe" | "library" | "sports"
  description: string
  floor?: string
  openHours?: string
  popularity: number
  icon: string
  fullDescription?: string
  facilities?: string[]
  image?: string
}

const locations: Location[] = [
  {
    id: "admin",
    name: "Administrative Building",
    category: "building",
    description: "Main administrative offices and registration center",
    fullDescription:
      "The heart of campus administration. Here you'll find all the offices needed for academic and administrative processes.",
    openHours: "9:00 AM - 5:00 PM",
    popularity: 85,
    icon: "🏢",
    facilities: ["Registration Office", "Dean Office", "Finance Department", "Student Services"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=300&fit=crop",
  },
  {
    id: "lib",
    name: "Central Library",
    category: "library",
    description: "Four-story library with study zones and digital resources",
    fullDescription:
      "A state-of-the-art library facility with modern study spaces, extensive collections, and digital resources to support academic excellence.",
    floor: "4 Floors",
    openHours: "8:00 AM - 8:00 PM",
    popularity: 92,
    icon: "📚",
    facilities: ["Reading Rooms", "Computer Labs", "Digital Database", "Quiet Study Zones"],
    image: "https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&h=300&fit=crop",
  },
  {
    id: "cafe1",
    name: "Campus Cafe",
    category: "cafe",
    description: "Coffee and snacks near the main quad",
    fullDescription:
      "A cozy cafe perfect for grabbing your favorite beverage and quick snacks while studying or socializing with friends.",
    openHours: "7:30 AM - 6:00 PM",
    popularity: 88,
    icon: "☕",
    facilities: ["Coffee Bar", "Snacks", "Seating Area", "WiFi"],
    image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=300&fit=crop",
  },
  {
    id: "sports",
    name: "Sports Complex",
    category: "sports",
    description: "Basketball courts, badminton halls, and fitness center",
    fullDescription:
      "Complete sports facilities for recreation and competitive sports. Well-maintained courts and modern equipment.",
    openHours: "6:00 AM - 9:00 PM",
    popularity: 78,
    icon: "⚽",
    facilities: ["Basketball Courts", "Badminton Halls", "Fitness Center", "Locker Rooms"],
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=300&fit=crop",
  },
  {
    id: "class-a1",
    name: "A-Block Classroom (A101)",
    category: "classroom",
    description: "Lecture hall with 100 capacity",
    fullDescription:
      "Modern lecture hall equipped with advanced audio-visual systems for interactive learning experiences.",
    floor: "Ground Floor",
    popularity: 70,
    icon: "🎓",
    facilities: ["Projectors", "Sound System", "AC", "Comfortable Seating"],
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500&h=300&fit=crop",
  },
  {
    id: "class-b2",
    name: "B-Block Lab (B202)",
    category: "classroom",
    description: "Computer lab for programming courses",
    fullDescription:
      "Equipped with latest computers and software for hands-on learning in programming and software development.",
    floor: "2nd Floor",
    popularity: 75,
    icon: "💻",
    facilities: ["High-spec PCs", "Latest Software", "Wi-Fi", "Printing Services"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
  },
  {
    id: "dining",
    name: "Main Dining Hall",
    category: "cafe",
    description: "Full-service dining with multiple cuisine options",
    fullDescription:
      "Large-capacity dining facility offering diverse food options. A great place to meet friends and enjoy meals.",
    openHours: "7:00 AM - 8:00 PM",
    popularity: 90,
    icon: "🍽️",
    facilities: ["Multiple Cuisines", "Large Seating", "Fast Service", "Vegetarian Options"],
    image: "https://images.unsplash.com/photo-1504674900936-f41485b55a9b?w=500&h=300&fit=crop",
  },
  {
    id: "gym",
    name: "Gym & Fitness Center",
    category: "sports",
    description: "State-of-the-art fitness equipment and yoga studio",
    fullDescription:
      "Complete fitness facility with modern equipment, expert trainers, and yoga classes for holistic health.",
    openHours: "6:00 AM - 10:00 PM",
    popularity: 82,
    icon: "💪",
    facilities: ["Cardio Equipment", "Weight Training", "Yoga Studio", "Personal Trainers"],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=300&fit=crop",
  },
]

const categories = [
  { id: "all", name: "All Places", icon: "📍" },
  { id: "building", name: "Buildings", icon: "🏢" },
  { id: "classroom", name: "Classrooms", icon: "🎓" },
  { id: "cafe", name: "Cafes", icon: "☕" },
  { id: "library", name: "Library", icon: "📚" },
  { id: "sports", name: "Sports", icon: "⚽" },
]

export default function ExploreCampus() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)

  const filteredLocations = locations.filter((location) => {
    const matchesSearch =
      location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || location.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
          >
            IIEST CONNECT
          </Link>
          <div className="flex gap-4 items-center">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost">Log In</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-accent hover:bg-accent/90">Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Header Section */}
      <section className="bg-gradient-to-b from-accent/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
            Explore the <span className="text-accent">IIEST Campus</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl text-balance">
            Discover all the buildings, classrooms, cafes, and facilities across campus. Find what you're looking for.
          </p>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="bg-card border-b border-border sticky top-[73px] z-30">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              type="text"
              placeholder="Search locations, classrooms, cafes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background h-12"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === cat.id
                    ? "bg-accent text-accent-foreground shadow-lg"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-6">
          <h2 className="text-3xl font-bold">
            {selectedCategory === "all" ? "All Locations" : categories.find((c) => c.id === selectedCategory)?.name}
          </h2>
          <p className="text-muted-foreground mt-1">
            Showing {filteredLocations.length} of {locations.length} places
          </p>
        </div>

        {filteredLocations.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLocations.map((location) => (
              <div
                key={location.id}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-accent/50 transition-all group cursor-pointer overflow-hidden"
                onClick={() => setSelectedLocation(location)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{location.icon}</div>
                  {location.popularity && (
                    <div className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-semibold">
                      {location.popularity}%
                    </div>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{location.name}</h3>
                <p className="text-muted-foreground mb-4 text-sm line-clamp-2">{location.description}</p>

                {/* Details */}
                <div className="space-y-2 mb-6">
                  {location.floor && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={16} />
                      <span>{location.floor}</span>
                    </div>
                  )}
                  {location.openHours && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock size={16} />
                      <span>{location.openHours}</span>
                    </div>
                  )}
                </div>

                {/* Action */}
                <button className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground py-2 rounded-lg font-semibold transition-all group/btn">
                  View Details
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold mb-2">No locations found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filters to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Details Modal */}
      {selectedLocation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border">
            {/* Header */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={
                  selectedLocation.image ||
                  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&h=400&fit=crop" ||
                  "/placeholder.svg" ||
                  "/placeholder.svg"
                }
                alt={selectedLocation.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedLocation(null)}
                className="absolute top-4 right-4 bg-background/80 backdrop-blur p-2 rounded-full hover:bg-background transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-5xl mb-3">{selectedLocation.icon}</div>
                  <h2 className="text-4xl font-bold mb-2">{selectedLocation.name}</h2>
                </div>
                <div className="text-right">
                  <div className="bg-accent/20 text-accent px-4 py-2 rounded-full text-lg font-semibold">
                    {selectedLocation.popularity}% Popular
                  </div>
                </div>
              </div>

              <p className="text-lg text-muted-foreground mb-6">{selectedLocation.fullDescription}</p>

              {/* Key Details */}
              <div className="grid md:grid-cols-2 gap-6 mb-8 p-6 bg-card rounded-lg border border-border">
                {selectedLocation.floor && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent mt-1" />
                    <div>
                      <p className="font-semibold text-sm text-muted-foreground">Location</p>
                      <p className="text-lg font-bold">{selectedLocation.floor}</p>
                    </div>
                  </div>
                )}
                {selectedLocation.openHours && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent mt-1" />
                    <div>
                      <p className="font-semibold text-sm text-muted-foreground">Hours</p>
                      <p className="text-lg font-bold">{selectedLocation.openHours}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Facilities */}
              {selectedLocation.facilities && selectedLocation.facilities.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">Facilities</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedLocation.facilities.map((facility, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-accent/10 p-3 rounded-lg">
                        <span className="text-accent">✓</span>
                        <span className="font-medium">{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8">
                <Button
                  className="flex-1 bg-accent hover:bg-accent/90 h-12 text-base"
                  onClick={() => {
                    // Create a Google Maps link for the location
                    const mapsUrl = `https://www.google.com/maps/search/IIEST+Shibpur+${encodeURIComponent(selectedLocation.name)}`
                    window.open(mapsUrl, "_blank")
                  }}
                >
                  Direction
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 h-12 text-base bg-transparent"
                  onClick={() => setSelectedLocation(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-muted-foreground mb-4">
            <p>IIEST CONNECT - Shibpur Edition | Connecting the IIEST Shibpur Community</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
