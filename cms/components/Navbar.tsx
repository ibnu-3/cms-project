'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import Cookies from 'js-cookie'

export default function Navbar() {
  const router = useRouter()
  const isLoggedIn = !!Cookies.get('session') // Check client-side cookie

  const handleLogout = async () => {
    await axios.post('/api/auth/logout')
    Cookies.remove('session')
    router.push('/login')
  }

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between">
        <Link href="/contacts" className="font-bold">
          Contact Manager
        </Link>
        <div>
          {isLoggedIn ? (
            <button onClick={handleLogout} className="bg-red-500 px-4 py-2">
              Logout
            </button>
          ) : (
            <>
              <Link href="/login" className="mr-4">
                Login
              </Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}