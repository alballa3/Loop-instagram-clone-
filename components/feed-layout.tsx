import { Sidebar } from "@/components/sidebar"
import { MainFeed } from "@/components/main-feed"

export function FeedLayout() {
  return (
    <div className="flex flex-col lg:flex-row h-screen bg-background">
      <Sidebar />
      <MainFeed />
    </div>
  )
}
