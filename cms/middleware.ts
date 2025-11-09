import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getUserFromSession } from '@/lib/auth'

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Protect API routes and dashboard
  if (pathname.startsWith('/api/contacts') || pathname === '/') {
    const user = await getUserFromSession(req)
    if (!user) {
      return NextResponse.redirect(new URL('/login', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/api/contacts/:path*'],
}