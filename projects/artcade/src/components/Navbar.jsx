import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import logo from '../assets/logo.png'

export default function Navbar() {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-gray-200">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="ARTCADE" className="h-9 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8 font-display text-sm font-semibold text-gray-800">
          <Link to="/" className="hover:text-burnt transition-colors">Home</Link>
          <span className="text-gray-300 cursor-default">Discover</span>
          <span className="text-gray-300 cursor-default">Categories</span>
          <span className="text-gray-300 cursor-default">About</span>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:inline text-sm text-gray-600 font-medium">
                {profile?.full_name || user.email}
              </span>
              <Link to="/dashboard" className="btn-secondary !px-4 !py-2 text-sm">Dashboard</Link>
              <button onClick={handleSignOut} className="btn-primary !px-4 !py-2 text-sm">
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary !px-4 !py-2 text-sm">Log In</Link>
              <Link to="/signup" className="btn-primary !px-4 !py-2 text-sm">Become an Artist</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
