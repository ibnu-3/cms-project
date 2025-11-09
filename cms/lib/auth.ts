import { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'
import { prisma } from './prisma'

const SECRET = process.env.NEXTAUTH_SECRET || 'fallback-secret'

export function createSession(userId: string): string {
  return jwt.sign({ userId }, SECRET, { expiresIn: '1d' })
}

export async function getUserFromSession(req: NextRequest) {
  const token = req.cookies.get('session')?.value
  if (!token) return null
  try {
    const decoded = jwt.verify(token, SECRET) as { userId: string }
    return await prisma.user.findUnique({ where: { id: decoded.userId } })
  } catch {
    return null
  }
}