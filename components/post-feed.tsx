"use client"

import { useState } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { db, type Post, type User } from "@/lib/db"

interface PostFeedProps {
  posts: Post[]
  currentUser: User
}

export default function PostFeed({ posts, currentUser }: PostFeedProps) {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set())
  const [commentTexts, setCommentTexts] = useState<{ [key: string]: string }>({})

  const handleLike = (postId: string) => {
    const post = db.posts.getById(postId)
    if (!post) return

    const newLikes = new Set(likedPosts)
    if (newLikes.has(postId)) {
      newLikes.delete(postId)
      post.likes = post.likes.filter((id) => id !== currentUser.id)
    } else {
      newLikes.add(postId)
      post.likes.push(currentUser.id)
    }
    setLikedPosts(newLikes)
  }

  const handleToggleComments = (postId: string) => {
    const newExpanded = new Set(expandedComments)
    if (newExpanded.has(postId)) {
      newExpanded.delete(postId)
    } else {
      newExpanded.add(postId)
    }
    setExpandedComments(newExpanded)
  }

  const handleAddComment = (postId: string) => {
    const post = db.posts.getById(postId)
    const commentText = commentTexts[postId]

    if (!post || !commentText.trim()) return

    post.comments.push({
      userId: currentUser.id,
      text: commentText,
      createdAt: new Date(),
    })

    setCommentTexts({ ...commentTexts, [postId]: "" })
  }

  return (
    <div className="divide-y divide-border">
      {posts.map((post) => {
        const author = db.users.getById(post.userId)
        if (!author) return null

        return (
          <Card key={post.id} className="rounded-none border-0 border-b border-border p-4 hover:bg-muted/50 transition">
            <div className="flex gap-4">
              <Link href={`/profile/${author.id}`}>
                <img
                  src={author.photo || "/placeholder.svg?key=user"}
                  alt={author.name}
                  className="w-10 h-10 rounded-full object-cover cursor-pointer hover:opacity-80 transition"
                />
              </Link>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <Link href={`/profile/${author.id}`}>
                      <p className="font-bold hover:underline cursor-pointer">{author.name}</p>
                    </Link>
                    <p className="text-xs text-muted-foreground">{author.branch}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{new Date(post.createdAt).toLocaleDateString()}</p>
                </div>

                <p className="mt-3 text-sm">{post.content}</p>

                {post.image && (
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt="Post"
                    className="mt-3 rounded-lg w-full object-cover max-h-64"
                  />
                )}

                <div className="flex gap-6 mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 hover:text-accent transition ${
                      likedPosts.has(post.id) ? "text-accent" : ""
                    }`}
                  >
                    <span>{likedPosts.has(post.id) ? "❤️" : "🤍"}</span>
                    <span>{post.likes.length}</span>
                  </button>
                  <button
                    onClick={() => handleToggleComments(post.id)}
                    className="flex items-center gap-2 hover:text-accent transition"
                  >
                    <span>💬</span>
                    <span>{post.comments.length}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-accent transition">
                    <span>↗️</span>
                    <span>Share</span>
                  </button>
                </div>

                {expandedComments.has(post.id) && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="space-y-3 mb-4 max-h-40 overflow-y-auto">
                      {post.comments.map((comment, idx) => {
                        const commentAuthor = db.users.getById(comment.userId)
                        return (
                          <div key={idx} className="flex gap-2">
                            <Link href={`/profile/${commentAuthor?.id}`}>
                              <img
                                src={commentAuthor?.photo || "/placeholder.svg?key=user"}
                                alt="Commenter"
                                className="w-6 h-6 rounded-full object-cover cursor-pointer hover:opacity-80 transition"
                              />
                            </Link>
                            <div className="flex-1">
                              <Link href={`/profile/${commentAuthor?.id}`}>
                                <p className="font-semibold text-xs hover:underline cursor-pointer">
                                  {commentAuthor?.name}
                                </p>
                              </Link>
                              <p className="text-xs text-foreground">{comment.text}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    <div className="flex gap-2">
                      <img
                        src={currentUser.photo || "/placeholder.svg?key=user"}
                        alt="Your profile"
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <div className="flex-1 flex gap-2">
                        <Input
                          placeholder="Add a comment..."
                          value={commentTexts[post.id] || ""}
                          onChange={(e) => setCommentTexts({ ...commentTexts, [post.id]: e.target.value })}
                          className="text-xs border-border"
                        />
                        <Button
                          size="sm"
                          onClick={() => handleAddComment(post.id)}
                          disabled={!commentTexts[post.id]?.trim()}
                        >
                          Post
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
