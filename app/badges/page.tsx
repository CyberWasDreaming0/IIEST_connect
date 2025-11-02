"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import type { User } from "@/lib/db"
import Sidebar from "@/components/sidebar"

interface Badge {
  id: string
  name: string
  description: string
  icon: string
  category: string
  rarity: "common" | "uncommon" | "rare" | "epic"
  earnedBy?: string[]
}

const allBadges: Badge[] = [
  {
    id: "first_post",
    name: "First Steps",
    description: "Created your first post on campus",
    icon: "🚀",
    category: "Social",
    rarity: "common",
  },
  {
    id: "treasure_hunt",
    name: "Treasure Hunt Champion",
    description: "Won the annual treasure hunt competition",
    icon: "🏆",
    category: "Event",
    rarity: "epic",
    earnedBy: ["1"],
  },
  {
    id: "tech_event_winner",
    name: "Tech Event Winner",
    description: "Won a technology-related campus event",
    icon: "🏅",
    category: "Achievement",
    rarity: "rare",
    earnedBy: ["1"],
  },
  {
    id: "club_founder",
    name: "Club Founder",
    description: "Founded a new campus club",
    icon: "⭐",
    category: "Leadership",
    rarity: "rare",
  },
  {
    id: "mentee",
    name: "Mentee",
    description: "Completed a mentorship program",
    icon: "📚",
    category: "Learning",
    rarity: "uncommon",
  },
  {
    id: "event_organizer",
    name: "Event Organizer",
    description: "Organized 3 or more campus events",
    icon: "📋",
    category: "Leadership",
    rarity: "uncommon",
  },
  {
    id: "robotics_winner",
    name: "Robowars Winner",
    description: "Won the Robowars robotics competition",
    icon: "🤖",
    category: "Competition",
    rarity: "epic",
    earnedBy: ["3"],
  },
  {
    id: "ctf_champion",
    name: "Capture the Flag Winner",
    description: "Won the annual CTF cybersecurity competition",
    icon: "🚩",
    category: "Competition",
    rarity: "epic",
    earnedBy: ["3"],
  },
  {
    id: "innovation_winner",
    name: "Innovation Challenge Winner",
    description: "Won the campus innovation challenge",
    icon: "💡",
    category: "Competition",
    rarity: "rare",
    earnedBy: ["6"],
  },
  {
    id: "sustainability_advocate",
    name: "Sustainability Advocate",
    description: "Participated in environmental initiatives",
    icon: "🌱",
    category: "Community",
    rarity: "uncommon",
  },
  {
    id: "social_butterfly",
    name: "Social Butterfly",
    description: "Connected with 50+ people on campus",
    icon: "🦋",
    category: "Social",
    rarity: "uncommon",
  },
  {
    id: "early_adopter",
    name: "Early Adopter",
    description: "Joined Campus Connect in the first week",
    icon: "⏱️",
    category: "Social",
    rarity: "rare",
  },
]

const categories = ["All", "Social", "Event", "Achievement", "Leadership", "Learning", "Competition", "Community"]

export default function BadgesPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("All")

  useEffect(() => {
    const user = auth.getCurrentUser()
    if (!user) {
      router.push("/login")
      return
    }
    setCurrentUser(user)
  }, [router])

  if (!currentUser) return null

  const userBadges = currentUser.badges
  const filteredBadges =
    selectedCategory === "All" ? allBadges : allBadges.filter((badge) => badge.category === selectedCategory)

  const getBadgeRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 dark:bg-gray-900/30 border-gray-300 dark:border-gray-700"
      case "uncommon":
        return "bg-green-100 dark:bg-green-900/30 border-green-300 dark:border-green-700"
      case "rare":
        return "bg-blue-100 dark:bg-blue-900/30 border-blue-300 dark:border-blue-700"
      case "epic":
        return "bg-purple-100 dark:bg-purple-900/30 border-purple-300 dark:border-purple-700"
      default:
        return "bg-gray-100 border-gray-300"
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentUser={currentUser} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Achievement Badges</h1>
            <p className="text-muted-foreground">Earn badges by participating in campus activities and competitions</p>
            <div className="mt-4">
              <p className="text-sm">
                <span className="font-bold">{userBadges.length}</span> badge
                {userBadges.length !== 1 ? "s" : ""} earned
              </p>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Badges Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredBadges.map((badge) => {
              const isEarned = userBadges.includes(badge.name)
              return (
                <Card
                  key={badge.id}
                  className={`p-4 border-2 transition ${
                    isEarned ? `${getBadgeRarityColor(badge.rarity)}` : "bg-muted/30 border-muted opacity-50"
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-5xl mb-3 ${isEarned ? "" : "grayscale opacity-50"}`}>{badge.icon}</div>
                    <h3 className="font-bold text-sm mb-1 text-black dark:text-white">{badge.name}</h3>
                    <p className="text-xs text-black dark:text-white/80 mb-3 font-semibold">{badge.description}</p>
                    <span className="text-xs font-medium text-black dark:text-white">
                      {isEarned ? "✓ Earned" : "Locked"}
                    </span>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Badge Legend */}
          <Card className="mt-8 p-6 border border-border">
            <h3 className="font-bold mb-4">Rarity Levels</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(["common", "uncommon", "rare", "epic"] as const).map((rarity) => (
                <div key={rarity} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded ${getBadgeRarityColor(rarity)}`} />
                  <span className="text-sm font-medium capitalize">{rarity}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
