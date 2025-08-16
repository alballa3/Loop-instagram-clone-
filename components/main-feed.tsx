import { PostCard } from "@/components/post-card"

export function MainFeed() {
  const posts = [
    {
      id: "1",
      user: {
        name: "Emma Wilson",
        username: "emmaw",
        avatar: "/woman-profile.png",
      },
      image: "/serene-mountain-lake.png",
      caption: "Beautiful sunset at the beach today! 🌅 #nature #photography",
      likes: 234,
      comments: 18,
      timeAgo: "2h",
    },
    {
      id: "2",
      user: {
        name: "David Kim",
        username: "davidk",
        avatar: "/man-profile.png",
      },
      image: "/cozy-coffee-cafe.png",
      caption: "Perfect morning coffee ☕ Starting the day right!",
      likes: 89,
      comments: 7,
      timeAgo: "4h",
    },
    {
      id: "3",
      user: {
        name: "Lisa Rodriguez",
        username: "lisar",
        avatar: "/woman-smiling.png",
      },
      image: "/delicious-food.png",
      caption: "Homemade pasta night! Recipe in my bio 🍝 #cooking #foodie",
      likes: 156,
      comments: 23,
      timeAgo: "6h",
    },
  ]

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
