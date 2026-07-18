import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import Spinner from '../components/Spinner'

export default function ResetPassword() {
  const { updatePassword } = useAuth()
  const navigate = useNavigate()

  // 'checking' | 'ready' | 'invalid'
  const [status, setStatus] = useState('checking')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    // Supabase fires PASSWORD_RECOVERY once it parses the recovery token from the URL.
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setStatus('ready')
      }
    })

    // Fallback in case the event already fired before this component mounted:
    // if a session exists at all, allow the reset form.
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setStatus('ready')
    })

    const timeout = setTimeout(() => {
      setStatus((current) => (current === 'checking' ? 'invalid' : current))
    }, 4000)

    return () => {
      listener.subscription.unsubscribe()
      clearTimeout(timeout)
    }
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!password || !confirmPassword) {
      setError('Fill in both password fields.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (submitting) return

    setSubmitting(true)
    const { error } = await updatePassword(password)
    setSubmitting(false)

    if (error) {
      setError('Could not update your password. Please request a new reset link.')
      return
    }

    setSuccess(true)
    setTimeout(() => navigate('/login'), 2200)
  }

  return (
    <main className="max-w-md mx-auto px-5 py-16 md:py-24">
      <div className="card p-8 animate-fadeIn">
        {status === 'checking' && (
          <div className="text-center py-8">
            <Spinner className="w-6 h-6 text-burnt mx-auto mb-4" />
            <p className="text-charcoal/60">Verifying your reset link…</p>
          </div>
        )}

        {status === 'invalid' && (
          <div className="text-center animate-fadeIn">
            <h1 className="text-xl font-display font-bold mb-2">Link expired or invalid</h1>
            <p className="text-charcoal/60">
              This password reset link is no longer valid. Reset links expire after a
              while, so please request a new one.
            </p>
            <Link to="/forgot-password" className="btn-primary inline-block mt-8">
              Request a New Link
            </Link>
          </div>
        )}

        {status === 'ready' && (
          success ? (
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
              <h1 className="text-xl font-display font-bold mb-2">Password updated successfully.</h1>
              <p className="text-charcoal/60">Taking you to Log In…</p>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-display font-bold mb-2">Set a new password</h1>
              <p className="text-charcoal/60 mb-8">
                Choose a new password for your account.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">
                    New password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input-field pr-12"
                      placeholder="At least 6 characters"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-charcoal/50 hover:text-charcoal"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">
                    Confirm password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="input-field pr-12"
                      placeholder="Re-enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-charcoal/50 hover:text-charcoal"
                    >
                      {showConfirm ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button type="submit" disabled={submitting} className="btn-primary w-full">
                  {submitting && <Spinner className="w-4 h-4" />}
                  {submitting ? 'Updating…' : 'Update Password'}
                </button>
              </form>
            </>
          )
        )}
      </div>
    </main>
  )
}
