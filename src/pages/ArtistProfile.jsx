import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { deleteArtwork } from '../lib/artwork'
import { useAuth } from '../context/AuthContext'
import { VerifiedBadge, GenesisBadge } from '../components/Badges'
import Spinner from '../components/Spinner'

function truncateWallet(address) {
if (!address) return null
if (address.length <= 12) return address
return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export default function ArtistProfile() {
const { id } = useParams()
const { user } = useAuth()

const [profile, setProfile] = useState(null)
const [portfolioItems, setPortfolioItems] = useState([])
const [status, setStatus] = useState('loading')
const [selectedArtwork, setSelectedArtwork] = useState(null)

useEffect(() => {
let cancelled = false

async function loadProfile() {  
  setStatus('loading')  

  const { data, error } = await supabase  
    .from('profiles')  
    .select('*')  
    .eq('id', id)  
    .single()  

  if (cancelled) return  

  if (error || !data) {  
    setStatus('not_found')  
    return  
  }  

  setProfile(data)  
  setStatus('found')  

  const { data: artworkData } = await supabase  
    .from('artworks')  
    .select('*')  
    .eq('artist_id', id)  
    .order('created_at', { ascending: false })  
    console.log("Artwork data:", artworkData)  


  if (!cancelled) {  
    setPortfolioItems(artworkData || [])  
  }  
}  

loadProfile()  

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
<h1 className="text-2xl font-display font-bold mb-2">
Artist not found
</h1>

<p className="text-charcoal/60">  
      This profile doesn't exist or may have been removed.  
    </p>  

    <Link  
      to="/"  
      className="btn-primary inline-block mt-8"  
    >  
      Back to ARTCADE  
    </Link>  
  </main>  
)

}

const isOwnProfile = user?.id === profile.id
const wallet = truncateWallet(profile.wallet_address)
async function handleDeleteArtwork(id) {
const confirmed = window.confirm(
'Delete this artwork? This cannot be undone.'
)

if (!confirmed) return

const { error } = await deleteArtwork(id)

if (error) {
alert(error.message)
return
}

setPortfolioItems((items) =>
items.filter((item) => item.id !== id)
)

setSelectedArtwork(null)
}

return (
<main className="pb-16">{/* Banner */}
<div className="relative h-52 overflow-hidden rounded-b-3xl">
{profile.banner_url ? (
<img  
src={profile.banner_url}  
alt=""  
className="w-full h-full object-cover"  
/>
) : (
<div className="w-full h-full bg-gradient-to-br from-burnt/15 to-sage/15" />
)}
</div>

<div className="max-w-4xl mx-auto px-5 -mt-14 relative z-10">  
    {/* Avatar + header */}  
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-6 gap-4">  
      <div className="flex items-end gap-4">  
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-cream bg-charcoal/8 overflow-hidden shrink-0">  
          {profile.avatar_url ? (  
            <img  
              src={profile.avatar_url}  
              alt={profile.full_name}  
              className="w-full h-full object-cover"  
            />  
          ) : (  
            <div className="w-full h-full flex items-center justify-center text-charcoal/30 font-display font-bold text-3xl">  
              {(profile.full_name || '?').charAt(0).toUpperCase()}  
            </div>  
          )}  
        </div>  

        <div className="pb-1">  
          <h1 className="text-xl sm:text-2xl font-display font-extrabold">  
            {profile.full_name}  
          </h1>  

          <div className="flex flex-wrap items-center gap-2 mt-1.5">  
            {profile.is_verified && <VerifiedBadge />}  
            {profile.is_genesis_artist && <GenesisBadge />}  
          </div>  
        </div>  
      </div>  

      <div className="flex gap-3 sm:pb-1">  
        {isOwnProfile ? (  
          <>  
            <Link  
              to="/profile/edit"  
              className="btn-secondary text-sm !px-4 !py-2"  
            >  
              Edit Profile  
            </Link>  
          </>  
        ) : (  
          <button  
            className="btn-primary text-sm !px-5 !py-2.5"  
            disabled  
          >  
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

            <p className="text-charcoal/80 whitespace-pre-line leading-relaxed">  
              {profile.bio}  
            </p>  
          </div>  
        )}  

        <div className="card p-6">  
          <h2 className="font-display font-bold text-sm text-charcoal/50 uppercase tracking-wide mb-4">  
            Portfolio  
          </h2>  

          {portfolioItems.length > 0 ? (  
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">  
              {portfolioItems.map((item) => (  
                <div

key={item.id}
onClick={() => setSelectedArtwork(item)}
className="rounded-xl overflow-hidden border border-charcoal/10 bg-white cursor-pointer transition hover:shadow-lg"

> 

<img  
                    src={item.image_url}  
                    alt={item.title}  
                    className="w-full aspect-square object-cover"  
                  />  

                  <div className="p-3">  
                    <h3 className="font-semibold">  
                      {item.title}  
                    </h3>  

                    {item.description && (  
                      <p className="text-sm text-charcoal/60 mt-1">  
                        {item.description}  
                      </p>  
                    )}  
                  </div>  
                </div>  
              ))}  
            </div>  
          ) : (<p className="text-charcoal/40 text-sm">  
              {isOwnProfile  
                ? "You haven't uploaded any work yet."  
                : "No portfolio pieces yet."}  
            </p>  
          )}  
        </div>  
      </div>  

      <div className="space-y-6">  
        <div className="card p-6 space-y-4">  
          {profile.country && (  
            <div>  
              <p className="text-xs font-display font-bold text-charcoal/40 uppercase tracking-wide mb-1">  
                Country  
              </p>  

              <p className="text-charcoal/80 text-sm">  
                {profile.country}  
              </p>  
            </div>  
          )}  

          {profile.specialties?.length > 0 && (  
            <div>  
              <p className="text-xs font-display font-bold text-charcoal/40 uppercase tracking-wide mb-1.5">  
                Specialties  
              </p>  

              <div className="flex flex-wrap gap-2">  
                {profile.specialties.map((specialty) => (  
                  <span  
                    key={specialty}  
                    className="px-2 py-1 rounded-full bg-charcoal/10 text-xs"  
                  >  
                    {specialty}  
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

              <p className="font-mono text-sm text-charcoal/80">  
                {wallet}  
              </p>  
            </div>  
          )}  

          {!profile.country &&  
            !profile.specialties?.length &&  
            !wallet && (  
              <p className="text-charcoal/40 text-sm">  
                {isOwnProfile  
                  ? "Complete your profile to help clients know more about you."  
                  : "This artist hasn't added more details yet."}  
              </p>  
            )}  
        </div>  
      </div>  
    </div>  
  </div>

{selectedArtwork && (

  <div  
    className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"  
    onClick={() => setSelectedArtwork(null)}  
  >  
    <div  
      className="relative max-w-5xl w-full"  
      onClick={(e) => e.stopPropagation()}  
    >  
      <button  
        onClick={() => setSelectedArtwork(null)}  
        className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 text-xl font-bold shadow"  
      >  
        ×  
      </button>  <img  
    src={selectedArtwork.image_url}  
    alt={selectedArtwork.title}  
    className="w-full max-h-[80vh] object-contain rounded-xl"  
  />  

  <div className="bg-white rounded-b-xl p-5">  
    <h2 className="text-xl font-display font-bold">  
      {selectedArtwork.title}  
    </h2>  

    {selectedArtwork.description && (  
      <p className="mt-2 text-charcoal/70">  
        {selectedArtwork.description}  
      </p>  
    )}  

    {selectedArtwork.category && (  
      <span className="inline-block mt-3 px-3 py-1 rounded-full bg-charcoal/10 text-sm">  
        {selectedArtwork.category}  
      </span>  
    )} 
    {isOwnProfile && (
  <button
    onClick={(e) => {
      e.stopPropagation()
      handleDeleteArtwork(selectedArtwork.id)
    }}
    className="mt-5 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
  >
    Delete Artwork
  </button>
)}
  </div>  
</div>

  </div>  
)}  
    </main>  
  )  
}  
