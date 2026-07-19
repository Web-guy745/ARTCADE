import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import Spinner from '../components/Spinner'
import { VerifiedBadge, GenesisBadge } from '../components/Badges'

export default function BrowseArtists() {
  const [artists, setArtists] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadArtists() {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'artist')
        .order('full_name')

      setArtists(data || [])
      setLoading(false)
    }

    loadArtists()
  }, [])

  if (loading) {
    return (
      <main className="flex justify-center py-20">
        <Spinner className="w-6 h-6 text-burnt" />
      </main>
    )
  }

  return (
    <main className="max-w-6xl mx-auto px-5 py-16">
      <h1 className="text-3xl font-display font-bold mb-8">
        Browse Artists
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artists.map((artist) => (
          <div
            key={artist.id}
            className="card p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-charcoal/10">
                {artist.avatar_url ? (
                  <img
                    src={artist.avatar_url}
                    alt={artist.full_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-bold">
                    {artist.full_name?.charAt(0)}
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-display font-bold">
                  {artist.full_name}
                </h2>

                <div className="flex gap-2 mt-1">
                  {artist.is_verified && <VerifiedBadge />}
                  {artist.is_genesis_artist && <GenesisBadge />}
                </div>
              </div>
            </div>

            <p className="text-sm text-charcoal/60 mb-5 line-clamp-3">
              {artist.bio || 'No bio yet.'}
            </p>

            <Link
              to={`/artist/${artist.id}`}
              className="btn-primary w-full text-center block"
            >
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </main>
  )
}