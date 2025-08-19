import { JsonValue } from "@/generated/prisma/runtime/library"

export interface Comment {
    id: string
    user: {
      name: string
      avatar: string
    }
    content: string
    createdAt: string
  }
  
 export interface Post {
    id: string
    user: {
      name: string
      avatar: string
    }
    image: string[]
    caption: string
    likes: number
    comments: Comment[]
    createdAt: string
    location?: string
    tags: string[]
    isLiked: boolean
  }