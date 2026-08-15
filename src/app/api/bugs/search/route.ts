import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getEmbedding } from '@/lib/gemini/embedding'
import { guestSearchLimit, userSearchLimit } from '@/lib/ratelimit'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Rate limit BEFORE doing any expensive work (embedding call)
  const identifier = user?.id ?? request.headers.get('x-forwarded-for') ?? 'unknown'
  const limiter = user ? userSearchLimit : guestSearchLimit
  const { success, limit, remaining } = await limiter.limit(identifier)

  if (!success) {
    return NextResponse.json(
      { error: `Rate limit reached. Try again in a minute.` },
      { status: 429, headers: { 'X-RateLimit-Limit': String(limit), 'X-RateLimit-Remaining': String(remaining) } }
    )
  }

  const { errorText } = await request.json()
  if (!errorText) return NextResponse.json({ error: 'errorText is required' }, { status: 400 })

  const queryEmbedding = await getEmbedding(errorText)

  // Guests only ever see community matches - no personal archive to search
  const { data: publicResults, error: pubError } = await supabase.rpc('match_public_bugs', {
    query_embedding: queryEmbedding,
    match_threshold: 0.75,
    match_count: 3,
    exclude_user_id: user?.id ?? '00000000-0000-0000-0000-000000000000',
  })

  let privateResults: any[] = []
  if (user) {
    const { data, error } = await supabase.rpc('match_bugs', {
      query_embedding: queryEmbedding,
      match_threshold: 0.75,
      match_count: 3,
    })
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    privateResults = data
  }

  if (pubError) return NextResponse.json({ error: pubError.message }, { status: 500 })

  return NextResponse.json({ results: privateResults, communityResults: publicResults })
}