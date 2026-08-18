'use client'

import { useState } from 'react'
import Link from 'next/link'
import { track } from '@vercel/analytics'

function BugIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="16"
        cy="17"
        rx="7"
        ry="9"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 8v18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M16 8L12 4M16 8l4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M9 12L4 9M9 17H3M9 22l-5 3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M23 12l5-3M23 17h6M23 22l5 3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="13.5" cy="13" r="1.2" fill="currentColor" />
      <circle cx="18.5" cy="13" r="1.2" fill="currentColor" />
    </svg>
  )
}

function Tape({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute h-7 w-20 bg-[#d8c9a5]/70 border-y border-[#b8a77d]/40 ${className}`}
    />
  )
}

function Arrow({
  className = '',
}: {
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 100 45"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 35C29 7 55 8 87 22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
      <path
        d="M76 15L88 22L76 28"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SectionLabel({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="h-px w-8 bg-line" />

      <span className="font-mono text-[9px] tracking-[0.22em] text-ink-soft uppercase">
        {children}
      </span>

      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

export default function SearchPage() {
  const [errorText, setErrorText] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<any[]>([])
  const [searched, setSearched] = useState(false)

  const [fixText, setFixText] = useState('')
  const [project, setProject] = useState('')
  const [saveStatus, setSaveStatus] = useState('')
  const [isPublic, setIsPublic] = useState(false)

  const [communityResults, setCommunityResults] = useState<any[]>([])

  async function handleSearch() {
    if (!errorText.trim()) return

    setLoading(true)
    setSearched(false)
    setSaveStatus('')

    try {
      const res = await fetch('/api/bugs/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ errorText }),
      })

      const data = await res.json()

      if (!res.ok) {
        alert('Search failed: ' + data.error)
        setLoading(false)
        return
      }

      setResults(data.results || [])
      setCommunityResults(data.communityResults || [])
      setSearched(true)
      track('search_performed')
    } catch {
      alert('Something went wrong while searching.')
    } finally {
      setLoading(false)
    }
  }

  async function handleSaveFix() {
    if (!errorText.trim() || !fixText.trim()) return

    setSaveStatus('Filing incident...')

    try {
      const res = await fetch('/api/bugs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          errorText,
          fixText,
          project,
          isPublic,
        }),
      })

      if (res.status === 401) {
        setSaveStatus('')
        window.location.href = '/login?redirect=/search'
        return
      }

      if (res.ok) {
        setSaveStatus('✓ Filed to your archive')
        setFixText('')
        setProject('')
        track('bug_saved')
      } else {
        const data = await res.json()
        setSaveStatus('Error: ' + data.error)
      }
    } catch {
      setSaveStatus('Error: Could not save this fix')
    }
  }

  const bestMatch = results[0]

  return (
    <main className="min-h-screen bg-paper text-ink font-serif overflow-hidden relative">
      {/* Paper grain */}
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.045]"
        style={{
          backgroundImage: `
            radial-gradient(#000 0.6px, transparent 0.6px),
            radial-gradient(#000 0.4px, transparent 0.4px)
          `,
          backgroundPosition: '0 0, 7px 9px',
          backgroundSize: '13px 13px',
        }}
      />

      {/* Notebook lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, transparent 31px, #b9b0a0 32px)',
          backgroundSize: '100% 32px',
        }}
      />

      <div className="relative z-10">


        {/* MAIN */}
        <div className="max-w-5xl mx-auto px-6 py-12 sm:py-16">
          {/* PAGE INTRO */}
          <section className="relative max-w-3xl mx-auto text-center mb-14">
            <div className="inline-flex items-center gap-2 border border-stamp/30 px-3 py-1 rotate-[-1deg]">
              <span className="w-1.5 h-1.5 bg-stamp rounded-full" />

              <span className="font-mono text-[9px] text-stamp tracking-[0.2em] uppercase">
                Archive terminal
              </span>
            </div>

            <h1 className="font-mono text-4xl sm:text-5xl font-bold tracking-[-0.05em] leading-none mt-6">
              What broke?
            </h1>

            <p className="mt-5 text-sm sm:text-base text-ink-soft leading-relaxed max-w-xl mx-auto">
              Paste the error you&apos;re staring at.
              <br />
              Let your past self do the debugging.
            </p>

            <div className="hidden sm:block absolute -right-16 top-16 text-stamp rotate-6">
              <div className="font-serif italic text-xs">
                search your memory
              </div>

              <Arrow className="w-20 mt-1" />
            </div>
          </section>

          {/* SEARCH TERMINAL */}
          <section className="relative max-w-3xl mx-auto mb-12">
            <Tape className="-top-3 left-10 rotate-[-2deg]" />

            <div className="relative bg-white border border-line shadow-[4px_5px_0_rgba(30,28,24,0.07)] rotate-[0.2deg]">
              {/* top bar */}
              <div className="border-b border-line px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BugIcon className="w-4 h-4 text-stamp" />

                  <span className="font-mono text-[9px] tracking-[0.18em] text-ink-soft uppercase">
                    Search archive
                  </span>
                </div>

                <span className="font-mono text-[8px] text-ink-soft">
                  QUERY / 001
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <label className="block font-mono text-[9px] text-stamp uppercase tracking-[0.18em] mb-3">
                  Error / stack trace
                </label>

                <textarea
                  value={errorText}
                  onChange={(e) => setErrorText(e.target.value)}
                  placeholder="Paste the error you're fighting..."
                  className="w-full min-h-32 p-4 font-mono text-xs sm:text-sm leading-relaxed border border-line bg-[#faf8f1] resize-y focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink/10 placeholder:text-ink-soft/60"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
                  <span className="font-mono text-[9px] text-ink-soft">
                    SEARCHES YOUR PRIVATE ARCHIVE
                  </span>

                  <button
                    onClick={handleSearch}
                    disabled={loading || !errorText.trim()}
                    className="relative cursor-pointer bg-ink text-paper font-mono text-[10px] tracking-[0.12em] uppercase px-6 py-3 disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 transition"
                  >
                    {loading
                      ? 'Searching memory...'
                      : 'Search my memory →'}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* SEARCH STATUS */}
          {loading && (
            <div className="max-w-3xl mx-auto mb-10">
              <div className="border border-dashed border-line bg-white/40 p-5 text-center">
                <div className="font-mono text-[10px] text-stamp uppercase tracking-[0.18em]">
                  Searching your archive...
                </div>

                <div className="font-serif italic text-sm text-ink-soft mt-2">
                  looking for something you&apos;ve already solved
                </div>
              </div>
            </div>
          )}

          {/* NO MATCH */}
          {searched && results.length === 0 && (
            <section className="relative max-w-3xl mx-auto mb-12">
              <div className="relative border border-dashed border-stamp/50 bg-[#f7eee7] p-7 rotate-[-0.5deg]">
                <div className="absolute -top-3 right-8 border border-stamp bg-paper px-2 py-1 font-mono text-[8px] text-stamp rotate-3">
                  NEW BUG
                </div>

                <div className="flex gap-4">
                  <div className="text-stamp text-2xl">?</div>

                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-stamp">
                      No record found
                    </div>

                    <p className="text-sm text-ink-soft leading-relaxed mt-2">
                      Your archive doesn&apos;t know this one yet.
                      Solve it, then file the fix below so future-you
                      doesn&apos;t have to start from zero.
                    </p>

                    <div className="font-serif italic text-xs text-stamp mt-4 rotate-[-2deg]">
                      future-you says thanks.
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* PERSONAL MATCH */}
          {bestMatch && (
            <section className="max-w-3xl mx-auto mb-14">
              <SectionLabel>Your memory</SectionLabel>

              <div className="relative bg-white border border-line shadow-[4px_5px_0_rgba(30,28,24,0.07)] rotate-[0.4deg]">
                <Tape className="-top-3 right-12 rotate-[3deg]" />

                {/* MATCH STAMP */}
                <div className="absolute top-6 right-5 sm:right-8 border-2 border-stamp text-stamp font-mono font-bold text-[10px] sm:text-xs px-3 py-1.5 uppercase tracking-wider rotate-[-8deg] bg-paper">
                  Match {(bestMatch.similarity * 100).toFixed(0)}%
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-2 mb-6 pr-24">
                    <span className="w-2 h-2 rounded-full bg-archive" />

                    <span className="font-mono text-[9px] text-archive uppercase tracking-[0.18em]">
                      Record found
                    </span>
                  </div>

                  <div className="font-mono text-[9px] text-ink-soft uppercase tracking-widest mb-2">
                    Previous error
                  </div>

                  <div className="bg-[#faf8f1] border border-line p-4 font-mono text-[11px] leading-relaxed text-ink-soft">
                    {bestMatch.error_text}
                  </div>

                  <div className="my-6 border-t border-dashed border-line" />

                  <div className="font-mono text-[9px] text-archive uppercase tracking-widest mb-2">
                    Your fix
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed">
                    {bestMatch.fix_text}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 font-mono text-[8px] text-ink-soft uppercase">
                    <span>Retrieved from your archive</span>

                    <span>✓ previously solved</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* FILE A FIX */}
          <section className="max-w-3xl mx-auto mb-14">
            <SectionLabel>Make future-you smarter</SectionLabel>

            <div className="relative bg-[#eee8d9] border border-line p-6 sm:p-8 rotate-[-0.4deg]">
              <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[1deg]" />

              <div className="mb-7">
                <div className="font-mono text-[9px] text-stamp uppercase tracking-[0.18em] mb-2">
                  Incident report
                </div>

                <h2 className="font-mono text-xl font-bold tracking-tight">
                  File this fix.
                </h2>

                <p className="text-sm text-ink-soft mt-2">
                  You solved it once. Make sure you never have to solve it
                  from scratch again.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block font-mono text-[9px] text-ink-soft uppercase tracking-widest mb-2">
                    Title
                  </label>

                  <input
                    type="text"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    placeholder="e.g. OSSBuddy"
                    className="w-full p-3 font-mono text-xs border border-line bg-white focus:outline-none focus:border-ink"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[9px] text-ink-soft uppercase tracking-widest mb-2">
                    How did you fix it?
                  </label>

                  <textarea
                    value={fixText}
                    onChange={(e) => setFixText(e.target.value)}
                    placeholder="Explain the fix in a way future-you will understand..."
                    className="w-full min-h-28 p-3 font-mono text-xs leading-relaxed border border-line bg-white resize-y focus:outline-none focus:border-ink"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    className="mt-0.5 accent-stamp"
                  />

                  <span>
                    <span className="block font-mono text-[10px] text-ink">
                      Share publicly
                    </span>

                    <span className="block font-mono text-[9px] text-ink-soft mt-1">
                      Help another developer who hits this wall.
                    </span>
                  </span>
                </label>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    onClick={handleSaveFix}
                    disabled={!errorText.trim() || !fixText.trim()}
                    className="bg-archive cursor-pointer text-white font-mono text-[10px] tracking-[0.12em] uppercase px-5 py-3 disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 transition"
                  >
                    File to my archive →
                  </button>

                  {saveStatus && (
                    <div
                      className={`font-mono text-[9px] ${saveStatus.startsWith('Error')
                        ? 'text-stamp'
                        : 'text-archive'
                        }`}
                    >
                      {saveStatus}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* COMMUNITY */}
          {communityResults.length > 0 && (
            <section className="max-w-3xl mx-auto mb-14">
              <SectionLabel>Field notes</SectionLabel>

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="font-mono text-lg font-bold">
                    From the community
                  </h2>

                  <p className="font-mono text-[9px] text-ink-soft mt-1">
                    OTHER DEVELOPERS HAVE SEEN THIS TOO.
                  </p>
                </div>

                <Link
                  href="/community"
                  className="hidden sm:block font-mono text-[9px] text-archive uppercase tracking-widest hover:underline"
                >
                  Browse all →
                </Link>
              </div>

              <div className="space-y-5">
                {communityResults.map((r, index) => (
                  <div
                    key={r.id}
                    className={`relative bg-white border border-line p-5 sm:p-6 shadow-sm ${index % 2 === 0
                      ? 'rotate-[0.4deg]'
                      : 'rotate-[-0.5deg]'
                      }`}
                  >
                    {index === 0 && (
                      <div className="absolute -top-3 right-8 font-serif italic text-[11px] text-stamp rotate-3">
                        someone else solved it
                      </div>
                    )}

                    <div className="font-mono text-[8px] text-ink-soft uppercase tracking-widest mb-3">
                      Community record #{String(index + 1).padStart(2, '0')}
                    </div>

                    <div className="bg-[#faf8f1] border border-line p-3 font-mono text-[10px] leading-relaxed text-ink-soft mb-4">
                      {r.error_text}
                    </div>

                    <div className="flex gap-3">
                      <span className="font-mono text-[9px] font-bold text-archive uppercase shrink-0">
                        Fix —
                      </span>

                      <p className="text-sm leading-relaxed">
                        {r.fix_text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* BOTTOM NOTE */}
          <div className="max-w-3xl mx-auto pt-8 border-t border-line text-center">
            <BugIcon className="w-6 h-6 mx-auto text-ink-soft mb-3" />

            <p className="font-serif italic text-sm text-ink-soft">
              The goal isn&apos;t to never see bugs.
              <br />
              It&apos;s to never solve the same one twice.
            </p>

            <div className="font-mono text-[8px] text-ink-soft tracking-[0.18em] uppercase mt-5">
              BugMemory / End of record
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}