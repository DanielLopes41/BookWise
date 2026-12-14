import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { buildNextAuthOptions } from '../../auth/[...nextauth].api'
import { prisma } from '@/lib/prisma'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const session = await getServerSession(req, res, buildNextAuthOptions())
  if (req.method === 'GET') {
    try {
      const ratings = await prisma.rating.findMany({
        where: session?.user?.id
          ? { user_id: { not: session.user.id } }
          : undefined,
        include: {
          user: true,
          book: true,
        },
        orderBy: { created_at: 'desc' },
      })

      const completeRatings = ratings.map((rating) => ({
        ...rating,
        id: rating.user.id,
        name: rating.user.name,
        avatarUrl: rating.user.avatar_url,
        author: rating.book.author,
        coverUrl: rating.book.cover_url,
        title: rating.book.name,
      }))

      return res.status(200).json(completeRatings)
    } catch (error) {
      console.error('Error fetching ratings:', error)
      return res.status(500).json({ error: 'Failed to fetch ratings' })
    }
  }

  if (req.method === 'POST') {
    if (!session?.user?.id) {
      return res.status(401).json({ error: 'Unauthorized' })
    }
    try {
      const { bookId, rate, description } = req.body as {
        bookId?: unknown
        rate?: unknown
        description?: unknown
      }

      const authenticatedUserId = session.user.id

      if (
        typeof bookId !== 'string' ||
        !bookId.trim() ||
        typeof rate !== 'number' ||
        !Number.isFinite(rate) ||
        rate < 1 ||
        rate > 5 ||
        typeof description !== 'string'
      ) {
        return res
          .status(400)
          .json({ error: 'Invalid or missing required fields' })
      }

      const bookExists = await prisma.book.findUnique({ where: { id: bookId } })
      if (!bookExists) {
        return res.status(404).json({ error: 'Book not found' })
      }

      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
      const recentRatingsCount = await prisma.rating.count({
        where: {
          user_id: authenticatedUserId,
          created_at: { gte: oneHourAgo },
        },
      })

      if (recentRatingsCount >= 20) {
        return res
          .status(429)
          .json({ error: 'Rate limit exceeded: max 20 ratings per hour' })
      }

      const newRating = await prisma.rating.create({
        data: {
          rate: Math.round(rate),
          description: description.trim(),
          user_id: authenticatedUserId,
          book_id: bookId,
        },
      })

      return res
        .status(201)
        .json({ message: 'Rating created successfully', newRating })
    } catch (error) {
      console.error('Error creating rating:', error)
      return res.status(500).json({ error: 'Failed to create rating' })
    }
  }

  return res.status(405).json({ error: 'Method not allowed' })
}
