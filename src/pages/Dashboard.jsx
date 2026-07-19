import { useState } from 'react'
import { connectWallet } from '../lib/wallet'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function profileCompletion(profile) {
  if (!profile) return 0

  const fields = [
    profile.bio,
    profile.country,
    profile.avatar_url,
    profile.specialties?.length > 0,
  ]

  const filled = fields.filter(Boolean).length
  return Math.round((filled / fields.length) * 100)
}

export default function Dashboard() {
  const { user, profile } = useAuth()
  console.log('Dashboard profile:', profile)
  const completion = profileCompletion(profile)
  const [walletAddress, setWalletAddress] = useState('')
const [walletStatus, setWalletStatus] = useState('')

async function handleConnectWallet() {
  try {
    const wallet = await connectWallet()

    // Monad Testnet Chain ID
    if (wallet.chainId !== 10143) {
      setWalletStatus('Please switch Phantom to Monad Testnet.')
      return
    }

    setWalletAddress(wallet.address)
    setWalletStatus('🟢 Monad Wallet Connected')

    // We'll save to Supabase in the next step.
  } catch (error) {
    console.error(error)
    setWalletStatus(error.message)
  }
}

  return (
    <main className="max-w-4xl mx-auto px-5 py-16 space-y-6">
      <div className="card p-8">
        <p className="font-display text-sage font-semibold text-sm uppercase tracking-wide mb-2">
          {profile?.role === 'client'
            ? 'Client Dashboard'
            : 'Artist Dashboard'}
        </p>

        <h1 className="text-2xl font-display font-bold mb-4">
          Welcome, {profile?.full_name || user?.email}
        </h1>

        <p className="text-charcoal/60">
          Portfolio, services, and commission widgets will be built in the next
          phases.
        </p>
      </div>

    {profile?.role === 'artist' && (
  <>
    <div className="card p-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display font-bold">
          Profile completion
        </h2>

        <span className="text-sm font-semibold text-charcoal/60">
          {completion}%
        </span>
      </div>

      <div className="w-full h-2 rounded-full bg-charcoal/8 overflow-hidden mb-5">
        <div
          className="h-full bg-burnt transition-all duration-500"
          style={{ width: `${completion}%` }}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/profile/edit"
          className="btn-primary text-sm !px-5 !py-2.5"
        >
          {completion < 100 ? 'Complete your profile' : 'Edit Profile'}
        </Link>

        <Link
          to={`/artist/${user?.id}`}
          className="btn-secondary text-sm !px-5 !py-2.5"
        >
          View Public Profile
        </Link>
      </div>
    </div>

    {/* Monad Wallet */}
    <div className="card p-8">
      <h2 className="font-display font-bold text-xl mb-4">
        Monad Wallet
      </h2>

      {walletStatus && (
        <p className="mb-3">{walletStatus}</p>
      )}

      {walletAddress && (
        <p className="text-sm break-all mb-4">
          {walletAddress}
        </p>
      )}

      <button
        onClick={handleConnectWallet}
        className="btn-primary"
      >
        Connect Phantom Wallet
      </button>
    </div>

    <div className="card p-8">
      <h2 className="font-display font-bold text-xl mb-2">
        Portfolio
      </h2>

      <p className="text-charcoal/60 mb-5">
        Start building your portfolio by uploading your first artwork.
      </p>

      <Link
        to="/upload-artwork"
        className="btn-primary"
      >
        + Upload Artwork
      </Link>
    </div>
  </>
)}

      {profile?.role === 'client' && (
  <>
    <div className="card p-8">
      <h2 className="font-display font-bold text-xl mb-2">
        Discover Creative Talent
      </h2>

      <p className="text-charcoal/60 mb-6">
        Browse talented artists, review their portfolios, and hire them for your next project.
      </p>

<Link
  to="/artists"
  className="btn-primary"
>
  Browse Artists
</Link>
    </div>

    <div className="card p-8">
      <h2 className="font-display font-bold text-xl mb-5">
        Client Tools
      </h2>

      <div className="space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <span>💼 Commission Requests</span>
          <span className="text-sm text-charcoal/50">Coming Soon</span>
        </div>

        <div className="flex items-center justify-between border-b pb-3">
          <span>❤️ Saved Artists</span>
          <span className="text-sm text-charcoal/50">Coming Soon</span>
        </div>

        <div className="flex items-center justify-between">
          <span>💬 Messages</span>
          <span className="text-sm text-charcoal/50">Coming Soon</span>
        </div>
      </div>
    </div>

    <div className="card p-8 bg-burnt/5 border border-burnt/20">
      <h2 className="font-display font-bold text-lg mb-3">
        🚀 Early Access
      </h2>

      <p className="text-charcoal/70">
        ARTCADE is actively expanding. Monad-powered commissions,
        secure on-chain payments, and artist discovery are coming soon.
      </p>
    </div>
  </>
)}
    </main>
  )
}