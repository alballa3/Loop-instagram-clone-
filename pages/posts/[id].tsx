"use client"

import { useEffect, useState } from "react"
import { ArrowLeft, Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Share } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { Comment, Post } from "@/types/posts"
import { useRouter } from "next/router"
import NotFound from "../../components/error"
import moment from 'moment';

interface error { error: string, statusCode: number }
export default function PostPage() {
  const route = useRouter()
  const { id } = route.query
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState<Comment[]>([])
  const [error, setError] = useState<error>()
  const [post, setPost] = useState<Post>()
  useEffect(() => {
    if (!id) return; // wait until id is available

    const handle = async () => {
      const res = await fetch(`/api/post/view?id=${id}`)
      console.log(id)
      const json = await res.json()
      console.log(json)
      if (!res.ok) {
        setError({
          error: json.error || json.message, statusCode: res.status
        })
        return
      }
      setPost(json)
    };
    handle()
  }, [id])
  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        user: {
          name: "You",
          avatar: "/placeholder.svg?height=32&width=32",
        },
        content: newComment,
        createdAt: "now",
      }
      setComments([comment, ...comments])
      setNewComment("")
    }
  }

  return (
    <div className="grid h-screen bg-black">
      <Sidebar />
      {post ?
        <main className="flex-1 overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-gray-800">
            <div className="flex items-center justify-between p-4 max-w-4xl mx-auto">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800">
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Feed
                </Button>
              </Link>
              <h1 className="text-lg font-semibold text-white">Post</h1>
              <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Post Content */}
          <div className="max-w-4xl mx-auto p-4 lg:p-6">
            <Card className="bg-gray-900 border-gray-800 overflow-hidden">
              {/* Post Header */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10 ring-2 ring-blue-500/20">
                    <AvatarImage src={post.user.avatar || "/placeholder.svg"} alt={post.user.name} />
                    <AvatarFallback className="bg-gray-800 text-white">
                      {post.user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-white">{post.user.name}</h3>

                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <span>{moment(post.createdAt).fromNow()}</span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-gray-800">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </div>

              {/* Post Image */}
              <div className="relative aspect-square bg-gray-800">
                {post.image.map((e) => {
                  return (
                    <img src={e || "/placeholder.svg"} alt="Post content" className="w-full h-full object-cover" />
                  )
                })}
              </div>

              {/* Post Actions */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsLiked(!isLiked)}
                      className={`p-2 hover:bg-gray-800 ${isLiked ? "text-red-500" : "text-white"}`}
                    >
                      <Heart className={`h-6 w-6 ${isLiked ? "fill-current" : ""}`} />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2 text-white hover:bg-gray-800">
                      <MessageCircle className="h-6 w-6" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2 text-white hover:bg-gray-800">
                      <Share className="h-6 w-6" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className={`p-2 hover:bg-gray-800 ${isBookmarked ? "text-blue-500" : "text-white"}`}
                  >
                    <Bookmark className={`h-6 w-6 ${isBookmarked ? "fill-current" : ""}`} />
                  </Button>
                </div>

                {/* Post Stats */}
                <div className="flex items-center space-x-4 text-sm text-gray-300 mb-3">
                  <span className="font-semibold">{post.likes.toLocaleString()} likes</span>
                  <span>{post.comments.length} comments</span>
                </div>

                {/* Caption */}
                <div className="mb-4">
                  <p className="text-white leading-relaxed">
                    {post.caption}
                  </p>
                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {post.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-blue-500/10 text-blue-400 hover:bg-blue-500/20"
                        >
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Comments Section */}
            <Card className="bg-gray-900 border-gray-800 mt-4">
              <div className="p-4">
                <h2 className="text-lg font-semibold text-white mb-4">Comments ({post.comments.length})</h2>

                {/* Add Comment */}
                <div className="flex space-x-3 mb-6">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="You" />
                    <AvatarFallback className="bg-gray-800 text-white">Y</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 flex space-x-2">
                    <Input
                      placeholder="Add a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-blue-500"
                      onKeyPress={(e) => e.key === "Enter" && handleAddComment()}
                    />
                    <Button
                      onClick={handleAddComment}
                      disabled={!newComment.trim()}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Separator className="bg-gray-800 mb-4" />

                {/* Comments List */}
                <div className="space-y-4">
                  {post.comments.map((comment) => (
                    <div key={comment.id} className="flex space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={comment.user.avatar || "/placeholder.svg"} alt={comment.user.name} />
                        <AvatarFallback className="bg-gray-800 text-white">
                          {comment.user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="bg-gray-800 rounded-lg p-3">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-semibold text-white text-sm">{comment.user.name}</span>
                            <span className="text-gray-400 text-xs">•</span>
                            <span className="text-gray-400 text-xs">{comment.createdAt}</span>
                          </div>
                          <p className="text-gray-200 text-sm">{comment.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </main> : error ? <NotFound error={error.error} statusCode={error.statusCode} /> : ""}
    </div>
  )
}
