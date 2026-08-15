import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getEmbedding } from '@/lib/gemini/embedding'
import { saveLimit } from '@/lib/ratelimit'

export async function POST(request: Request) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Not logged in' }, { status: 401 })
  }

  const { success } = await saveLimit.limit(user.id)
  if (!success) {
    return NextResponse.json({ error: 'Rate limit reached. Try again in a minute.' }, { status: 429 })
  }

  const { errorText, fixText, project, isPublic } = await request.json()
  if (!errorText || !fixText) {
    return NextResponse.json({ error: 'errorText and fixText are required' }, { status: 400 })
  }

  const embedding = await getEmbedding(errorText)

  const { data, error } = await supabase
    .from('bugs')
    .insert({
      user_id: user.id,
      error_text: errorText,
      fix_text: fixText,
      project,
      is_public: !!isPublic,
      embedding,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ bug: data }, { status: 201 })
}