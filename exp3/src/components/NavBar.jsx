import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import './NavBar.css'

function NavBar() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('loggedIn') === 'true')

  useEffect(() => {
    const syncAuthState = () => setIsLoggedIn(localStorage.getItem('loggedIn') === 'true')
    window.addEventListener('auth-change', syncAuthState)
    window.addEventListener('storage', syncAuthState)

    return () => {
      window.removeEventListener('auth-change', syncAuthState)
      window.removeEventListener('storage', syncAuthState)
    }
  }, [])

  function handleLogout() {
    localStorage.removeItem('loggedIn')
    window.dispatchEvent(new Event('auth-change'))
    navigate('/')
  }

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand" to="/">Student Management System</Link>
        <div className="nav-links">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/dashboard">Dashboard</Link>
          {isLoggedIn ? (
            <button className="nav-action nav-action-secondary" type="button" onClick={handleLogout}>Log out</button>
          ) : (
            <Link className="nav-action" to="/login">Log in</Link>
          )}
        </div>
      </nav>
    </header>
  )
}

export default NavBar