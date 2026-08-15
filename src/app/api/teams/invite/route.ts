import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY!)

export async function POST(request: Request) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Not logged in' }, { status: 401 })
  }

  const { email } = await request.json()
  if (!email) {
    return NextResponse.json({ error: 'email is required' }, { status: 400 })
  }

  const { data: membership } = await supabase
    .from('team_members')
    .select('team_id, teams(name)')
    .eq('user_id', user.id)
    .limit(1)
    .single()

  if (!membership) {
    return NextResponse.json({ error: 'No team found' }, { status: 400 })
  }

  const { data: invite, error } = await supabase
    .from('team_invites')
    .insert({ team_id: membership.team_id, email, invited_by: user.id })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  // Send the actual email - if this fails, the invite record still exists,
  // so the person can still join if they hear about it another way. We log
  // the email error but don't fail the whole request over it.
  try {
    await resend.emails.send({
      from: 'BugMemory <onboarding@resend.dev>',
      to: email,
      subject: `${user.email} invited you to BugMemory`,
      html: `
        <p>${user.email} invited you to join their team's bug archive on BugMemory.</p>
        <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/signup?invite_email=${encodeURIComponent(email)}">Accept invite & sign up</a></p>
        <p>If you already have an account, just log in with this email to join automatically.</p>
      `,
    })
  } catch (emailError) {
    console.error('Failed to send invite email:', emailError)
  }

  return NextResponse.json({ invite }, { status: 201 })
}