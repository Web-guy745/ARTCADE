import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    const { error } = await signIn({ email, password })
    setSubmitting(false)

    if (error) {
      setError(error.message)
      return
    }

    const redirectTo = location.state?.from || '/dashboard'
    navigate(redirectTo)
  }

  return (
    <main className="max-w-md mx-auto px-5 py-16 md:py-24">
      <h1 className="text-3xl font-display font-extrabold mb-2">Welcome back</h1>
      <p className="text-charcoal/60 mb-8">Log in to manage your portfolio and commissions.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
            placeholder="Your password"
          />
          <div className="text-right mt-1.5">
            <Link
              to="/forgot-password"
              className="text-sm text-burnt font-medium bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:0%_1px] bg-[position:0_100%] hover:bg-[length:100%_1px] transition-[background-size] duration-200"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? 'Logging in…' : 'Log In'}
        </button>
      </form>

      <p className="text-sm text-charcoal/60 mt-6 text-center">
        New to ARTCADE?{' '}
        <Link to="/signup" className="text-burnt font-semibold">Create an account</Link>
      </p>
    </main>
  )
}
