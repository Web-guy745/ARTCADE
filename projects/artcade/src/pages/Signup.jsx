import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('artist')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [needsConfirmation, setNeedsConfirmation] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setSubmitting(true)
    const { data, error } = await signUp({ email, password, fullName, role })
    setSubmitting(false)

    if (error) {
      setError(error.message)
      return
    }

    if (data?.user && !data.session) {
      setNeedsConfirmation(true)
    } else {
      navigate('/dashboard')
    }
  }

  if (needsConfirmation) {
    return (
      <main className="max-w-md mx-auto px-5 py-24 text-center">
        <h1 className="text-2xl font-display font-bold mb-3">Check your email</h1>
        <p className="text-gray-600">
          We sent a confirmation link to <strong>{email}</strong>. Confirm your
          address, then log in to reach your dashboard.
        </p>
        <Link to="/login" className="btn-primary inline-block mt-8">
          Go to Log In
        </Link>
      </main>
    )
  }

  return (
    <main className="max-w-md mx-auto px-5 py-16 md:py-24">
      <h1 className="text-3xl font-display font-extrabold mb-2">
        Join ARTCADE
      </h1>

      <p className="text-gray-600 mb-8">
        Create your account to start building your creative reputation.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setRole('artist')}
            className={`flex-1 py-3 rounded-xl font-display font-semibold text-sm border transition-colors ${
              role === 'artist'
                ? 'bg-burnt text-white border-burnt'
                : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            I'm an Artist
          </button>

          <button
            type="button"
            onClick={() => setRole('client')}
            className={`flex-1 py-3 rounded-xl font-display font-semibold text-sm border transition-colors ${
              role === 'client'
                ? 'bg-burnt text-white border-burnt'
                : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            I'm Hiring
          </button>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Full name
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="input-field"
            placeholder="Jordan Rivera"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Email
          </label>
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
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
            placeholder="At least 6 characters"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full"
        >
          {submitting ? 'Creating account…' : 'Create Account'}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-6 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-burnt font-semibold">
          Log in
        </Link>
      </p>
    </main>
  )
}