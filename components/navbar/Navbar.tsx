import React from 'react'
import './navbar.css'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='container'>
      <h1 className='logo'>Contact Manager</h1>
      <div className="nav-link">
        <Link href={'/login'} className='login-btn'>Login</Link>
        <Link href={'/register'} className='register-btn'>Register</Link>
      </div>
    </div>
  )
}

export default Navbar