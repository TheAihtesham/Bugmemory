'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { BugIcon } from '@/components/icons'

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()

    if (loading) return

    setLoading(true)
    setError('')

    const supabase = createClient()

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) {
      setError(
        error.message === 'Invalid login credentials'
          ? 'Email or password is incorrect.'
          : error.message
      )
      setLoading(false)
      return
    }

    const redirect = searchParams.get('redirect') || '/search'

    // Prevent unexpected external redirects
    const safeRedirect = redirect.startsWith('/') ? redirect : '/search'

    router.push(safeRedirect)
    router.refresh()
  }

  return (
    <main className="min-h-screen bg-paper text-ink font-serif relative overflow-hidden">
      {/* Subtle paper grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(30,30,30,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(30,30,30,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Decorative archive marks */}
      <div className="pointer-events-none absolute left-[8%] top-[18%] hidden lg:block rotate-[-7deg]">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
          Archive / 001
        </div>

        <div className="mt-2 h-px w-24 bg-line" />

        <div className="mt-2 font-mono text-[9px] text-ink-soft">
          PERSONAL DEBUG LOG
        </div>
      </div>

      <div className="pointer-events-none absolute right-[9%] bottom-[20%] hidden lg:block rotate-[5deg]">
        <div className="border border-stamp/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-stamp">
          Private Archive
        </div>
      </div>

      <div className="relative min-h-screen flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-[420px]">

          {/* Brand */}
          <div className="text-center mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 group"
            >
              <BugIcon className="w-5 h-5 text-stamp transition-transform group-hover:rotate-[-8deg]" />

              <span className="font-mono text-[17px] font-bold tracking-tight">
                BugMemory
              </span>
            </Link>

            <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
              Personal debugging archive
            </div>
          </div>

          {/* Main card */}
          <div className="relative">

            {/* Sketchy offset border */}
            <div className="absolute -inset-[3px] border border-ink/15 rounded-[3px] rotate-[0.35deg]" />

            <div className="relative bg-white border border-line rounded-[3px] p-6 sm:p-7 shadow-[2px_3px_0_rgba(0,0,0,0.04)]">

              {/* Card heading */}
              <div className="flex items-start justify-between mb-7">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft mb-2">
                    Archive access
                  </div>

                  <h1 className="font-mono text-xl font-bold tracking-tight">
                    Welcome back.
                  </h1>

                  <p className="font-mono text-[11px] text-ink-soft mt-1.5 leading-relaxed">
                    Pick up where your debugging memory left off.
                  </p>
                </div>

                {/* Tiny file number */}
                <div className="font-mono text-[9px] text-ink-soft border border-line px-2 py-1 rotate-[2deg]">
                  FILE 01
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft mb-1.5"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="
                      w-full h-11 px-3
                      bg-paper/40
                      border border-line
                      rounded-[2px]
                      font-mono text-sm
                      text-ink
                      placeholder:text-ink-soft/50
                      transition-all
                      focus:outline-none
                      focus:border-ink
                      focus:bg-white
                    "
                  />
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="password"
                      className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft"
                    >
                      Password
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      required
                      className="
                        w-full h-11 px-3 pr-16
                        bg-paper/40
                        border border-line
                        rounded-[2px]
                        font-mono text-sm
                        text-ink
                        placeholder:text-ink-soft/50
                        transition-all
                        focus:outline-none
                        focus:border-ink
                        focus:bg-white
                      "
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="
                        absolute right-2 top-1/2 -translate-y-1/2
                        px-2 py-1
                        font-mono text-[9px]
                        uppercase tracking-wide
                        text-ink-soft
                        hover:text-ink
                        transition-colors
                      "
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="relative border border-stamp/30 bg-stamp/[0.045] rounded-[2px] px-3 py-2.5">

                    <div className="flex gap-2.5 items-start">
                      <span className="mt-[1px] text-stamp font-mono text-xs">
                        !
                      </span>

                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-stamp mb-0.5">
                          Access error
                        </div>

                        <div className="font-mono text-[11px] leading-relaxed text-stamp">
                          {error}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Login button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    relative w-full h-11
                    bg-ink text-paper
                    border border-ink
                    rounded-[2px]
                    font-mono text-[10px]
                    uppercase tracking-[0.15em]
                    transition-all
                    hover:bg-ink/90
                    active:translate-y-px
                    disabled:opacity-60
                    disabled:cursor-not-allowed
                    overflow-hidden
                  "
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="w-3 h-3 border border-paper/40 border-t-paper rounded-full animate-spin" />
                      Opening archive...
                    </span>
                  ) : (
                    'Open my archive →'
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-line" />

                <span className="font-mono text-[9px] uppercase tracking-widest text-ink-soft">
                  or
                </span>

                <div className="flex-1 h-px bg-line" />
              </div>

              {/* Signup */}
              <div className="text-center">
                <div className="font-mono text-[10px] text-ink-soft mb-2">
                  Don't have an archive yet?
                </div>

                <Link
                  href="/signup"
                  className="
                    inline-flex items-center justify-center
                    w-full h-10
                    border border-line
                    rounded-[2px]
                    bg-paper/30
                    font-mono text-[10px]
                    uppercase tracking-[0.13em]
                    text-ink
                    hover:border-ink
                    hover:bg-paper
                    transition-all
                  "
                >
                  Create your archive
                </Link>
              </div>

              {/* Bottom filing note */}
              <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
                <span className="font-mono text-[9px] text-ink-soft">
                  PRIVATE · SECURE · YOURS
                </span>

                <span className="font-mono text-[9px] text-ink-soft rotate-[-2deg]">
                  BM / AUTH
                </span>
              </div>
            </div>
          </div>

          {/* Bottom tagline */}
          <div className="text-center mt-7">
            <p className="font-mono text-[10px] text-ink-soft tracking-wide">
              Never solve the same bug twice.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}