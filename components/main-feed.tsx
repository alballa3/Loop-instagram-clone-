import { PostCard } from "@/components/post-card"
import { Post } from "@/types/posts"

export function MainFeed() {
  const posts: Post[] = [
    {
      id: "1",
      user: {
        name: "Emma Wilson",
        avatar: "/woman-profile.png",
      },
      image: ["/serene-mountain-lake.png"],
      caption: "Beautiful sunset at the beach today! 🌅 #nature #photography",
      likes: 234,
      comments: [
        {
          id: "c1",
          user: {
            name: "John Doe",
            avatar: "/man-profile.png",
          },
          content: "Amazing shot!",
          createdAt: "2024-01-15T10:30:00Z",
        },
      ],
      createdAt: "2024-01-15T08:00:00Z",
      location: "Beach Resort",
      tags: ["nature", "photography"],
      isLiked: false,
    },
    {
      id: "2",
      user: {
        name: "David Kim",
        avatar: "/man-profile.png",
      },
      image: ["/cozy-coffee-cafe.png", "/serene-mountain-lake.png", "/delicious-food.png"],
      caption: "Perfect morning coffee ☕ Starting the day right!",
      likes: 89,
      comments: [],
      createdAt: "2024-01-15T06:00:00Z",
      tags: ["coffee", "morning"],
      isLiked: true,
    },
    {
      id: "3",
      user: {
        name: "Lisa Rodriguez",
        avatar: "/woman-smiling.png",
      },
      image: ["/delicious-food.png", "/cozy-coffee-cafe.png"],
      caption: "Homemade pasta night! Recipe in my bio 🍝 #cooking #foodie",
      likes: 156,
      comments: [
        {
          id: "c2",
          user: {
            name: "Maria Garcia",
            avatar: "/woman-profile.png",
          },
          content: "Looks delicious! Can you share the recipe?",
          createdAt: "2024-01-15T04:30:00Z",
        },
        {
          id: "c3",
          user: {
            name: "Tom Wilson",
            avatar: "/man-profile.png",
          },
          content: "My mouth is watering! 🤤",
          createdAt: "2024-01-15T04:45:00Z",
        },
      ],
      createdAt: "2024-01-15T04:00:00Z",
      location: "Home Kitchen",
      tags: ["cooking", "foodie", "pasta"],
      isLiked: false,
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
