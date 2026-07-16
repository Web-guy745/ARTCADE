import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user, profile } = useAuth()

  return (
    <main className="max-w-4xl mx-auto px-5 py-16">
      <div className="card p-8">
        <p className="font-display text-sage font-semibold text-sm uppercase tracking-wide mb-2">
          {profile?.role === 'client' ? 'Client Dashboard' : 'Artist Dashboard'}
        </p>
        <h1 className="text-2xl font-display font-bold mb-4">
          Welcome, {profile?.full_name || user?.email}
        </h1>
        <p className="text-gray-600">
          You're logged in. This is a placeholder — portfolio, services, and
          commission widgets will be built in the next phases.
        </p>
      </div>
    </main>
  )
}
