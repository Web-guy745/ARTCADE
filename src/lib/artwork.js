import { supabase } from './supabaseClient'

export async function uploadArtworkImage({ file, userId }) {
  if (!file) {
    return { url: null, error: new Error('No image selected.') }
  }

  const extension = file.name.split('.').pop()
  const filePath = `${userId}/${Date.now()}.${extension}`

  const { error } = await supabase.storage
    .from('artworks')
    .upload(filePath, file, {
      upsert: true,
    })

  if (error) {
    return { url: null, error }
  }

  const { data } = supabase.storage
    .from('artworks')
    .getPublicUrl(filePath)

  return {
    url: data.publicUrl,
    error: null,
  }
}

export async function createArtwork(artwork) {
  const { data, error } = await supabase
    .from('artworks')
    .insert(artwork)
    .select()
    .single()

  return { data, error }
}
export async function deleteArtwork(id) {
  const { error } = await supabase
    .from('artworks')
    .delete()
    .eq('id', id)

  return { error }
}