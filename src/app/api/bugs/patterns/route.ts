import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Not logged in' }, { status: 401 })

  const { data: bugs, error } = await supabase
    .from('bugs')
    .select('project, tags, created_at')
    .eq('user_id', user.id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const projectCounts: Record<string, number> = {}
  for (const bug of bugs) {
    const key = bug.project || 'Untagged'
    projectCounts[key] = (projectCounts[key] || 0) + 1
  }

  const topProjects = Object.entries(projectCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([project, count]) => ({ project, count }))

  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
  const recentCount = bugs.filter((b) => new Date(b.created_at) > thirtyDaysAgo).length

  return NextResponse.json({ totalBugs: bugs.length, recentCount, topProjects })
}