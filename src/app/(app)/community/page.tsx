'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

type Bug = {
  id: string
  error_text: string
  fix_text: string
  project: string | null
  created_at: string
}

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
    <div className="flex items-center gap-3 mb-5">
      <span className="h-px w-8 bg-line" />

      <span className="font-mono text-[9px] tracking-[0.22em] text-ink-soft uppercase">
        {children}
      </span>

      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

function formatDate(date: string) {
  try {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

export default function PublicArchivePage() {
  const [bugs, setBugs] = useState<Bug[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/public-bugs')
      .then((res) => res.json())
      .then((data) => {
        setBugs(data.bugs || [])
        setLoading(false)
      })
      .catch(() => {
        setBugs([])
        setLoading(false)
      })
  }, [])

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
        

        {/* PAGE */}
        <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16">

          {/* HERO */}
          <section className="relative max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 border border-archive/30 px-3 py-1 rotate-[1deg]">
              <span className="w-1.5 h-1.5 rounded-full bg-archive" />

              <span className="font-mono text-[9px] tracking-[0.2em] text-archive uppercase">
                Community archive
              </span>
            </div>

            <h1 className="font-mono text-4xl sm:text-6xl font-bold tracking-[-0.055em] leading-none mt-7">
              Bugs worth
              <br />
              <span className="relative inline-block">
                remembering.
                <span className="absolute left-0 right-0 -bottom-2 h-[2px] bg-stamp rotate-[-1deg]" />
              </span>
            </h1>

            <p className="max-w-2xl mx-auto mt-7 text-sm sm:text-base text-ink-soft leading-relaxed">
              Real bugs. Real fixes. Shared by developers who already fought
              the battle — so you don&apos;t have to fight it alone.
            </p>

            <div className="hidden md:block absolute right-0 top-24 text-stamp rotate-6">
              <div className="font-serif italic text-xs">
                field notes
              </div>
              <Arrow className="w-20" />
            </div>
          </section>

          {/* ARCHIVE SUMMARY */}
          <section className="max-w-4xl mx-auto mb-14">
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="bg-white border border-line p-5 rotate-[-0.5deg]">
                <div className="font-mono text-[9px] text-ink-soft uppercase tracking-widest">
                  Records
                </div>

                <div className="font-mono text-2xl font-bold mt-2">
                  {loading ? '—' : bugs.length}
                </div>

                <div className="font-mono text-[8px] text-ink-soft mt-1 uppercase">
                  public fixes
                </div>
              </div>

              <div className="bg-white border border-line p-5 rotate-[0.7deg]">
                <div className="font-mono text-[9px] text-ink-soft uppercase tracking-widest">
                  Archive
                </div>

                <div className="font-mono text-2xl font-bold mt-2">
                  OPEN
                </div>

                <div className="font-mono text-[8px] text-ink-soft mt-1 uppercase">
                  community knowledge
                </div>
              </div>

              <div className="relative bg-[#eee8d9] border border-line p-5 rotate-[-0.3deg]">
                <div className="font-mono text-[9px] text-stamp uppercase tracking-widest">
                  Rule
                </div>

                <div className="font-serif italic text-lg mt-2">
                  Share the fix.
                </div>

                <div className="font-mono text-[8px] text-ink-soft mt-1 uppercase">
                  save someone&apos;s afternoon
                </div>
              </div>
            </div>
          </section>

          {/* INTRO */}
          <section className="max-w-4xl mx-auto mb-8">
            <SectionLabel>Latest field notes</SectionLabel>

            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-mono text-xl sm:text-2xl font-bold">
                  The public archive
                </h2>

                <p className="font-mono text-[9px] text-ink-soft mt-2">
                  SOLVED PROBLEMS, DOCUMENTED FOR THE NEXT DEVELOPER.
                </p>
              </div>

              <div className="hidden sm:block font-mono text-[8px] text-ink-soft">
                SORT: RECENT
              </div>
            </div>
          </section>

          {/* LOADING */}
          {loading && (
            <section className="max-w-4xl mx-auto">
              <div className="relative bg-white border border-line p-10 text-center rotate-[0.3deg]">
                <BugIcon className="w-8 h-8 mx-auto text-ink-soft animate-pulse" />

                <div className="font-mono text-[10px] text-ink-soft uppercase tracking-[0.18em] mt-4">
                  Opening archive...
                </div>

                <div className="font-serif italic text-sm text-stamp mt-2">
                  looking through the field notes
                </div>
              </div>
            </section>
          )}

          {/* EMPTY */}
          {!loading && bugs.length === 0 && (
            <section className="max-w-4xl mx-auto">
              <div className="relative border border-dashed border-stamp/50 bg-[#f7eee7] p-10 text-center rotate-[-0.4deg]">
                <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-2deg]" />

                <BugIcon className="w-10 h-10 mx-auto text-stamp" />

                <div className="font-mono text-xs font-bold text-stamp uppercase tracking-widest mt-5">
                  Archive is empty
                </div>

                <p className="text-sm text-ink-soft max-w-md mx-auto mt-3 leading-relaxed">
                  No public fixes have been shared yet.
                  <br />
                  Be the developer who leaves the first note.
                </p>

                <Link
                  href="/search"
                  className="inline-block mt-6 bg-ink text-paper font-mono text-[10px] uppercase tracking-[0.12em] px-5 py-3 hover:-translate-y-0.5 transition"
                >
                  File your first fix →
                </Link>
              </div>
            </section>
          )}

          {/* BUG GRID */}
          {!loading && bugs.length > 0 && (
            <section className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                {bugs.map((bug, index) => (
                  <Link
                    key={bug.id}
                    href={`/public/${bug.id}`}
                    className={`group relative block bg-white border border-line p-6 shadow-[3px_4px_0_rgba(30,28,24,0.055)] transition-all hover:-translate-y-1 hover:shadow-[5px_7px_0_rgba(30,28,24,0.08)] ${
                      index % 4 === 0
                        ? 'rotate-[-0.8deg]'
                        : index % 4 === 1
                          ? 'rotate-[0.7deg]'
                          : index % 4 === 2
                            ? 'rotate-[0.3deg]'
                            : 'rotate-[-0.4deg]'
                    }`}
                  >
                    {/* Tape on first few cards */}
                    {index < 2 && (
                      <Tape
                        className={`-top-3 ${
                          index === 0
                            ? 'left-8 rotate-[-2deg]'
                            : 'right-8 rotate-[4deg]'
                        }`}
                      />
                    )}

                    {/* Case header */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.18em]">
                        CASE #{String(index + 1).padStart(3, '0')}
                      </span>

                      <span className="border border-archive/40 text-archive px-2 py-1 font-mono text-[8px] uppercase tracking-widest rotate-[-2deg]">
                        SOLVED
                      </span>
                    </div>

                    {/* Error */}
                    <div className="font-mono text-[8px] text-stamp uppercase tracking-[0.18em] mb-2">
                      The bug
                    </div>

                    <div className="bg-[#faf8f1] border border-line p-3 font-mono text-[10px] leading-relaxed text-ink-soft line-clamp-3 group-hover:border-ink transition-colors">
                      {bug.error_text}
                    </div>

                    {/* Fix */}
                    <div className="mt-5">
                      <div className="font-mono text-[8px] text-archive uppercase tracking-[0.18em] mb-2">
                        The fix
                      </div>

                      <p className="text-sm leading-relaxed line-clamp-3">
                        {bug.fix_text}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-dashed border-line mt-6 pt-4 flex items-center justify-between gap-3">
                      <div>
                        {bug.project ? (
                          <span className="font-mono text-[9px] text-archive uppercase">
                            {bug.project}
                          </span>
                        ) : (
                          <span className="font-mono text-[9px] text-ink-soft uppercase">
                            General
                          </span>
                        )}
                      </div>

                      <span className="font-mono text-[8px] text-ink-soft">
                        {formatDate(bug.created_at)}
                      </span>
                    </div>

                    {/* Hover arrow */}
                    <div className="absolute bottom-5 right-5 font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="max-w-4xl mx-auto mt-20">
            <div className="relative bg-[#eee8d9] border border-line p-8 sm:p-10 text-center rotate-[0.5deg]">
              <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[1deg]" />

              <div className="font-mono text-[9px] text-stamp uppercase tracking-[0.2em]">
                Add to the archive
              </div>

              <h2 className="font-mono text-xl sm:text-2xl font-bold mt-3">
                Solved something annoying?
              </h2>

              <p className="text-sm text-ink-soft max-w-lg mx-auto mt-3 leading-relaxed">
                File the fix once. Keep it for yourself, or share it with the
                next developer who searches for the same problem.
              </p>

              <Link
                href="/search"
                className="inline-flex items-center gap-2 mt-6 bg-ink text-paper font-mono text-[10px] uppercase tracking-[0.12em] px-6 py-3 hover:-translate-y-0.5 transition"
              >
                File a bug fix
                <span>→</span>
              </Link>

              <div className="font-serif italic text-stamp text-xs mt-5 rotate-[-2deg]">
                future-you isn&apos;t the only one who will thank you.
              </div>
            </div>
          </section>

          {/* FOOTER NOTE */}
          <footer className="max-w-4xl mx-auto pt-12 pb-5 text-center">
            <BugIcon className="w-6 h-6 mx-auto text-ink-soft mb-3" />

            <p className="font-serif italic text-sm text-ink-soft">
              Every solved bug is a tiny piece of collective knowledge.
            </p>

            <div className="font-mono text-[8px] text-ink-soft tracking-[0.18em] uppercase mt-4">
              BugMemory / Public archive
            </div>
          </footer>
        </div>
      </div>
    </main>
  )
}