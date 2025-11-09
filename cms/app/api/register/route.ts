import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const { email, password } = await req.json()
  const hashedPassword = await bcrypt.hash(password, 10)
  try {
    await prisma.user.create({ data: { email, password: hashedPassword } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'User already exists' }, { status: 400 })
  }
}