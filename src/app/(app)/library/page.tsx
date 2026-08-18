'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {track} from '@vercel/analytics'

type Bug = {
  id: string
  error_text: string
  fix_text: string
  project: string | null
  tags: string[] | null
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

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function LibraryPage() {
  const [bugs, setBugs] = useState<Bug[]>([])
  const [loading, setLoading] = useState(true)
  const [projectFilter, setProjectFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editError, setEditError] = useState('')
  const [editFix, setEditFix] = useState('')
  const [savingEdit, setSavingEdit] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [statusMsg, setStatusMsg] = useState<{ id: string; text: string; type: 'success' | 'error' } | null>(null)

  useEffect(() => {
    fetch('/api/bugs/list')
      .then((res) => res.json().then((data) => ({ status: res.status, data })))
      .then(({ status, data }) => {
        if (status === 401) {
          window.location.href = '/login'
          return
        }
        setBugs(data.bugs || [])
        setLoading(false)
      })
  }, [])

  async function handleDelete(id: string) {
    const res = await fetch(`/api/bugs/${id}`, { method: 'DELETE' })

    if (res.ok) {
      setBugs((prev) => prev.filter((b) => b.id !== id))
      setConfirmDeleteId(null)
      track('bug_deleted')
    } else {
      setStatusMsg({ id, text: 'Failed to delete — try again', type: 'error' })
      setConfirmDeleteId(null)
      setTimeout(() => setStatusMsg(null), 3000)
    }
  }

  function startEdit(bug: Bug) {
    setEditingId(bug.id)
    setEditError(bug.error_text)
    setEditFix(bug.fix_text)
  }

  function cancelEdit() {
    setEditingId(null)
    setEditError('')
    setEditFix('')
  }

  async function saveEdit(id: string, project: string | null) {
    setSavingEdit(true)
    const res = await fetch(`/api/bugs/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ errorText: editError, fixText: editFix, project }),
    })

    setSavingEdit(false)

    if (res.ok) {
      const { bug } = await res.json()
      setBugs((prev) => prev.map((b) => (b.id === id ? bug : b)))
      cancelEdit()
    } else {
      alert('Failed to save changes')
    }
  }

  const projects = useMemo(() => {
    return [
      'all',
      ...new Set(
        bugs
          .map((bug) => bug.project)
          .filter(Boolean) as string[]
      ),
    ]
  }, [bugs])

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()

    return bugs.filter((bug) => {
      const matchesProject =
        projectFilter === 'all' ||
        bug.project === projectFilter

      const matchesSearch =
        !query ||
        bug.error_text.toLowerCase().includes(query) ||
        bug.fix_text.toLowerCase().includes(query) ||
        bug.project?.toLowerCase().includes(query) ||
        bug.tags?.some((tag) =>
          tag.toLowerCase().includes(query)
        )

      return matchesProject && matchesSearch
    })
  }, [bugs, projectFilter, search])

  const uniqueProjects = new Set(
    bugs.map((bug) => bug.project).filter(Boolean)
  ).size

  const recentBug = bugs.length > 0 ? bugs[0] : null

  return (
    <main className="min-h-screen bg-paper text-ink font-serif overflow-hidden relative">

      {/* Paper texture */}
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
        <div className="max-w-6xl mx-auto px-6 py-10 sm:py-14">

          {/* TITLE */}
          <section className="max-w-5xl mx-auto">

            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">

              <div>
                <div className="inline-flex items-center gap-2 border border-stamp/30 px-3 py-1 rotate-[-1deg]">
                  <span className="w-1.5 h-1.5 rounded-full bg-stamp" />

                  <span className="font-mono text-[9px] text-stamp tracking-[0.2em] uppercase">
                    Private archive
                  </span>
                </div>

                <h1 className="font-mono text-4xl sm:text-5xl font-bold tracking-[-0.055em] mt-5">
                  Your bug
                  <br />
                  <span className="relative inline-block">
                    memory.
                    <span className="absolute left-0 right-0 -bottom-2 h-[2px] bg-stamp rotate-[-1deg]" />
                  </span>
                </h1>

                <p className="text-sm text-ink-soft mt-6 max-w-lg leading-relaxed">
                  Every weird error you solved once, filed somewhere you can
                  actually find it again.
                </p>
              </div>

              {/* Latest note */}
              {recentBug && (
                <div className="hidden md:block relative w-52 bg-[#eee8d9] border border-line p-4 rotate-[2deg]">
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />

                  <div className="font-mono text-[8px] text-stamp uppercase tracking-widest">
                    Latest entry
                  </div>

                  <p className="font-mono text-[9px] text-ink-soft mt-3 line-clamp-3 leading-relaxed">
                    {recentBug.error_text}
                  </p>

                  <div className="font-serif italic text-xs text-archive mt-3">
                    filed {formatDate(recentBug.created_at)}
                  </div>
                </div>
              )}

            </div>
          </section>

          {/* STATS */}
          <section className="max-w-5xl mx-auto mt-10">

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

              <div className="bg-white border border-line p-5 rotate-[-0.4deg]">
                <div className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.18em]">
                  Total records
                </div>

                <div className="font-mono text-2xl font-bold mt-2">
                  {loading ? '—' : bugs.length}
                </div>

                <div className="font-mono text-[8px] text-ink-soft mt-1 uppercase">
                  bugs remembered
                </div>
              </div>

              <div className="bg-white border border-line p-5 rotate-[0.5deg]">
                <div className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.18em]">
                  Projects
                </div>

                <div className="font-mono text-2xl font-bold mt-2">
                  {loading ? '—' : uniqueProjects}
                </div>

                <div className="font-mono text-[8px] text-ink-soft mt-1 uppercase">
                  codebases
                </div>
              </div>

              <div className="hidden sm:block bg-[#eee8d9] border border-line p-5 rotate-[-0.3deg]">
                <div className="font-mono text-[8px] text-stamp uppercase tracking-[0.18em]">
                  Philosophy
                </div>

                <div className="font-serif italic text-lg mt-2">
                  Don&apos;t solve it twice.
                </div>
              </div>

            </div>
          </section>

          {/* SEARCH */}
          <section className="max-w-5xl mx-auto mt-10">

            <div className="relative bg-white border border-line p-4 sm:p-5">

              <div className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.18em] mb-3">
                Search your memory
              </div>

              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-ink-soft">
                  /
                </span>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search errors, fixes, projects or tags..."
                  className="w-full border border-line bg-paper/40 py-3 pl-8 pr-4 font-mono text-xs text-ink placeholder:text-ink-soft/70 focus:outline-none focus:border-ink transition"
                />
              </div>

            </div>
          </section>

          {/* FILTER */}
          {projects.length > 1 && (
            <section className="max-w-5xl mx-auto mt-6">

              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[8px] text-ink-soft uppercase tracking-[0.18em]">
                  File by project
                </span>

                <span className="h-px flex-1 bg-line" />
              </div>

              <div className="flex gap-2 flex-wrap">
                {projects.map((project) => (
                  <button
                    key={project}
                    onClick={() => setProjectFilter(project)}
                    className={`
                      font-mono text-[9px] uppercase tracking-[0.12em]
                      px-3 py-2 border transition-all
                      ${projectFilter === project
                        ? 'bg-ink text-paper border-ink rotate-[-1deg]'
                        : 'bg-white border-line text-ink-soft hover:border-ink hover:text-ink'
                      }
                    `}
                  >
                    {project}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* DIVIDER */}
          <div className="max-w-5xl mx-auto my-12 flex items-center gap-4">
            <span className="h-px flex-1 bg-line" />

            <span className="font-mono text-[8px] text-ink-soft tracking-[0.18em] uppercase">
              {filtered.length} record{filtered.length === 1 ? '' : 's'}
            </span>

            <span className="h-px flex-1 bg-line" />
          </div>

          {/* LOADING */}
          {loading && (
            <div className="max-w-5xl mx-auto">
              <div className="bg-white border border-line p-12 text-center">
                <BugIcon className="w-8 h-8 mx-auto text-ink-soft animate-pulse" />

                <div className="font-mono text-[9px] text-ink-soft uppercase tracking-[0.18em] mt-4">
                  Opening your archive...
                </div>
              </div>
            </div>
          )}

          {/* EMPTY */}
          {!loading && filtered.length === 0 && (
            <div className="max-w-5xl mx-auto">

              <div className="relative border border-dashed border-stamp/50 bg-[#f7eee7] p-12 text-center rotate-[-0.3deg]">

                <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[2deg]" />

                <BugIcon className="w-10 h-10 mx-auto text-stamp" />

                {search ? (
                  <>
                    <div className="font-mono text-xs text-stamp uppercase tracking-widest mt-5">
                      No record found
                    </div>

                    <p className="text-sm text-ink-soft mt-3">
                      Nothing in your archive matches &quot;{search}&quot;.
                    </p>

                    <button
                      onClick={() => setSearch('')}
                      className="font-mono text-[9px] text-archive uppercase tracking-widest mt-5 underline underline-offset-4"
                    >
                      Clear search
                    </button>
                  </>
                ) : (
                  <>
                    <div className="font-mono text-xs text-stamp uppercase tracking-widest mt-5">
                      Nothing filed here
                    </div>

                    <p className="text-sm text-ink-soft mt-3 max-w-md mx-auto">
                      Solve a bug, write down what fixed it, and make future-you
                      a little faster.
                    </p>

                    <Link
                      href="/search"
                      className="inline-block mt-6 bg-ink text-paper font-mono text-[9px] uppercase tracking-[0.14em] px-5 py-3 hover:-translate-y-0.5 transition"
                    >
                      File your first bug →
                    </Link>
                  </>
                )}

              </div>

            </div>
          )}

          {/* BUG CARDS */}
          {!loading && filtered.length > 0 && (
            <section className="max-w-5xl mx-auto">

              <div className="grid md:grid-cols-2 gap-6">

                {filtered.map((bug, index) => (
                  <article
                    key={bug.id}
                    className={`
                      relative bg-white border border-line
                      p-6 shadow-[3px_4px_0_rgba(30,28,24,0.055)]
                      hover:-translate-y-1
                      hover:shadow-[5px_7px_0_rgba(30,28,24,0.08)]
                      transition-all
                      ${index % 4 === 0
                        ? 'rotate-[-0.7deg]'
                        : index % 4 === 1
                          ? 'rotate-[0.5deg]'
                          : index % 4 === 2
                            ? 'rotate-[0.25deg]'
                            : 'rotate-[-0.4deg]'
                      }
                    `}
                  >

                    {/* Tape */}
                    {index < 2 && (
                      <Tape
                        className={
                          index === 0
                            ? '-top-3 left-8 rotate-[-2deg]'
                            : '-top-3 right-8 rotate-[3deg]'
                        }
                      />
                    )}

                    {/* HEADER */}
                
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="font-mono text-[8px] text-ink-soft tracking-[0.18em] uppercase">
                        ENTRY #{String(index + 1).padStart(3, '0')}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(bug)}
                          className="font-mono text-[7px] cursor-pointer text-archive uppercase tracking-widest border border-archive/40 px-2 py-1 hover:bg-archive/5 transition"
                        >
                          Edit
                        </button>

                        {confirmDeleteId === bug.id ? (
                          <div className="flex items-center gap-1">
                            <span className="font-mono text-[7px] text-ink-soft uppercase">Sure?</span>
                            <button
                              onClick={() => handleDelete(bug.id)}
                              className="font-mono text-[7px] cursor-pointer text-white bg-stamp uppercase tracking-widest px-2 py-1"
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="font-mono text-[7px] cursor-pointer text-ink-soft border border-line uppercase tracking-widest px-2 py-1"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDeleteId(bug.id)}
                            className="font-mono text-[7px] cursor-pointer text-stamp uppercase tracking-widest border border-stamp/40 px-2 py-1 hover:bg-stamp/5 transition"
                          >
                            Delete
                          </button>
                        )}

                        <span className="border border-archive/50 text-archive px-2 py-1 font-mono text-[7px] uppercase tracking-widest rotate-[-2deg]">
                          ✓ REMEMBERED
                        </span>
                      </div>
                    </div>

                    {/* DATE */}
                    <div className="font-mono text-[8px] text-ink-soft mb-4">
                      FILED {formatDate(bug.created_at).toUpperCase()}
                    </div>

                    {/* ERROR */}
                    {editingId === bug.id ? (
                      /* EDIT MODE */
                      <div>
                        <div className="font-mono text-[8px] text-stamp uppercase tracking-[0.18em] mb-2">
                          Error
                        </div>
                        <textarea
                          value={editError}
                          onChange={(e) => setEditError(e.target.value)}
                          className="w-full min-h-20 bg-[#faf8f1] border border-line p-3 font-mono text-[10px] leading-relaxed text-ink focus:outline-none focus:border-ink"
                        />

                        <div className="font-mono text-[8px] text-archive uppercase tracking-[0.18em] mb-2 mt-4">
                          Fix
                        </div>
                        <textarea
                          value={editFix}
                          onChange={(e) => setEditFix(e.target.value)}
                          className="w-full min-h-20 border border-line p-3 text-sm leading-relaxed focus:outline-none focus:border-ink"
                        />

                        <div className="flex gap-2 mt-4">
                          <button
                            onClick={() => saveEdit(bug.id, bug.project)}
                            disabled={savingEdit}
                            className="bg-ink text-paper cursor-pointer font-mono text-[8px] uppercase tracking-widest px-4 py-2.5 disabled:opacity-50"
                          >
                            {savingEdit ? 'Saving...' : 'Save changes'}
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="border border-line cursor-pointer text-ink-soft font-mono text-[8px] uppercase tracking-widest px-4 py-2.5"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* VIEW MODE */
                      <>
                        <div className="font-mono text-[8px] text-stamp uppercase tracking-[0.18em] mb-2">
                          Error
                        </div>

                        <div className="bg-[#faf8f1] border border-line p-3 font-mono text-[10px] leading-relaxed text-ink-soft line-clamp-4">
                          {bug.error_text}
                        </div>

                        <div className="mt-6">
                          <div className="font-mono text-[8px] text-archive uppercase tracking-[0.18em] mb-2">
                            Fix
                          </div>

                          <p className="text-sm leading-relaxed line-clamp-4">
                            {bug.fix_text}
                          </p>
                        </div>
                      </>
                    )}

                    {/* TAGS */}
                    {bug.tags && bug.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-5">

                        {bug.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[7px] text-ink-soft bg-paper border border-line px-2 py-1 uppercase"
                          >
                            #{tag}
                          </span>
                        ))}

                      </div>
                    )}

                    {/* FOOTER */}
                    <div className="border-t border-dashed border-line mt-6 pt-4 flex items-center justify-between">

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

                      <span className="font-mono text-[9px] text-ink-soft">
                        PERSONAL
                      </span>

                    </div>

                  </article>
                ))}

              </div>
            </section>
          )}

          {/* BOTTOM CTA */}
          {!loading && bugs.length > 0 && (
            <section className="max-w-5xl mx-auto mt-16">

              <div className="relative bg-[#eee8d9] border border-line p-8 text-center rotate-[0.3deg]">

                <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-1deg]" />

                <div className="font-mono text-[8px] text-stamp uppercase tracking-[0.2em]">
                  Keep building the archive
                </div>

                <h2 className="font-mono text-lg sm:text-xl font-bold mt-3">
                  Solved another annoying bug?
                </h2>

                <p className="font-serif italic text-sm text-ink-soft mt-2">
                  Don&apos;t trust your memory. File it.
                </p>

                <Link
                  href="/search"
                  className="inline-block mt-5 bg-ink text-paper font-mono text-[9px] uppercase tracking-[0.14em] px-5 py-3 hover:-translate-y-0.5 transition"
                >
                  + File another fix
                </Link>

              </div>

            </section>
          )}

          {/* FOOTER */}
          <footer className="text-center pt-12 pb-5">

            <BugIcon className="w-6 h-6 mx-auto text-ink-soft mb-3" />

            <p className="font-serif italic text-sm text-ink-soft">
              Don&apos;t solve the same bug twice.
            </p>

            <div className="font-mono text-[8px] text-ink-soft tracking-[0.18em] uppercase mt-4">
              BugMemory / Personal archive
            </div>

          </footer>

        </div>
      </div>
    </main>
  )
}