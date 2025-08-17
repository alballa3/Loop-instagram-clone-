import { auth } from "@/lib/auth";
import { upload } from "@/lib/multer";
import { prisma } from "@/lib/prisma";
import type { NextApiRequest, NextApiResponse } from "next";

export const config = {
    api: {
        bodyParser: false,
    },
};
async function runMiddleware(
    req: NextApiRequest,
    res: NextApiResponse,
    fn: Function,
) {
    return new Promise((resolve, reject) => {
        fn(req, res, (result: any) => {
            if (result instanceof Error) {
                return reject(result);
            }
            return resolve(result);
        });
    });
}
// Extend NextApiRequest to include `files`
interface NextApiRequestWithFile extends NextApiRequest {
    files?: Express.Multer.File[]; // Multer adds this
}
export default async function handler(
    req: NextApiRequestWithFile,
    res: NextApiResponse,
) {
    if (req.method !== "POST") {
        res.status(405).send({ message: "Method not allowed" });
        return;
    }
    try {
        await runMiddleware(req, res, upload.array("file"));
        const caption = req.body.caption
        const tagsString = req.body.tags

        if (!caption) {
            throw new Error("Caption is required");
        }

        // Parse tags from JSON string
        let tags = []
        if (tagsString) {
            try {
                tags = JSON.parse(tagsString)
            } catch (error) {
                throw new Error("Invalid tags format");
            }
        }
        console.log(req.files)
        if (!req.files || req.files.length === 0) {
            throw new Error("No files uploaded");
        }
        // Convert IncomingHttpHeaders to Headers
        const headers = new Headers()
        Object.entries(req.headers).forEach(([key, value]) => {
            if (value) {
                headers.set(key, Array.isArray(value) ? value[0] : value)
            }
        })

        let session = await auth.api.getSession({ headers })
        if (!session?.session) {
            throw new Error("You Must to be authorized to Post");
        }
        const imageFilenames = req.files.map((e) => e.filename);

        const data = await prisma.post.create({
            data: {
                authorId: session.user.id,
                caption: caption,
                image: imageFilenames,
                tags: tags
            }
        })

        res.status(200).send({
            message: "Post created successfully",
            post: data,
            files: req.files
        });
    } catch (error) {

        if (error instanceof Error) {
            res.status(400).send({ message: error.message });
            return
        }
        res.status(400).send({ message: "Unknown error", error: error });
    }
}
