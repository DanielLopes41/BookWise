import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { buildNextAuthOptions } from '@/pages/api/auth/[...nextauth].api'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const session = await getServerSession(req, res, buildNextAuthOptions())
  const sessionUserId = session?.user?.id

  if (!sessionUserId) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    const ratings = await prisma.rating.findMany({
      where: { user_id: sessionUserId },
      include: {
        user: true,
        book: {
          include: {
            categories: {
              include: {
                category: true,
              },
            },
          },
        },
      },
      orderBy: { created_at: 'desc' },
    })

    const ownRatings = ratings.map((rating) => {
      const categories = rating.book.categories
        .map((cat) => cat.category.name)
        .join(', ')

      return {
        ...rating,
        id: rating.user.id,
        name: rating.user.name,
        avatarUrl: rating.user.avatar_url,
        author: rating.book.author,
        coverUrl: rating.book.cover_url,
        title: rating.book.name,
        categories,
      }
    })

    return res.status(200).json(ownRatings)
  } catch (error) {
    console.error('Error fetching ratings:', error)
    return res.status(500).json({ error: 'Failed to fetch ratings' })
  }
}
