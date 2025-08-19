import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Post, Comment } from "@/types/posts";
import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse,
) {
    const { id } = req.query
    if (!id) {
        res.status(400).json({ message: "Missing id" })
        return
    }

    try {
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

        // Handle images from JSON field
        let images: string[] = []
        if (view.image) {
            if (Array.isArray(view.image)) {
                images = view.image as string[]
            } else if (typeof view.image === 'string') {
                try {
                    const parsed = JSON.parse(view.image)
                    images = Array.isArray(parsed) ? parsed : [parsed]
                } catch {
                    images = [view.image]
                }
            }
        }

        // Handle tags from JSON field
        let tags: string[] = []
        if (view.tags) {
            if (Array.isArray(view.tags)) {
                tags = view.tags as string[]
            } else if (typeof view.tags === 'string') {
                try {
                    const parsed = JSON.parse(view.tags)
                    tags = Array.isArray(parsed) ? parsed : []
                } catch {
                    tags = []
                }
            }
        }

        // Get likes count
        const likes = await prisma.like.count({
            where: {
                postId: id as string
            }
        })

        // Convert headers for auth
        const headers = new Headers();
        Object.entries(req.headers).forEach(([key, value]) => {
            if (value) {
                headers.set(key, Array.isArray(value) ? value[0] : value);
            }
        });

        let session = await auth.api.getSession({ headers });

        // Check if user has liked this post (only if user is authenticated)
        const isLiked = session?.user ? await prisma.like.findFirst({
            where: {
                postId: id as string,
                authorId: session.user.id
            }
        }) : null;

        const post: Post = {
            id: view.id,
            user: {
                name: view.author.name,
                avatar: view.author.image || ""
            },
            image: images,
            caption: view.caption,
            likes: likes,
            comments: transformedComments,
            createdAt: view.createdAt.toISOString(),
            tags: tags,
            isLiked: !!isLiked,
        }

        res.status(200).json(post)
    } catch (error) {
        console.error("Error fetching post:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}