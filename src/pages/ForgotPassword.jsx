import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ForgotPassword() {
  const { resetPassword } = useAuth()

  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!email.trim()) {
      setError('Enter your email address.')
      return
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    if (submitting) return

    setSubmitting(true)
    const { error } = await resetPassword(email.trim())
    setSubmitting(false)

    if (error) {
      setError(friendlyError(error.message))
      return
    }

    // Always show the same success state, whether or not the account exists,
    // so we don't leak which emails are registered.
    setSent(true)
  }

  function friendlyError(message) {
    if (/rate limit/i.test(message)) {
      return 'Too many requests. Please wait a moment and try again.'
    }
    return "Something went wrong sending your reset link. Please try again."
  }

  return (
    <main className="max-w-md mx-auto px-5 py-16 md:py-24">
      <div className="card p-8 animate-fadeIn">
        {sent ? (
          <div className="text-center animate-fadeIn">
            <div className="mx-auto mb-5 w-14 h-14 rounded-full bg-sage/15 flex items-center justify-center animate-popIn">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#8AA66A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h1 className="text-xl font-display font-bold mb-2">Check your inbox</h1>
            <p className="text-charcoal/60">
              If an account exists for <strong>{email.trim()}</strong>, we've sent a
              password reset link. Please check your inbox.
            </p>
            <Link to="/login" className="btn-secondary inline-block mt-8">
              Back to Log In
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-display font-bold mb-2">Forgot your password?</h1>
            <p className="text-charcoal/60 mb-8">
              Enter the email address associated with your account and we'll send you
              a secure password reset link.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  placeholder="you@example.com"
                  autoFocus
                />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting && <Spinner className="w-4 h-4" />}
                {submitting ? 'Sending…' : 'Send Reset Link'}
              </button>
            </form>

            <p className="text-sm text-charcoal/60 mt-6 text-center">
              Remembered your password?{' '}
              <Link to="/login" className="text-burnt font-semibold">Log in</Link>
            </p>
          </>
        )}
      </div>
    </main>
  )
}
