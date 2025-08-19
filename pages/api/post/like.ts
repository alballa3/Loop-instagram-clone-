import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { NextApiRequest, NextApiResponse } from "next";


export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse,
) {
    try {
        if (req.method != "POST") {
            res.status(400).json({ message: 'Method not allowed' })
            return;
        }
        const { id } = req.query
        if (!id) {
            res.status(400).json({ message: 'id is required' })
            return;
        }
        const headers = new Headers();
        Object.entries(req.headers).forEach(([key, value]) => {
            if (value) {
                headers.set(key, Array.isArray(value) ? value[0] : value);
            }
        });

        let session = await auth.api.getSession({ headers });
        if (!session?.session) {
            res.status(400).json({ message: 'You Must to be authorized to Post' })
            return;
        }
        let post = await prisma.post.findUnique({
            where: {
                id: id as string
            }
        })
        if (!post) {
            res.status(400).json({ message: 'The Post is not found' })
            return;
        }
        const checkLike = await prisma.like.findFirst({
            where: {
                authorId: session.user.id,
                postId: post.id
            }
        })
        if (checkLike) {
            await prisma.like.delete({
                where: {
                    id: checkLike.id
                }
            })
            return res.status(200).json({ liked: false }) // 👈
        }
        await prisma.like.create({
            data: {
                authorId: session.user.id,
                postId: post.id
            }
        })
        return res.status(200).json({ liked: true }) // 👈
    } catch (error) {
        console.error(error)
        res.status(400).json({ message: 'Something went wrong', error: error })
    }
}
