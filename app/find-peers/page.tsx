"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { auth } from "@/lib/auth"
import { db, type User } from "@/lib/db"
import Sidebar from "@/components/sidebar"

export default function FindPeersPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [suggestedPeers, setSuggestedPeers] = useState<Array<{ user: User; matchScore: number }>>([])
  const [loading, setLoading] = useState(true)
  const [followingUsers, setFollowingUsers] = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const user = auth.getCurrentUser()
    if (!user) {
      router.push("/login")
      return
    }
    setCurrentUser(user)
    setFollowingUsers(new Set(user.following))

    // Calculate peer suggestions based on interests and personality
    const allUsers = db.users.getAll().filter((u) => u.id !== user.id)

    const peersWithScores = allUsers.map((peer) => {
      let matchScore = 0

      // Check shared interests
      const sharedInterests = user.interests.filter((interest) => peer.interests.includes(interest))
      matchScore += sharedInterests.length * 2

      // Check same branch
      if (user.branch === peer.branch) {
        matchScore += 1
      }

      // Check similar year
      const yearDiff = Math.abs(Number.parseInt(user.year) - Number.parseInt(peer.year))
      if (yearDiff <= 1) {
        matchScore += 1
      }

      // Check if personality traits overlap (based on keywords)
      const userTraits = user.personality.toLowerCase().split(" ")
      const peerTraits = peer.personality.toLowerCase().split(" ")
      const sharedTraits = userTraits.filter((trait) => peerTraits.includes(trait))
      matchScore += sharedTraits.length * 0.5

      return { user: peer, matchScore }
    })

    // Sort by match score (descending)
    const sorted = peersWithScores.sort((a, b) => b.matchScore - a.matchScore)
    setSuggestedPeers(sorted)
    setLoading(false)
  }, [router])

  const handleFollow = (userId: string) => {
    if (!currentUser) return

    const isFollowing = followingUsers.has(userId)

    if (isFollowing) {
      db.users.unfollow(currentUser.id, userId)
      followingUsers.delete(userId)
    } else {
      db.users.follow(currentUser.id, userId)
      followingUsers.add(userId)
    }

    const updated = db.users.getById(currentUser.id)
    if (updated) {
      auth.setCurrentUser(updated)
      setCurrentUser(updated)
    }
    setFollowingUsers(new Set(followingUsers))
  }

  const filteredPeers = suggestedPeers.filter(
    (peer) =>
      peer.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      peer.user.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      peer.user.interests.some((interest) => interest.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  if (loading) return null
  if (!currentUser) return null

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentUser={currentUser} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Find Your Peer</h1>
            <p className="text-muted-foreground">Discover fellow IIEST students with shared interests and passions</p>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <Input
              placeholder="Search by name, branch, or interests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-border"
            />
          </div>

          {/* Suggested Peers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPeers.length > 0 ? (
              filteredPeers.map(({ user, matchScore }) => (
                <Card key={user.id} className="border border-border p-4 hover:shadow-lg transition">
                  <div className="text-center mb-4">
                    <img
                      src={user.photo || "/placeholder.svg?key=user"}
                      alt={user.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
                    />
                    <h3 className="font-bold text-lg">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {user.branch} - {user.year} Year
                    </p>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-2">INTERESTS</p>
                    <div className="flex flex-wrap gap-1">
                      {user.interests.slice(0, 3).map((interest) => (
                        <span key={interest} className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-foreground mb-4">{user.bio}</p>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-muted-foreground mb-1">MATCH SCORE</p>
                    <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-accent h-full transition-all"
                        style={{ width: `${Math.min(matchScore * 10, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => router.push(`/profile/${user.id}`)}
                    >
                      View Profile
                    </Button>
                    <Button size="sm" className="flex-1" onClick={() => handleFollow(user.id)}>
                      {followingUsers.has(user.id) ? "Following" : "Follow"}
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">No peers found matching your search</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
