import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromSession } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const user = await getUserFromSession(req)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const contacts = await prisma.contact.findMany({ where: { userId: user.id } })
  return NextResponse.json(contacts)
}

export async function POST(req: NextRequest) {
  const user = await getUserFromSession(req)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { name, email, phone } = await req.json()
  const contact = await prisma.contact.create({
    data: { name, email, phone, userId: user.id },
  })
  return NextResponse.json(contact)
}