import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import { VerifiedBadge, GenesisBadge } from '../components/Badges'
import Spinner from '../components/Spinner'

function truncateWallet(address) {
  if (!address) return null
  if (address.length <= 12) return address
  return `${address.slice(0, 6)}…${address.slice(-4)}`
}

export default function ArtistProfile() {
  const { id } = useParams()
  const { user } = useAuth()

  const [profile, setProfile] = useState(null)
  const [status, setStatus] = useState('loading') // loading | found | not_found

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', id)
        .single()

      if (cancelled) return

      if (error || !data) {
        setStatus('not_found')
      } else {
        setProfile(data)
        setStatus('found')
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [id])

  if (status === 'loading') {
    return (
      <main className="flex items-center justify-center py-32">
        <Spinner className="w-6 h-6 text-burnt" />
      </main>
    )
  }

  if (status === 'not_found') {
    return (
      <main className="max-w-md mx-auto px-5 py-24 text-center">
        <h1 className="text-2xl font-display font-bold mb-2">Artist not found</h1>
        <p className="text-charcoal/60">This profile doesn't exist or may have been removed.</p>
        <Link to="/" className="btn-primary inline-block mt-8">Back to ARTCADE</Link>
      </main>
    )
  }

  const isOwnProfile = user?.id === profile.id
  const wallet = truncateWallet(profile.wallet_address)

  return (
    <main className="pb-16">
      {/* Banner */}
      <div className="h-40 md:h-56 bg-charcoal/8 relative">
        {profile.banner_url ? (
          <img src={profile.banner_url} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-burnt/15 to-sage/15" />
        )}
      </div>

      <div className="max-w-4xl mx-auto px-5">
        {/* Avatar + header row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-12 sm:-mt-14 mb-6 gap-4">
          <div className="flex items-end gap-4">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-cream bg-charcoal/8 overflow-hidden shrink-0">
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt={profile.full_name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-charcoal/30 font-display font-bold text-3xl">
                  {(profile.full_name || '?').charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <div className="pb-1">
              <h1 className="text-xl sm:text-2xl font-display font-extrabold">{profile.full_name}</h1>
              <div className="flex flex-wrap items-center gap-2 mt-1.5">
                {profile.is_verified && <VerifiedBadge />}
                {profile.is_genesis_artist && <GenesisBadge />}
              </div>
            </div>
          </div>

          <div className="flex gap-3 sm:pb-1">
            {isOwnProfile ? (
              <Link to="/profile/edit" className="btn-secondary text-sm !px-4 !py-2">
                Edit Profile
              </Link>
            ) : (
              <button className="btn-primary text-sm !px-5 !py-2.5" disabled title="Coming with Services">
                Hire
              </button>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            {profile.bio && (
              <div className="card p-6">
                <h2 className="font-display font-bold text-sm text-charcoal/50 uppercase tracking-wide mb-2">
                  About
                </h2>
                <p className="text-charcoal/80 whitespace-pre-line leading-relaxed">{profile.bio}</p>
              </div>
            )}

            <div className="card p-6">
              <h2 className="font-display font-bold text-sm text-charcoal/50 uppercase tracking-wide mb-3">
                Portfolio
              </h2>
              <p className="text-charcoal/40 text-sm">
                This artist's portfolio gallery is coming in the next build phase.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6 space-y-4">
              {profile.country && (
                <div>
                  <p className="text-xs font-display font-bold text-charcoal/40 uppercase tracking-wide mb-1">
                    Country
                  </p>
                  <p className="text-charcoal/80 text-sm">{profile.country}</p>
                </div>
              )}

              {profile.specialties?.length > 0 && (
                <div>
                  <p className="text-xs font-display font-bold text-charcoal/40 uppercase tracking-wide mb-1.5">
                    Specialties
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.specialties.map((s) => (
                      <span
                        key={s}
                        className="text-xs font-medium bg-charcoal/6 text-charcoal/70 px-2.5 py-1 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {wallet && (
                <div>
                  <p className="text-xs font-display font-bold text-charcoal/40 uppercase tracking-wide mb-1">
                    Wallet
                  </p>
                  <p className="text-charcoal/80 text-sm font-mono">{wallet}</p>
                </div>
              )}

              {!profile.country && !profile.specialties?.length && !wallet && (
                <p className="text-charcoal/40 text-sm">
                  {isOwnProfile
                    ? 'Add your country, specialties, and wallet from Edit Profile.'
                    : 'This artist hasn\u2019t added more details yet.'}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
