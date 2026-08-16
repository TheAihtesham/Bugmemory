import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { getEmbedding } from '@/lib/gemini/embedding'

type Props = { params: Promise<{ id: string }> }

export async function DELETE(request: Request, { params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  const { error } = await supabase
    .from('bugs')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}

export async function PATCH(request: Request, { params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  const { errorText, fixText, project } = await request.json()
  if (!errorText || !fixText) {
    return NextResponse.json({ error: 'errorText and fixText are required' }, { status: 400 })
  }

  const embedding = await getEmbedding(errorText)

  const { data, error } = await supabase
    .from('bugs')
    .update({ error_text: errorText, fix_text: fixText, project, embedding })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  if (!data || data.length === 0) {
    return NextResponse.json({ error: "Bug not found, or you don't have permission to edit it" }, { status: 404 })
  }

  return NextResponse.json({ bug: data[0] })
}