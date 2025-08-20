import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { NextApiRequest, NextApiResponse } from "next";
import { join } from "path";

function parseField(field: any): string[] {
    if (!field) return []
    if (Array.isArray(field)) return field as string[]
    if (typeof field === "string") {
        try {
            const parsed = JSON.parse(field)
            return Array.isArray(parsed) ? parsed : [parsed]
        } catch {
            return [field]
        }
    }
    return []
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse,
) {

    try {
        const allPost = await prisma.post.findMany({
            take: 2,
            orderBy: {
                createdAt: "asc"
            },
            include: {
                _count: {
                    select: {
                        Like: true
                    }
                },
                Like: true,
                author: true,
                comments: {
                    include: {
                        author: true
                    }
                }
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

        let Posts = await Promise.all(allPost.map(async (view) => {
            let images: string[] = parseField(view.image)

            let tags: string[] = parseField(view.tags)
            // Check if user has liked this post (only if user is authenticated)
            const isLiked = view.Like.some((e) => e.authorId == session?.user.id);
            return {
                id: view.id,
                user: {
                    name: view.author.name,
                    avatar: view.author.image || ""
                },
                image: images.map((e)=>join("image",e)),
                caption: view.caption,
                likes: view._count.Like,
                comments: view.comments.map(comment => ({
                    id: comment.id,
                    user: {
                        name: comment.author.name,
                        avatar: comment.author.image || ""
                    },
                    content: comment.content,
                    createdAt: comment.createdAt.toISOString()
                })),
                createdAt: view.createdAt.toISOString(),
                tags: tags,
                isLiked: isLiked
            }
        }))

        res.status(200).json(Posts);
    } catch (error) {
        console.error("Error fetching post:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}