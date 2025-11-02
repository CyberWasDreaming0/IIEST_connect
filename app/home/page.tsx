"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { auth } from "@/lib/auth"
import { db, type User, type Post } from "@/lib/db"
import Sidebar from "@/components/sidebar"
import PostFeed from "@/components/post-feed"
import EventsList from "@/components/events-list"

export default function HomePage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [newPostContent, setNewPostContent] = useState("")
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
    setPosts(db.posts.getAll())
    setFollowingUsers(new Set(user.following))
    setLoading(false)
  }, [router])

  const handlePostCreate = () => {
    if (!newPostContent.trim() || !currentUser) return

    const newPost = db.posts.create({
      userId: currentUser.id,
      content: newPostContent,
    })

    setPosts(db.posts.getAll())
    setNewPostContent("")
  }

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

  const filteredPosts = posts.filter((post) => {
    if (!searchQuery.trim()) return true

    const query = searchQuery.toLowerCase()
    const author = db.users.getById(post.userId)

    return (
      post.content.toLowerCase().includes(query) ||
      author?.name.toLowerCase().includes(query) ||
      author?.interests?.some((interest) => interest.toLowerCase().includes(query)) ||
      author?.branch.toLowerCase().includes(query)
    )
  })

  if (loading) return null
  if (!currentUser) return null

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <Sidebar currentUser={currentUser} />

      {/* Main Feed */}
      <div className="flex-1 overflow-y-auto border-r border-border">
        <div className="max-w-2xl">
          {/* Create Post */}
          <Card className="border-b border-border rounded-none border-r-0 border-l-0 p-4 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
            <div className="flex gap-4">
              <img
                src={currentUser.photo || "/placeholder.svg?key=user"}
                alt="Profile"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <textarea
                  placeholder="What's on your mind?"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="w-full p-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                  rows={3}
                />
                <div className="flex justify-end gap-2 mt-3">
                  <Button variant="ghost">Upload Image</Button>
                  <Button onClick={handlePostCreate} className="bg-accent" disabled={!newPostContent.trim()}>
                    Post
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Posts Feed */}
          <PostFeed posts={filteredPosts} currentUser={currentUser} />
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 border-l border-border overflow-y-auto hidden lg:block">
        <div className="p-4 space-y-6">
          <Input
            placeholder="Search people or interests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-border"
          />

          {/* Upcoming Events */}
          <EventsList />

          {/* Suggestions */}
          <Card className="p-4 border border-border">
            <h3 className="font-bold mb-4">People to Follow</h3>
            <div className="space-y-3">
              {db.users
                .getAll()
                .filter((u) => u.id !== currentUser.id)
                .slice(0, 3)
                .map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={user.photo || "/placeholder.svg?key=user"}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="text-sm">
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.branch}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs bg-transparent"
                      onClick={() => handleFollow(user.id)}
                    >
                      {followingUsers.has(user.id) ? "Following" : "Follow"}
                    </Button>
                  </div>
                ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
