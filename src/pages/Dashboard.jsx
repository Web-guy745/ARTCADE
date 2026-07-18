import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function profileCompletion(profile) {
  if (!profile) return 0
  const fields = [profile.bio, profile.country, profile.avatar_url, profile.specialties?.length > 0]
  const filled = fields.filter(Boolean).length
  return Math.round((filled / fields.length) * 100)
}

export default function Dashboard() {
  const { user, profile } = useAuth()
  const completion = profileCompletion(profile)

  return (
    <main className="max-w-4xl mx-auto px-5 py-16 space-y-6">
      <div className="card p-8">
        <p className="font-display text-sage font-semibold text-sm uppercase tracking-wide mb-2">
          {profile?.role === 'client' ? 'Client Dashboard' : 'Artist Dashboard'}
        </p>
        <h1 className="text-2xl font-display font-bold mb-4">
          Welcome, {profile?.full_name || user?.email}
        </h1>
        <p className="text-charcoal/60">
          Portfolio, services, and commission widgets will be built in the next phases.
        </p>
      </div>

      {profile?.role === 'artist' && (
        <div className="card p-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold">Profile completion</h2>
            <span className="text-sm font-semibold text-charcoal/60">{completion}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-charcoal/8 overflow-hidden mb-5">
            <div
              className="h-full bg-burnt transition-all duration-500"
              style={{ width: `${completion}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/profile/edit" className="btn-primary text-sm !px-5 !py-2.5">
              {completion < 100 ? 'Complete your profile' : 'Edit Profile'}
            </Link>
            <Link to={`/artist/${user.id}`} className="btn-secondary text-sm !px-5 !py-2.5">
              View public profile
            </Link>
          </div>
        </div>
      )}
    </main>
  )
}
