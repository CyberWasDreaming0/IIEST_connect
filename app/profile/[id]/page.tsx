"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import { db, type User } from "@/lib/db"
import Sidebar from "@/components/sidebar"

export default function ProfilePage() {
  const router = useRouter()
  const params = useParams()
  const userId = params.id as string
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [profileUser, setProfileUser] = useState<User | null>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const user = auth.getCurrentUser()
    if (!user) {
      router.push("/login")
      return
    }
    setCurrentUser(user)

    const profile = db.users.getById(userId)
    if (profile) {
      setProfileUser(profile)
      setIsFollowing(user.following.includes(userId))
    }
  }, [userId, router])

  const handleFollowClick = async () => {
    if (!currentUser || !profileUser) return

    setIsLoading(true)
    try {
      if (isFollowing) {
        db.users.unfollow(currentUser.id, profileUser.id)
      } else {
        db.users.follow(currentUser.id, profileUser.id)
      }

      const updatedCurrentUser = db.users.getById(currentUser.id)
      const updatedProfileUser = db.users.getById(profileUser.id)

      if (updatedCurrentUser && updatedProfileUser) {
        auth.setCurrentUser(updatedCurrentUser)
        setCurrentUser(updatedCurrentUser)
        setProfileUser(updatedProfileUser)
        setIsFollowing(updatedCurrentUser.following.includes(profileUser.id))
      }
    } finally {
      setIsLoading(false)
    }
  }

  if (!currentUser || !profileUser) return null

  const isOwnProfile = currentUser.id === profileUser.id

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentUser={currentUser} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-6">
          {/* Profile Header */}
          <Card className="mb-6 p-6 border border-border">
            <div className="flex gap-6 mb-6">
              <img
                src={profileUser.photo || "/placeholder.svg?key=user"}
                alt={profileUser.name}
                className="w-24 h-24 rounded-full object-cover"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{profileUser.name}</h1>
                <p className="text-muted-foreground mb-4">
                  {profileUser.branch} • Year {profileUser.year}
                </p>
                <p className="mb-4">{profileUser.bio}</p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-center">
                    <p className="font-bold text-lg">{profileUser.followers.length}</p>
                    <p className="text-sm text-muted-foreground">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-lg">{profileUser.following.length}</p>
                    <p className="text-sm text-muted-foreground">Following</p>
                  </div>
                </div>
                {!isOwnProfile && (
                  <Button
                    onClick={handleFollowClick}
                    disabled={isLoading}
                    className={`${
                      isFollowing
                        ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        : "bg-accent hover:bg-accent/90"
                    }`}
                  >
                    {isLoading ? "Loading..." : isFollowing ? "Following" : "Follow"}
                  </Button>
                )}
              </div>
            </div>

            {/* Badges */}
            {profileUser.badges.length > 0 && (
              <div className="border-t border-border pt-4">
                <h3 className="font-bold mb-3">Achievements</h3>
                <div className="flex flex-wrap gap-3">
                  {profileUser.badges.map((badge, idx) => (
                    <div
                      key={idx}
                      className="bg-yellow-100 dark:bg-yellow-900/30 px-3 py-1 rounded-full text-sm font-medium text-black"
                    >
                      🏆 {badge}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* About & Interests */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 border border-border">
              <h3 className="font-bold mb-3">About</h3>
              <p className="text-muted-foreground">{profileUser.personality}</p>
            </Card>

            <Card className="p-6 border border-border">
              <h3 className="font-bold mb-3">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {profileUser.interests.map((interest, idx) => (
                  <span key={idx} className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">
                    {interest}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
