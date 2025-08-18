import { prisma } from "@/lib/prisma";
import { Post, Comment } from "@/types/posts";
import type { NextApiRequest, NextApiResponse } from "next";
import { join } from "path";


export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse,
) {
    const { id } = req.query
    if (!id) {
        res.status(400).json({ message: "Missing id" })
        return
    }
    const view = await prisma.post.findUnique({
        where: {
            id: id as string
        },
        include: {
            author: true,
            comments: {
                include: {
                    author: true
                }
            }
        }
    })
    if (!view) {
        res.status(404).json({ message: "Post not found" })
        return
    }
    // Transform comments to match Comment type
    const transformedComments: Comment[] = view.comments.map(comment => ({
        id: comment.id,
        user: {
            name: comment.author.name,
            avatar: comment.author.image || ""
        },
        content: comment.content,
        createdAt: comment.createdAt.toISOString()
    }))
    const images = view.image as string[]

    const post: Post = {
        id: view.id,
        user: {
            name: view.author.name,
            avatar: view.author.image || ""
        },
        image: images.map((e) => "/" + join("image", e)),
        caption: view.caption,
        likes: 0,
        comments: transformedComments,
        createdAt: view.createdAt.toISOString(),
        tags: Array.isArray(view.tags) ? view.tags as string[] : [],
        isLiked: false,
    }

    res.status(200).json(post)
}
