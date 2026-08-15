'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { BugIcon, SearchIcon, LibraryIcon, PatternsIcon } from '@/components/icons'
import type { User } from '@supabase/supabase-js'

const navItems = [
  { href: '/search', label: 'Search', Icon: SearchIcon },
  { href: '/library', label: 'Library', Icon: LibraryIcon },
  { href: '/patterns', label: 'Patterns', Icon: PatternsIcon },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()

  const [user, setUser] = useState<User | null>(null)
  const [checked, setChecked] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const supabase = createClient()

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setChecked(true)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setChecked(true)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  // Close the mobile drawer automatically whenever the route changes
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  async function handleLogout() {
    if (loggingOut) return
    setLoggingOut(true)

    const supabase = createClient()
    await supabase.auth.signOut()

    router.replace('/login')
    router.refresh()
  }

  const initials = user?.email?.split('@')[0].slice(0, 2).toUpperCase() || 'ME'
  const isCommunity = pathname === '/community' || pathname.startsWith('/public/')

  return (
    <div className="h-screen bg-paper text-ink font-serif flex overflow-hidden">

      {/* Mobile top bar - only visible below lg */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-line flex items-center justify-between px-4 z-30">
        <Link href="/search" className="flex items-center gap-2">
          <BugIcon className="w-5 h-5 text-stamp" />
          <span className="font-mono text-sm font-bold tracking-tight">BugMemory</span>
        </Link>

        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 -mr-2"
          aria-label="Open menu"
        >
          <span className="block w-5 h-[1.5px] bg-ink mb-1.5" />
          <span className="block w-5 h-[1.5px] bg-ink mb-1.5" />
          <span className="block w-5 h-[1.5px] bg-ink" />
        </button>
      </div>

      {/* Mobile backdrop - closes drawer on tap outside */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-ink/30 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar - fixed drawer on mobile, static column on lg+ */}
      <aside
        className={`
          fixed lg:static top-0 left-0 h-full w-[240px]
          border-r border-line bg-white flex flex-col flex-shrink-0
          z-50 transition-transform duration-200
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="px-5 pt-6 pb-5 border-b border-line flex items-center justify-between">
          <Link href="/search" className="group flex items-center gap-2.5">
            <BugIcon className="w-6 h-6 text-stamp transition-transform group-hover:rotate-[-5deg]" />
            <div>
              <div className="font-mono text-[16px] font-bold tracking-[-0.03em] text-ink">
                BugMemory
              </div>
              <div className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.2em] mt-0.5">
                Personal Archive
              </div>
            </div>
          </Link>

          {/* Close button - mobile only */}
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 text-ink-soft"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 px-3 py-6 overflow-y-auto">
          <div className="px-3 mb-3">
            <span className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.2em]">
              Your archive
            </span>
          </div>

          <div className="space-y-1">
            {navItems.map(({ href, label, Icon }) => {
              const active = pathname === href || pathname.startsWith(`${href}/`)

              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative flex items-center gap-3 px-3 py-3 rounded-sm font-mono text-[10px] uppercase tracking-[0.08em] transition-all ${
                    active ? 'bg-ink text-paper' : 'text-ink hover:bg-paper'
                  }`}
                >
                  {active && <span className="absolute left-0 top-2 bottom-2 w-[2px] bg-stamp" />}
                  <Icon className={`w-[17px] h-[17px] flex-shrink-0 ${active ? 'text-paper' : 'text-ink-soft'}`} />
                  <span className="flex-1">{label}</span>
                  {active && <span className="text-[10px] opacity-70">→</span>}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-3 px-3 my-7">
            <span className="h-px flex-1 bg-line" />
            <span className="font-serif italic text-[9px] text-ink-soft whitespace-nowrap">field notes</span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <Link
            href="/community"
            className={`flex items-center gap-3 px-3 py-3 rounded-sm border transition-colors ${
              isCommunity ? 'bg-[#f5f0e5] border-archive/40' : 'border-transparent hover:bg-paper hover:border-line'
            }`}
          >
            <div className={`w-7 h-7 flex items-center justify-center border rotate-[-2deg] flex-shrink-0 ${
              isCommunity ? 'border-archive/50' : 'border-line'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isCommunity ? 'bg-archive' : 'bg-ink-soft'}`} />
            </div>

            <div className="flex-1 min-w-0">
              <div className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                isCommunity ? 'text-archive' : 'text-ink'
              }`}>
                Community
              </div>
              <div className="font-mono text-[7px] text-ink-soft mt-0.5 truncate">
                Shared developer fixes
              </div>
            </div>

            <span className={`font-mono text-[10px] ${isCommunity ? 'text-archive' : 'text-ink-soft'}`}>→</span>
          </Link>
        </nav>

        <div className="border-t border-line p-3">
          {!checked ? (
            <div className="px-3 py-3">
              <div className="h-2 w-20 bg-line/50 animate-pulse" />
              <div className="h-2 w-14 bg-line/30 animate-pulse mt-2" />
            </div>
          ) : user ? (
            <div>
              <div className="flex items-center gap-3 px-3 py-2.5">
                <div className="relative w-8 h-8 bg-ink text-paper flex items-center justify-center rotate-[-2deg] flex-shrink-0">
                  <span className="font-mono text-[9px] font-bold">{initials}</span>
                  <span className="absolute -right-1 -bottom-1 w-2 h-2 bg-archive border-2 border-white rounded-full" />
                </div>

                <div className="min-w-0">
                  <div className="font-mono text-[9px] text-ink uppercase tracking-wide">Developer</div>
                  <div className="font-mono text-[7px] text-ink-soft truncate mt-0.5 max-w-[155px]">
                    {user.email}
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-line my-2" />

              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full flex items-center justify-between px-3 py-2 font-mono text-[9px] text-ink-soft uppercase tracking-[0.1em] rounded-sm hover:bg-paper hover:text-ink transition-colors disabled:opacity-50"
              >
                <span>{loggingOut ? 'Closing archive...' : 'Log out'}</span>
                <span>→</span>
              </button>
            </div>
          ) : (
            <div className="bg-paper border border-line p-3">
              <div className="font-mono text-[9px] text-ink uppercase tracking-[0.08em]">
                Your archive is waiting.
              </div>
              <div className="font-serif italic text-xs text-ink-soft mt-1.5 mb-3">
                Log in to save your fixes.
              </div>

              <Link
                href="/login"
                className="block text-center bg-ink text-paper font-mono text-[9px] uppercase tracking-[0.12em] py-2.5 rounded-sm hover:bg-ink/90 transition"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                className="block text-center font-mono text-[8px] text-archive uppercase tracking-wide mt-2 hover:underline underline-offset-4"
              >
                Create free archive
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Main content - padded top on mobile to clear the fixed top bar */}
      <main className="flex-1 min-w-0 overflow-y-auto pt-14 lg:pt-0">
        {children}
      </main>

    </div>
  )
}