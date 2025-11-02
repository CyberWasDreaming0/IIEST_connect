"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { auth } from "@/lib/auth"
import { db, type User, type Club, type Post } from "@/lib/db"
import Sidebar from "@/components/sidebar"
import PostFeed from "@/components/post-feed"
import { ArrowLeft } from "lucide-react"

export default function ClubDetailPage() {
  const router = useRouter()
  const params = useParams()
  const clubId = params.id as string

  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [club, setClub] = useState<Club | null>(null)
  const [clubPosts, setClubPosts] = useState<Post[]>([])
  const [newPostContent, setNewPostContent] = useState("")
  const [newPostImage, setNewPostImage] = useState("")

  useEffect(() => {
    const user = auth.getCurrentUser()
    if (!user) {
      router.push("/login")
      return
    }
    setCurrentUser(user)

    const clubData = db.clubs.getById(clubId)
    if (!clubData) {
      router.push("/clubs")
      return
    }

    setClub(clubData)
    setClubPosts(db.posts.getByClubId(clubId))
  }, [clubId, router])

  const handleCreatePost = () => {
    if (!currentUser || !newPostContent.trim()) return

    const newPost = db.posts.create({
      userId: currentUser.id,
      content: newPostContent,
      image: newPostImage || undefined,
      clubId: clubId,
    })

    setClubPosts([newPost, ...clubPosts])
    setNewPostContent("")
    setNewPostImage("")
  }

  const handleJoinClub = () => {
    if (!currentUser || !club) return
    db.clubs.join(currentUser.id, club.id)
    setClub({ ...club, members: [...club.members, currentUser.id] })
  }

  const handleLeaveClub = () => {
    if (!currentUser || !club) return
    db.clubs.leave(currentUser.id, club.id)
    setClub({ ...club, members: club.members.filter((id) => id !== currentUser.id) })
  }

  if (!currentUser || !club) return null

  const members = club.members.map((id) => db.users.getById(id)).filter(Boolean) as User[]
  const isMember = club.members.includes(currentUser.id)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentUser={currentUser} />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          {/* Club Header */}
          <div className="sticky top-0 bg-background/80 backdrop-blur border-b border-border z-10">
            <div className="p-4 flex items-center gap-4">
              <button
                onClick={() => router.push("/clubs")}
                className="flex items-center gap-2 hover:text-accent transition"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>
              <h1 className="text-2xl font-bold">{club.name}</h1>
            </div>
          </div>

          <div className="p-6 border-b border-border">
            <div className="flex gap-6 mb-6">
              <img
                src={club.image || `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(club.name)}`}
                alt={club.name}
                className="w-32 h-32 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="text-muted-foreground mb-4">{club.description}</p>

                {club.focus_areas && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold mb-2">Focus Areas:</p>
                    <div className="flex flex-wrap gap-2">
                      {club.focus_areas.map((area) => (
                        <span key={area} className="px-3 py-1 bg-accent/20 rounded-full text-xs">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <Button className="bg-accent hover:bg-accent/90" onClick={isMember ? handleLeaveClub : handleJoinClub}>
                  {isMember ? "Leave Club" : "Join Club"}
                </Button>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3">Members ({members.length})</p>
              <div className="flex flex-wrap gap-3">
                {members.map((member) => (
                  <div key={member.id} className="flex items-center gap-2 bg-muted p-2 rounded-lg">
                    <img
                      src={member.photo || "/placeholder.svg?key=user"}
                      alt={member.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs">{member.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Create Post Section */}
          {isMember && (
            <Card className="m-6 p-4 border border-border">
              <div className="flex gap-3">
                <img
                  src={currentUser.photo || "/placeholder.svg?key=user"}
                  alt="Your profile"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <Input
                    placeholder="Share something with the club..."
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    className="mb-3 border-border"
                  />
                  <Input
                    placeholder="Image URL (optional)"
                    value={newPostImage}
                    onChange={(e) => setNewPostImage(e.target.value)}
                    className="mb-3 border-border"
                  />
                  <Button
                    className="bg-accent hover:bg-accent/90"
                    onClick={handleCreatePost}
                    disabled={!newPostContent.trim()}
                  >
                    Post
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Club Posts */}
          <div className="mt-6 mb-6">
            {clubPosts.length > 0 ? (
              <PostFeed posts={clubPosts} currentUser={currentUser} />
            ) : (
              <Card className="p-8 text-center border border-border">
                <p className="text-muted-foreground mb-4">No posts yet in this club</p>
                {isMember ? (
                  <p className="text-sm text-muted-foreground">Be the first to share something!</p>
                ) : (
                  <p className="text-sm text-muted-foreground">Join the club to see and create posts</p>
                )}
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
