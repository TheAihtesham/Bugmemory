'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'

type Patterns = {
  totalBugs: number
  recentCount: number
  topProjects: {
    project: string
    count: number
  }[]
}

function BugSketch({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="20"
        cy="21"
        rx="9"
        ry="11"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M20 10v22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M20 10l-4-5M20 10l4-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M11 15L4 12M11 21H3M11 27l-7 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M29 15l7-3M29 21h8M29 27l7 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <circle cx="16.5" cy="17" r="1.3" fill="currentColor" />
      <circle cx="23.5" cy="17" r="1.3" fill="currentColor" />
    </svg>
  )
}

function Tape({
  className = '',
}: {
  className?: string
}) {
  return (
    <div
      className={`
        absolute
        h-7
        w-20
        bg-[#d8c9a5]/65
        border-y
        border-[#b8a77d]/30
        ${className}
      `}
    />
  )
}

export default function PatternsPage() {
  const [data, setData] = useState<Patterns | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/bugs/patterns')
      .then(async (res) => {
        const result = await res.json()

        if (!res.ok || result.error) {
          throw new Error(result.error || 'Unable to read your archive.')
        }

        setData(result)
      })
      .catch((err) => {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to read your archive.'
        )
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const topProject = data?.topProjects?.[0]

  const recentPercentage = useMemo(() => {
    if (!data || data.totalBugs === 0) return 0

    return Math.round(
      (data.recentCount / data.totalBugs) * 100
    )
  }, [data])

  const projectShare = useMemo(() => {
    if (!data || !topProject || data.totalBugs === 0) {
      return 0
    }

    return Math.round(
      (topProject.count / data.totalBugs) * 100
    )
  }, [data, topProject])

  return (
    <main className="min-h-full bg-paper text-ink font-serif relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(#000 0.5px, transparent 0.5px)',
          backgroundSize: '9px 9px',
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, transparent 31px, #b9b0a0 32px)',
          backgroundSize: '100% 32px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 sm:py-14">
        <section className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 border border-stamp/30 px-3 py-1 rotate-[-1deg]">
              <span className="w-1.5 h-1.5 rounded-full bg-stamp" />
              <span className="font-mono text-[8px] text-stamp uppercase tracking-[0.2em]">
                Personal analysis
              </span>

            </div>

            <h1 className="font-mono text-4xl sm:text-5xl font-bold tracking-[-0.055em] mt-5">
              Your debugging
              <br />

              <span className="relative inline-block">
                patterns.
                <span className="absolute left-0 right-0 -bottom-2 h-[2px] bg-stamp rotate-[1deg]" />
              </span>
            </h1>

            <p className="text-sm text-ink-soft leading-relaxed max-w-lg mt-6">
              A small map of what keeps showing up in your
              debugging history.
            </p>

          </div>

          <div className="relative hidden md:block w-48 bg-[#eee8d9] border border-line p-4 rotate-[2deg]">

            <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />

            <div className="font-mono text-[8px] text-stamp uppercase tracking-[0.18em]">
              Field note
            </div>

            <p className="font-serif italic text-sm text-ink-soft leading-relaxed mt-3">
              Your bugs leave clues.
              <br />
              Pay attention to them.
            </p>

          </div>
        </section>

        {error && (
          <section className="mt-10">
            <div className="border border-stamp/40 bg-[#f7eee7] p-5 rotate-[-0.2deg]">
              <div className="flex items-start gap-3">
                <BugSketch className="w-8 h-8 text-stamp flex-shrink-0" />
                <div>
                  <div className="font-mono text-[9px] text-stamp uppercase tracking-[0.18em]">
                    Archive unavailable
                  </div>

                  <p className="font-mono text-xs text-ink-soft mt-2">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {loading && !error && (
          <section className="mt-12">
            <div className="bg-white border border-line p-12 text-center">
              <BugSketch className="w-9 h-9 mx-auto text-ink-soft animate-pulse" />
              <div className="font-mono text-[9px] text-ink-soft uppercase tracking-[0.18em] mt-4">
                Reading your archive...
              </div>
            </div>
          </section>
        )}

        {data && !error && (
          <>
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">

              <div className="relative bg-white border border-line p-6 rotate-[-0.4deg]">
                <div className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.18em]">
                  Total records
                </div>
                <div className="font-mono text-4xl font-bold mt-3">
                  {data.totalBugs}
                </div>
                <div className="font-mono text-[8px] text-ink-soft uppercase mt-2">
                  bugs filed
                </div>

              </div>

              {/* Recent */}

              <div className="relative bg-white border border-line p-6 rotate-[0.5deg]">

                <div className="font-mono text-[8px] text-archive uppercase tracking-[0.18em]">
                  Recent activity
                </div>

                <div className="font-mono text-4xl font-bold text-archive mt-3">
                  {data.recentCount}
                </div>

                <div className="font-mono text-[8px] text-ink-soft uppercase mt-2">
                  filed in 30 days
                </div>

              </div>

              {/* Share */}

              <div className="relative bg-[#eee8d9] border border-line p-6 rotate-[-0.3deg]">

                <div className="font-mono text-[8px] text-stamp uppercase tracking-[0.18em]">
                  Recent share
                </div>

                <div className="font-mono text-4xl font-bold mt-3">
                  {recentPercentage}%
                </div>
                <div className="font-mono text-[8px] text-ink-soft uppercase mt-2">
                  of your archive
                </div>
              </div>
            </section>

            {data.totalBugs > 0 && (
              <section className="mt-10">

                <div className="flex items-center gap-3 mb-4">

                  <span className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.2em]">
                    What the archive says
                  </span>

                  <span className="h-px flex-1 bg-line" />

                </div>

                <div className="relative bg-[#f7eee7] border border-line p-6 sm:p-7 rotate-[0.2deg]">

                  <Tape className="-top-3 right-12 rotate-[2deg]" />

                  <div className="flex gap-4">

                    <div className="w-8 h-8 flex-shrink-0 border border-stamp/40 flex items-center justify-center rotate-[-3deg]">
                      <span className="font-mono text-xs text-stamp">
                        !
                      </span>
                    </div>

                    <div>

                      <div className="font-mono text-[9px] text-stamp uppercase tracking-[0.18em]">
                        Observation
                      </div>

                      {topProject ? (
                        <p className="text-base sm:text-lg leading-relaxed mt-2">

                          <span className="font-semibold">
                            {topProject.project}
                          </span>{' '}
                          is currently the place where you have
                          filed the most bugs —{' '}

                          <span className="font-mono text-sm">
                            {topProject.count}
                          </span>{' '}
                          record
                          {topProject.count === 1 ? '' : 's'}.

                        </p>
                      ) : (
                        <p className="text-base leading-relaxed mt-2">
                          Keep filing bugs and patterns will begin
                          to emerge here.
                        </p>
                      )}

                    </div>
                  </div>
                </div>
              </section>
            )}

            <section className="mt-12">

              <div className="flex items-center gap-3 mb-4">

                <span className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.2em]">
                  Where you debug most
                </span>

                <span className="h-px flex-1 bg-line" />

              </div>

              {data.topProjects.length === 0 ? (

                <div className="relative border border-dashed border-line bg-white p-10 text-center">

                  <BugSketch className="w-9 h-9 mx-auto text-ink-soft" />

                  <div className="font-mono text-[9px] text-ink-soft uppercase tracking-[0.18em] mt-4">
                    Not enough data yet
                  </div>

                  <p className="text-sm text-ink-soft mt-2">
                    File a few bugs with projects attached and
                    this section will start telling you a story.
                  </p>

                  <Link
                    href="/search"
                    className="inline-block mt-5 bg-ink text-paper font-mono text-[9px] uppercase tracking-[0.14em] px-5 py-3 hover:-translate-y-0.5 transition"
                  >
                    File a bug →
                  </Link>

                </div>

              ) : (

                <div className="bg-white border border-line p-6 sm:p-7">

                  <div className="space-y-6">

                    {data.topProjects.map((project, index) => {

                      const maxCount =
                        data.topProjects[0]?.count || 1

                      const width =
                        (project.count / maxCount) * 100

                      const share =
                        data.totalBugs > 0
                          ? Math.round(
                            (project.count / data.totalBugs) *
                            100
                          )
                          : 0

                      return (
                        <div
                          key={project.project}
                          className="group"
                        >

                          <div className="flex items-center gap-3 mb-2">

                            <div className="font-mono text-[8px] text-ink-soft w-5">
                              {String(index + 1).padStart(2, '0')}
                            </div>

                            <div className="font-mono text-[10px] text-ink uppercase truncate flex-1">
                              {project.project}
                            </div>

                            <div className="font-mono text-[9px] text-ink-soft">
                              {project.count}
                            </div>

                            <div className="font-mono text-[8px] text-ink-soft w-9 text-right">
                              {share}%
                            </div>

                          </div>

                          <div className="ml-8 h-2 bg-paper border border-line overflow-hidden">

                            <div
                              className={`
                                h-full
                                transition-all
                                duration-700
                                ${index === 0
                                  ? 'bg-stamp'
                                  : index === 1
                                    ? 'bg-archive'
                                    : 'bg-ink-soft/50'
                                }
                              `}
                              style={{
                                width: `${width}%`,
                              }}
                            />

                          </div>

                        </div>
                      )
                    })}

                  </div>

                  {/* Small note */}

                  <div className="border-t border-dashed border-line mt-7 pt-5 flex items-center justify-between">

                    <span className="font-serif italic text-xs text-ink-soft">
                      Most frequent project
                    </span>

                    <span className="font-mono text-[9px] text-stamp uppercase">
                      {topProject?.project || '—'}
                    </span>

                  </div>

                </div>

              )}

            </section>

            <section className="mt-12">

              <div className="relative bg-[#eee8d9] border border-line p-8 text-center rotate-[-0.25deg]">

                <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[1deg]" />

                <div className="font-mono text-[8px] text-stamp uppercase tracking-[0.2em]">
                  Keep feeding the archive
                </div>

                <h2 className="font-mono text-lg font-bold mt-3">
                  Patterns need memories.
                </h2>

                <p className="font-serif italic text-sm text-ink-soft mt-2">
                  The more you remember, the more useful this becomes.
                </p>

                <Link
                  href="/search"
                  className="inline-block mt-5 bg-ink text-paper font-mono text-[9px] uppercase tracking-[0.14em] px-5 py-3 hover:-translate-y-0.5 transition"
                >
                  + File another fix
                </Link>

              </div>

            </section>

          </>
        )}

      </div>
    </main>
  )
}