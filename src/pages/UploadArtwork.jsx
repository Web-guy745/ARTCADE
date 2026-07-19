import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { uploadArtworkImage, createArtwork } from '../lib/artwork'

export default function UploadArtwork() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [file, setFile] = useState(null)

  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!file) {
      setError('Please select an artwork image.')
      return
    }

    setUploading(true)

    try {
      const { url, error: uploadError } = await uploadArtworkImage({
        file,
        userId: user.id,
      })

      if (uploadError) throw uploadError

      const { error: dbError } = await createArtwork({
        artist_id: user.id,
        title,
        description,
        category,
        image_url: url,
      })

      if (dbError) throw dbError

      navigate(`/artist/${user.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <main className="max-w-xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold mb-6">
        Upload Artwork
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          type="text"
          placeholder="Artwork title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-field"
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input-field"
          rows={4}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input-field"
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />

        {error && (
          <p className="text-red-600 text-sm">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="btn-primary"
        >
          {uploading ? 'Uploading...' : 'Publish Artwork'}
        </button>
      </form>
    </main>
  )
}