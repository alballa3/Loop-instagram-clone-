import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react"
import { Post } from "@/types/posts"
import { useState } from "react"

interface PostCardProps {
  post: Post
}

function getTimeAgo(createdAt: string): string {
  const now = new Date()
  const postDate = new Date(createdAt)
  const diffInMs = now.getTime() - postDate.getTime()
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60))

  if (diffInHours < 1) {
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
    return `${diffInMinutes}m`
  } else if (diffInHours < 24) {
    return `${diffInHours}h`
  } else {
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d`
  }
}

export function PostCard({ post }: PostCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(post.isLiked)
  const [likesCount, setLikesCount] = useState(post.likes)

  const timeAgo = getTimeAgo(post.createdAt)
  const hasMultipleImages = post.image.length > 1

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % post.image.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + post.image.length) % post.image.length)
  }

  return (
    <Card className="bg-card border border-border">
      <CardContent className="p-0">
        {/* Post Header */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={post.user.avatar || "/placeholder.svg"} />
              <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-card-foreground text-sm">{post.user.name}</p>
              {post.location && (
                <p className="text-xs text-muted-foreground">{post.location}</p>
              )}
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Post Images */}
        <div className="aspect-square bg-muted relative">
          <img
            src={post.image[currentImageIndex] || "/placeholder.svg"}
            alt="Post content"
            className="w-full h-full object-cover"
          />

          {/* Image Navigation */}
          {hasMultipleImages && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1 h-8 w-8"
                onClick={prevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1 h-8 w-8"
                onClick={nextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>

              {/* Image Indicators */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                {post.image.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Post Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="p-0 h-auto hover:bg-transparent"
                onClick={handleLike}
              >
                <Heart className={`h-6 w-6 transition-colors ${isLiked ? 'text-red-500 fill-red-500' : 'text-foreground hover:text-destructive'
                  }`} />
              </Button>
              <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                <MessageCircle className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
              </Button>
              <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                <Send className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
              </Button>
            </div>
            <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
              <Bookmark className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
            </Button>
          </div>

          {/* Post Stats */}
          <div className="space-y-2">
            <p className="font-semibold text-card-foreground text-sm">{likesCount} likes</p>
            <div className="text-sm text-card-foreground">
              <span className="font-semibold">{post.user.name}</span> <span>{post.caption}</span>
            </div>
            {post.comments.length > 0 && (
              <p className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                View all {post.comments.length} comments
              </p>
            )}
            <p className="text-xs text-muted-foreground uppercase">{timeAgo} ago</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
