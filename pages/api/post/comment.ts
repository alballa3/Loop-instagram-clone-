import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Comment } from "@/types/posts";
import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    const { comment } = req.body;
    const { id } = req.query;

    if (req.method !== "POST") {
      return res.status(405).json({ message: "Method not allowed" });
    }

    if (!comment) {
      return res.status(400).json({ message: "Comment is required" });
    }

    if (!id) {
      return res.status(400).json({ message: "ID is required" });
    }

    const findPost = await prisma.post.findUnique({
      where: { id: id as string },
    });

    if (!findPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    // copy headers into new Headers() for auth
    const headers = new Headers();
    Object.entries(req.headers).forEach(([key, value]) => {
      if (value) {
        headers.set(key, Array.isArray(value) ? value[0] : value);
      }
    });

    const session = await auth.api.getSession({ headers });

    if (!session?.session) {
      return res
        .status(401)
        .json({ message: "You must be authorized to post" });
    }

    const newComment = await prisma.comment.create({
      data: {
        content: comment,
        postId: id as string,
        authorId: session.user.id,
      },
      include:{
        author: true
      }
    });
    let data:Comment={
        id: newComment.id,
        user: {
            name: newComment.author.name,
            avatar: newComment.author.image || ""
        },
        content: newComment.content,
        createdAt: newComment.createdAt.toISOString()
    }
    return res.status(200).json(data);
  } catch (error) {
    console.error("API Error:", error);
    return res
      .status(500)
      .json({ message: error instanceof Error ? error.message : "Server error" });
  }
}
