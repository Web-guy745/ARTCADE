import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabaseClient'
import { uploadProfileImage } from '../lib/storage'
import SpecialtyPicker from '../components/SpecialtyPicker'
import Spinner from '../components/Spinner'

export default function EditProfile() {
  const { user, profile, refreshProfile } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState(profile?.full_name || '')
  const [bio, setBio] = useState(profile?.bio || '')
  const [country, setCountry] = useState(profile?.country || '')
  const [walletAddress, setWalletAddress] = useState(profile?.wallet_address || '')
  const [specialties, setSpecialties] = useState(profile?.specialties || [])

  const [avatarPreview, setAvatarPreview] = useState(profile?.avatar_url || '')
  const [bannerPreview, setBannerPreview] = useState(profile?.banner_url || '')
  const [avatarFile, setAvatarFile] = useState(null)
  const [bannerFile, setBannerFile] = useState(null)

  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  function handleImagePick(e, kind) {
    const file = e.target.files?.[0]
    if (!file) return
    const previewUrl = URL.createObjectURL(file)
    if (kind === 'avatar') {
      setAvatarFile(file)
      setAvatarPreview(previewUrl)
    } else {
      setBannerFile(file)
      setBannerPreview(previewUrl)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (bio.length > 500) {
      setError('Bio must be 500 characters or fewer.')
      return
    }

    setSaving(true)
    setSaved(false)

    try {
      let avatar_url = profile?.avatar_url || null
      let banner_url = profile?.banner_url || null

      if (avatarFile) {
        const { url, error: uploadErr } = await uploadProfileImage({
          file: avatarFile,
          userId: user.id,
          kind: 'avatar',
        })
        if (uploadErr) throw uploadErr
        avatar_url = url
      }

      if (bannerFile) {
        const { url, error: uploadErr } = await uploadProfileImage({
          file: bannerFile,
          userId: user.id,
          kind: 'banner',
        })
        if (uploadErr) throw uploadErr
        banner_url = url
      }

      const { error: updateErr } = await supabase
        .from('profiles')
        .update({
          full_name: fullName.trim(),
          bio: bio.trim(),
          country: country.trim(),
          wallet_address: walletAddress.trim() || null,
          specialties,
          avatar_url,
          banner_url,
        })
        .eq('id', user.id)

      if (updateErr) throw updateErr

      await refreshProfile()
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      setError(err.message || 'Something went wrong saving your profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="max-w-2xl mx-auto px-5 py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-display font-extrabold mb-1">Edit Profile</h1>
      <p className="text-charcoal/60 mb-8">
        This is what clients see when they visit your ARTCADE profile.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Banner */}
        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-2">Banner</label>
          <div className="relative h-36 md:h-44 rounded-card overflow-hidden bg-charcoal/8">
            {bannerPreview && (
              <img src={bannerPreview} alt="Banner preview" className="w-full h-full object-cover" />
            )}
            <label className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/30 transition-colors cursor-pointer group">
              <span className="opacity-0 group-hover:opacity-100 text-white font-display font-semibold text-sm bg-black/50 px-4 py-2 rounded-full transition-opacity">
                Change banner
              </span>
              <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => handleImagePick(e, 'banner')} />
            </label>
          </div>
        </div>

        {/* Avatar */}
        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-2">Avatar</label>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 rounded-full overflow-hidden bg-charcoal/8 shrink-0">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar preview" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-charcoal/30 font-display font-bold text-xl">
                  {(fullName || user?.email || '?').charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <label className="btn-secondary !px-4 !py-2 text-sm cursor-pointer">
              Upload photo
              <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => handleImagePick(e, 'avatar')} />
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">Display name</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">Bio</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            maxLength={500}
            placeholder="Tell clients about your style, experience, and what you love to create."
            className="input-field resize-none"
          />
          <p className="text-xs text-charcoal/40 mt-1 text-right">{bio.length}/500</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">Country</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. Canada"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">Specialties</label>
          <SpecialtyPicker selected={specialties} onChange={setSpecialties} />
        </div>

        <div>
          <label className="block text-sm font-semibold text-charcoal/70 mb-1.5">
            Wallet address <span className="text-charcoal/40 font-normal">(optional for now)</span>
          </label>
          <input
            type="text"
            value={walletAddress}
            onChange={(e) => setWalletAddress(e.target.value)}
            placeholder="0x…"
            className="input-field font-mono text-sm"
          />
          <p className="text-xs text-charcoal/40 mt-1">
            Full wallet connection is coming in a later phase — for now you can paste an address manually.
          </p>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex items-center gap-4">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving && <Spinner className="w-4 h-4" />}
            {saving ? 'Saving…' : 'Save Profile'}
          </button>
          <button
            type="button"
            onClick={() => navigate(`/artist/${user.id}`)}
            className="btn-secondary"
          >
            View public profile
          </button>
          {saved && <span className="text-sage font-semibold text-sm animate-fadeIn">Saved ✓</span>}
        </div>
      </form>
    </main>
  )
}
