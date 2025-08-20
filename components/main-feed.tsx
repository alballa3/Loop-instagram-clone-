import { PostCard } from "@/components/post-card"
import { Post } from "@/types/posts"
import { useEffect, useState } from "react"

export function MainFeed() {
  const [posts, setPosts] = useState<Post[]>([])
  useEffect(() => {
    const handle = async () => {
      const res = await fetch("/api/post/all")
      const data = await res.json()
      setPosts(data)
    }
    handle()
  }, [])
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-2xl mx-auto py-4 px-4 lg:py-6">
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  )
}
