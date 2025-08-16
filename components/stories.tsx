import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Stories() {
  const stories = [
    { name: "Your Story", username: "you", avatar: "/abstract-profile.png", isOwn: true },
    { name: "Alex", username: "alex", avatar: "/person-silhouette-city.png" },
    { name: "Maria", username: "maria", avatar: "/woman-1.png" },
    { name: "James", username: "james", avatar: "/thoughtful-man.png" },
    { name: "Sophie", username: "sophie", avatar: "/woman-2.png" },
    { name: "Ryan", username: "ryan", avatar: "/man-2.png" },
  ]

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex gap-4 overflow-x-auto pb-2">
        {stories.map((story) => (
          <div key={story.username} className="flex flex-col items-center gap-2 min-w-0">
            <div
              className={`relative ${story.isOwn ? "" : "ring-2 ring-primary ring-offset-2 ring-offset-background rounded-full"}`}
            >
              <Avatar className="h-14 w-14">
                <AvatarImage src={story.avatar || "/placeholder.svg"} />
                <AvatarFallback>{story.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {story.isOwn && (
                <div className="absolute -bottom-1 -right-1 bg-primary rounded-full p-1">
                  <div className="w-3 h-3 bg-primary-foreground rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">+</span>
                  </div>
                </div>
              )}
            </div>
            <span className="text-xs text-foreground truncate w-16 text-center">
              {story.isOwn ? "Your Story" : story.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
