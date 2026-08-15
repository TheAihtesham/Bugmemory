import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'

type Props = {
  params: Promise<{ id: string }>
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

export async function generateMetadata({ params }: Props) {
  const { id } = await params

  const supabase = await createClient()

  const { data: bug } = await supabase
    .from('bugs')
    .select('error_text')
    .eq('id', id)
    .eq('is_public', true)
    .single()

  return {
    title: bug
      ? `Fix: ${bug.error_text.slice(0, 60)} — BugMemory`
      : 'BugMemory',
    description: bug
      ? `A developer-shared solution for: ${bug.error_text.slice(0, 140)}`
      : 'A shared bug fix from the BugMemory community.',
  }
}

export default async function PublicBugPage({ params }: Props) {
  const { id } = await params

  const supabase = await createClient()

  const { data: bug } = await supabase
    .from('bugs')
    .select('error_text, fix_text, project, created_at')
    .eq('id', id)
    .eq('is_public', true)
    .single()

  if (!bug) notFound()

  const formattedDate = new Date(bug.created_at).toLocaleDateString(
    'en-US',
    {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }
  )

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

        {/* HEADER */}
        <header className="border-b border-line bg-paper/90 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <BugIcon className="w-7 h-7 text-stamp" />

              <div>
                <div className="font-mono text-base font-bold tracking-tight">
                  BugMemory
                </div>

                <div className="hidden sm:block font-mono text-[8px] text-ink-soft tracking-[0.18em] uppercase">
                  Community case file
                </div>
              </div>
            </Link>

            <div className="flex items-center gap-5">
              <Link
                href="/community"
                className="font-mono text-[9px] text-ink-soft uppercase tracking-[0.15em] hover:text-ink transition"
              >
                ← Archive
              </Link>

              <Link
                href="/search"
                className="hidden sm:block font-mono text-[9px] text-archive uppercase tracking-[0.15em] hover:text-ink transition"
              >
                Search
              </Link>
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <div className="max-w-3xl mx-auto px-6 py-12 sm:py-16">

          {/* CASE LABEL */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 border border-archive/40 px-3 py-1 rotate-[-1deg]">
              <span className="w-1.5 h-1.5 rounded-full bg-archive" />

              <span className="font-mono text-[9px] text-archive tracking-[0.2em] uppercase">
                Shared fix
              </span>
            </div>

            <h1 className="font-mono text-3xl sm:text-4xl font-bold tracking-[-0.04em] mt-6">
              Case file
            </h1>

            <p className="font-serif italic text-sm text-ink-soft mt-3">
              Someone already fought this bug.
            </p>
          </div>

          {/* MAIN CASE FILE */}
          <article className="relative bg-white border border-line shadow-[5px_6px_0_rgba(30,28,24,0.07)] rotate-[0.3deg]">

            <Tape className="top-[-14px] left-1/2 -translate-x-1/2 rotate-[1deg]" />

            {/* FILE HEADER */}
            <div className="border-b border-line px-6 sm:px-8 py-4 flex items-center justify-between">
              <div className="font-mono text-[9px] text-ink-soft tracking-[0.18em] uppercase">
                BugMemory / Public record
              </div>

              <div className="border border-archive text-archive px-2 py-1 font-mono text-[8px] uppercase tracking-widest rotate-[-3deg]">
                SOLVED
              </div>
            </div>

            <div className="p-6 sm:p-9">

              {/* BUG */}
              <section>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-[9px] text-stamp uppercase tracking-[0.18em]">
                    The bug
                  </span>

                  <span className="h-px flex-1 bg-line" />
                </div>

                <div className="relative bg-[#faf8f1] border border-line p-5">
                  <div className="absolute -top-2 right-6 bg-stamp text-white px-2 py-1 font-mono text-[7px] uppercase tracking-widest rotate-[3deg]">
                    ERROR
                  </div>

                  <pre className="font-mono text-[11px] sm:text-xs leading-relaxed whitespace-pre-wrap break-words text-ink-soft">
                    {bug.error_text}
                  </pre>
                </div>
              </section>

              {/* DIVIDER */}
              <div className="my-9 border-t border-dashed border-line" />

              {/* FIX */}
              <section>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-[9px] text-archive uppercase tracking-[0.18em]">
                    The fix
                  </span>

                  <span className="h-px flex-1 bg-line" />
                </div>

                <div className="relative">
                  <div className="absolute -left-3 top-0 bottom-0 w-[2px] bg-archive/60" />

                  <p className="text-sm sm:text-base leading-[1.9] pl-5">
                    {bug.fix_text}
                  </p>
                </div>
              </section>

              {/* META */}
              <div className="mt-10 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>
                  <div className="font-mono text-[8px] text-ink-soft uppercase tracking-widest mb-1">
                    Project
                  </div>

                  <div className="font-mono text-[10px] text-archive">
                    {bug.project || 'General'}
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[8px] text-ink-soft uppercase tracking-widest mb-1">
                    Filed
                  </div>

                  <div className="font-mono text-[10px] text-ink-soft">
                    {formattedDate}
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[8px] text-ink-soft uppercase tracking-widest mb-1">
                    Status
                  </div>

                  <div className="font-mono text-[10px] text-archive uppercase">
                    ✓ Resolved
                  </div>
                </div>

              </div>
            </div>
          </article>

          {/* NOTE */}
          <div className="relative max-w-xl mx-auto mt-14">
            <div className="bg-[#eee8d9] border border-line p-7 text-center rotate-[-0.6deg]">
              <Tape className="top-[-13px] left-1/2 -translate-x-1/2 rotate-[-2deg]" />

              <div className="font-mono text-[9px] text-stamp uppercase tracking-[0.18em]">
                Note to the next developer
              </div>

              <p className="font-serif italic text-base text-ink-soft leading-relaxed mt-3">
                You don&apos;t need to understand every bug from scratch.
                Sometimes someone already left the map.
              </p>
            </div>
          </div>

          {/* CTA */}
          <section className="text-center mt-14">

            <BugIcon className="w-7 h-7 mx-auto text-ink-soft mb-4" />

            <h2 className="font-mono text-xl sm:text-2xl font-bold tracking-tight">
              Tired of solving the same bugs twice?
            </h2>

            <p className="text-sm text-ink-soft mt-3 max-w-md mx-auto leading-relaxed">
              Keep your own searchable archive of errors, fixes and
              hard-earned debugging knowledge.
            </p>

            <Link
              href="/signup"
              className="inline-flex items-center gap-2 mt-6 bg-ink text-paper font-mono text-[10px] uppercase tracking-[0.12em] px-6 py-3 hover:-translate-y-0.5 transition"
            >
              Start your own archive
              <span>→</span>
            </Link>

            <div className="font-serif italic text-xs text-stamp mt-5 rotate-[-2deg]">
              future-you will thank you.
            </div>
          </section>

          {/* FOOTER */}
          <footer className="text-center pt-12 pb-4">
            <div className="font-mono text-[8px] text-ink-soft tracking-[0.18em] uppercase">
              BugMemory / End of case file
            </div>
          </footer>

        </div>
      </div>
    </main>
  )
}