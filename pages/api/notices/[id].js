import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  const { id } = req.query;

  // GET ONE NOTICE
  if (req.method === "GET") {
    try {
      const notice = await prisma.notice.findUnique({
        where: {
          id: Number(id),
        },
      });

      if (!notice)
        return res.status(404).json({ message: "Notice not found." });

      return res.status(200).json(notice);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Something went wrong." });
    }
  }

  // UPDATE NOTICE
  if (req.method === "PUT") {
    try {
      const {
        title,
        body,
        category,
        priority,
        publishDate,
        image,
      } = req.body;

      if (!title?.trim())
        return res.status(400).json({ message: "Title is required." });

      if (!body?.trim())
        return res.status(400).json({ message: "Body is required." });

      if (!publishDate || isNaN(Date.parse(publishDate)))
        return res.status(400).json({ message: "Invalid publish date." });

      const notice = await prisma.notice.update({
        where: {
          id: Number(id),
        },
        data: {
          title,
          body,
          category,
          priority,
          publishDate: new Date(publishDate),
          image,
        },
      });

      return res.status(200).json(notice);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Failed to update notice." });
    }
  }

  // DELETE NOTICE
  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({
        where: {
          id: Number(id),
        },
      });

      return res.status(200).json({
        message: "Notice deleted successfully.",
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Failed to delete notice." });
    }
  }

  return res.status(405).json({ message: "Method Not Allowed" });
}