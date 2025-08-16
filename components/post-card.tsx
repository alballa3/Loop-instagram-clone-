import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react"

interface Post {
  id: string
  user: {
    name: string
    username: string
    avatar: string
  }
  image: string
  caption: string
  likes: number
  comments: number
  timeAgo: string
}

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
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
              <p className="text-xs text-muted-foreground">@{post.user.username}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Post Image */}
        <div className="aspect-square bg-muted">
          <img src={post.image || "/placeholder.svg"} alt="Post content" className="w-full h-full object-cover" />
        </div>

        {/* Post Actions */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="p-0 h-auto hover:bg-transparent">
                <Heart className="h-6 w-6 text-foreground hover:text-destructive transition-colors" />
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
            <p className="font-semibold text-card-foreground text-sm">{post.likes} likes</p>
            <div className="text-sm text-card-foreground">
              <span className="font-semibold">{post.user.username}</span> <span>{post.caption}</span>
            </div>
            <p className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
              View all {post.comments} comments
            </p>
            <p className="text-xs text-muted-foreground uppercase">{post.timeAgo} ago</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
