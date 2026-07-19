import { supabase } from './supabaseClient'

export async function uploadProfileImage({ file, userId, kind = 'avatar' }) {
  if (!file) {
    return { url: null, error: new Error('No file selected.') }
  }

  const extension = file.name.split('.').pop()
  const filePath = `${userId}/${kind}-${Date.now()}.${extension}`

  const { error: uploadError } = await supabase.storage
    .from('profiles')
    .upload(filePath, file, {
      upsert: true,
    })

  if (uploadError) {
    return { url: null, error: uploadError }
  }

  const { data } = supabase.storage
    .from('profiles')
    .getPublicUrl(filePath)

  return {
    url: data.publicUrl,
    error: null,
  }
}