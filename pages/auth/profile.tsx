import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Grid, Heart, MessageCircle, Bookmark, UserPlus, MoreHorizontal } from "lucide-react"

export default function ProfilePage() {
  const [isFollowing, setIsFollowing] = useState(false)
  const [activeTab, setActiveTab] = useState("posts")

  // Mock user data
  const user = {
    username: "johndoe",
    displayName: "John Doe",
    bio: "Digital creator & photographer 📸\nLiving life one adventure at a time ✨\n📍 San Francisco, CA",
    avatar: "/placeholder.svg?height=150&width=150",
    followers: 1234,
    following: 567,
    posts: 89,
    verified: true,
  }

  // Mock posts data
  const posts = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    image: `/placeholder.svg?height=300&width=300&query=social media post ${i + 1}`,
    likes: Math.floor(Math.random() * 1000) + 100,
    comments: Math.floor(Math.random() * 50) + 5,
  }))

  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto flex justify-center">
        <div className="w-full max-w-5xl px-6 py-12">
          {/* Profile Header */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 mb-12">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              <Avatar className="w-36 h-36 lg:w-44 lg:h-44 border-4 border-blue-500 shadow-2xl shadow-blue-500/20">
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.displayName} />
                <AvatarFallback className="bg-gradient-to-br from-gray-800 to-gray-900 text-3xl font-semibold">
                  {user.displayName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center lg:text-left max-w-2xl">
              {/* Username and Actions */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-6">
                <div className="flex flex-col items-center lg:items-start gap-3">
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-light tracking-wide">{user.username}</h1>
                    {user.verified && (
                      <Badge className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-xs px-3 py-1 shadow-lg">
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 justify-center lg:justify-start">
                  <Button
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`px-8 py-2.5 font-medium transition-all duration-200 ${
                      isFollowing
                        ? "bg-gray-700 hover:bg-gray-600 text-white border border-gray-600"
                        : "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white shadow-lg shadow-blue-500/25"
                    }`}
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    {isFollowing ? "Following" : "Follow"}
                  </Button>
                  <Button
                    variant="outline"
                    className="border-gray-600 text-white hover:bg-gray-800 bg-transparent px-6 py-2.5 font-medium transition-all duration-200"
                  >
                    Message
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-gray-600 text-white hover:bg-gray-800 bg-transparent w-11 h-11 transition-all duration-200"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex justify-center lg:justify-start gap-12 mb-6">
                <div className="text-center lg:text-left">
                  <div className="font-bold text-2xl text-white">{user.posts}</div>
                  <div className="text-gray-400 text-sm font-medium">posts</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="font-bold text-2xl text-white">{user.followers.toLocaleString()}</div>
                  <div className="text-gray-400 text-sm font-medium">followers</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="font-bold text-2xl text-white">{user.following}</div>
                  <div className="text-gray-400 text-sm font-medium">following</div>
                </div>
              </div>

              {/* Bio */}
              <div className="max-w-lg">
                <h2 className="font-semibold mb-2 text-lg">{user.displayName}</h2>
                <p className="text-gray-300 text-sm leading-relaxed text-center lg:text-left">{user.bio}</p>
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gray-900/50 border-b border-gray-700 backdrop-blur-sm">
              <TabsTrigger
                value="posts"
                className="flex items-center gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none py-4 font-medium transition-all duration-200"
              >
                <Grid className="w-4 h-4" />
                <span className="hidden sm:inline">POSTS</span>
              </TabsTrigger>
              <TabsTrigger
                value="saved"
                className="flex items-center gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none py-4 font-medium transition-all duration-200"
              >
                <Bookmark className="w-4 h-4" />
                <span className="hidden sm:inline">SAVED</span>
              </TabsTrigger>
              <TabsTrigger
                value="tagged"
                className="flex items-center gap-2 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-blue-500 rounded-none py-4 font-medium transition-all duration-200"
              >
                <UserPlus className="w-4 h-4" />
                <span className="hidden sm:inline">TAGGED</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="posts" className="mt-10">
              <div className="grid grid-cols-3 gap-2 lg:gap-6">
                {posts.map((post) => (
                  <Card
                    key={post.id}
                    className="aspect-square bg-gray-900/50 border-gray-700 overflow-hidden group cursor-pointer relative backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300"
                  >
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={`Post ${post.id}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex items-center gap-6 text-white">
                        <div className="flex items-center gap-2">
                          <Heart className="w-6 h-6 fill-white" />
                          <span className="font-bold text-lg">{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MessageCircle className="w-6 h-6 fill-white" />
                          <span className="font-bold text-lg">{post.comments}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="saved" className="mt-8">
              <div className="text-center py-16">
                <Bookmark className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <h3 className="text-xl font-semibold mb-2">No saved posts yet</h3>
                <p className="text-gray-400">Save posts to see them here</p>
              </div>
            </TabsContent>

            <TabsContent value="tagged" className="mt-8">
              <div className="text-center py-16">
                <UserPlus className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <h3 className="text-xl font-semibold mb-2">No tagged posts</h3>
                <p className="text-gray-400">Posts you're tagged in will appear here</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
