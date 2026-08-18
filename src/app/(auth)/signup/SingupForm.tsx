'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { BugIcon } from '@/components/icons'
import { track } from '@vercel/analytics'

export default function SignupForm() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const inviteEmail = searchParams.get('invite_email')
  const redirectParam = searchParams.get('redirect')

  const [email, setEmail] = useState(inviteEmail || '')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState(false)

  function getPasswordStrength(password: string) {
    if (!password) {
      return {
        label: '',
        width: '0%',
      }
    }

    if (password.length < 6) {
      return {
        label: 'Too short',
        width: '25%',
      }
    }

    let score = 0

    if (password.length >= 8) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++

    if (score <= 1) {
      return {
        label: 'Weak',
        width: '35%',
      }
    }

    if (score === 2) {
      return {
        label: 'Fair',
        width: '60%',
      }
    }

    if (score === 3) {
      return {
        label: 'Good',
        width: '80%',
      }
    }

    return {
      label: 'Strong',
      width: '100%',
    }
  }

  const passwordStrength = getPasswordStrength(password)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()

    if (loading) return

    setLoading(true)
    setError('')

    if (password.length < 6) {
      setError('Your password must contain at least 6 characters.')
      setLoading(false)
      return
    }

    const supabase = createClient()

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    })

    if (error) {
      setError(
        error.message === 'User already registered'
          ? 'An account already exists with this email. Try logging in instead.'
          : error.message
      )

      setLoading(false)
      return
    }

    if (!data.session) {
      track('signup_pending_verification')
      setCreated(true)
      setLoading(false)
      return
    }

    track('signup_completed')

    const redirect =
      redirectParam && redirectParam.startsWith('/')
        ? redirectParam
        : '/search'

    router.push(redirect)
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

      {/* Left archive note */}
      <div className="pointer-events-none absolute left-[8%] top-[18%] hidden lg:block rotate-[-6deg]">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">
          Archive / NEW
        </div>

        <div className="mt-2 h-px w-24 bg-line" />

        <div className="mt-2 font-mono text-[9px] text-ink-soft">
          CREATE PERSONAL RECORD
        </div>
      </div>

      {/* Right stamp */}
      <div className="pointer-events-none absolute right-[9%] bottom-[20%] hidden lg:block rotate-[5deg]">
        <div className="border border-archive/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-archive">
          New Archive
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

          {/* Card */}
          <div className="relative">

            {/* Slightly imperfect outer border */}
            <div className="absolute -inset-[3px] border border-ink/15 rounded-[3px] rotate-[0.35deg]" />

            <div className="relative bg-white border border-line rounded-[3px] p-6 sm:p-7 shadow-[2px_3px_0_rgba(0,0,0,0.04)]">

              {!created ? (
                <>
                  {/* Heading */}
                  <div className="flex items-start justify-between mb-7">

                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft mb-2">
                        New archive
                      </div>

                      <h1 className="font-mono text-xl font-bold tracking-tight">
                        Start remembering.
                      </h1>

                      <p className="font-mono text-[11px] text-ink-soft mt-1.5 leading-relaxed">
                        Create a private place for the bugs you've already solved.
                      </p>
                    </div>

                    <div className="font-mono text-[9px] text-ink-soft border border-line px-2 py-1 rotate-[2deg]">
                      FILE 01
                    </div>

                  </div>

                  <form onSubmit={handleSignup} className="space-y-4">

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

                        {passwordStrength.label && (
                          <span className="font-mono text-[9px] uppercase tracking-wide text-ink-soft">
                            {passwordStrength.label}
                          </span>
                        )}
                      </div>

                      <div className="relative">

                        <input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          autoComplete="new-password"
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

                      {/* Password strength */}
                      {password && (
                        <div className="mt-2">
                          <div className="h-[3px] bg-paper overflow-hidden rounded-full">
                            <div
                              className="h-full bg-ink transition-all duration-300"
                              style={{
                                width: passwordStrength.width,
                              }}
                            />
                          </div>

                          <div className="font-mono text-[9px] text-ink-soft mt-1.5">
                            Use 8+ characters with a mix of letters, numbers and symbols.
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Error */}
                    {error && (
                      <div className="border border-stamp/30 bg-stamp/[0.045] rounded-[2px] px-3 py-2.5">

                        <div className="flex gap-2.5 items-start">

                          <span className="mt-[1px] text-stamp font-mono text-xs">
                            !
                          </span>

                          <div>
                            <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-stamp mb-0.5">
                              Could not create archive
                            </div>

                            <div className="font-mono text-[11px] leading-relaxed text-stamp">
                              {error}
                            </div>
                          </div>

                        </div>

                      </div>
                    )}

                    {/* Signup button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="
                        w-full h-11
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
                      "
                    >
                      {loading ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="w-3 h-3 border border-paper/40 border-t-paper rounded-full animate-spin" />
                          Filing your archive...
                        </span>
                      ) : (
                        'Create my archive →'
                      )}
                    </button>

                  </form>

                  {/* Divider */}
                  <div className="flex items-center gap-3 my-6">

                    <div className="flex-1 h-px bg-line" />

                    <span className="font-mono text-[9px] uppercase tracking-widest text-ink-soft">
                      already filed?
                    </span>

                    <div className="flex-1 h-px bg-line" />

                  </div>

                  {/* Login */}
                  <Link
                    href="/login"
                    className="
                      flex items-center justify-center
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
                    Open existing archive
                  </Link>

                  {/* Footer */}
                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">

                    <span className="font-mono text-[9px] text-ink-soft">
                      PRIVATE · SECURE · YOURS
                    </span>

                    <span className="font-mono text-[9px] text-ink-soft rotate-[-2deg]">
                      BM / NEW
                    </span>

                  </div>
                </>
              ) : (
                /* Confirmation state */
                <div className="py-7 text-center">

                  <div className="mx-auto w-12 h-12 border border-archive/40 rounded-full flex items-center justify-center mb-5 rotate-[-5deg]">
                    <span className="font-mono text-lg text-archive">
                      ✓
                    </span>
                  </div>

                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-archive mb-2">
                    Archive created
                  </div>

                  <h1 className="font-mono text-xl font-bold tracking-tight">
                    Check your email.
                  </h1>

                  <p className="font-mono text-[11px] text-ink-soft leading-relaxed mt-3 max-w-[300px] mx-auto">
                    We sent a confirmation link to{' '}
                    <span className="text-ink">
                      {email}
                    </span>
                    .
                  </p>

                  <div className="mt-6 p-3 bg-paper/60 border border-line rounded-[2px] text-left">
                    <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-ink-soft mb-1">
                      Next step
                    </div>

                    <div className="font-mono text-[11px] text-ink leading-relaxed">
                      Confirm your email, then come back and open your archive.
                    </div>
                  </div>

                  <Link
                    href="/login"
                    className="
                      mt-5
                      flex items-center justify-center
                      w-full h-10
                      bg-ink text-paper
                      border border-ink
                      rounded-[2px]
                      font-mono text-[10px]
                      uppercase tracking-[0.13em]
                      hover:bg-ink/90
                      transition-all
                    "
                  >
                    Go to login →
                  </Link>

                </div>
              )}

            </div>
          </div>

          {/* Tagline */}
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