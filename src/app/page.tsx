import Link from 'next/link'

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

function ArrowDoodle({
  className = '',
}: {
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 100 50"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 38C30 5 55 7 86 25"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
      <path
        d="M76 17L87 25L75 30"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ScribbleCircle({
  className = '',
}: {
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 160 70"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M13 39C18 12 67 3 117 13C147 19 155 42 132 54C101 69 27 65 13 39Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 42C22 17 68 8 121 17C145 21 149 39 130 51"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity=".45"
      />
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
      className={`absolute h-7 w-20 bg-[#d8c9a5]/70 border-y border-[#b8a77d]/40 ${className}`}
      aria-hidden="true"
    />
  )
}

function SectionLabel({
  children,
  number,
}: {
  children: React.ReactNode
  number?: string
}) {
  return (
    <div className="flex items-center justify-center gap-3 mb-10">
      {number && (
        <span className="font-mono text-[10px] text-stamp">
          {number}
        </span>
      )}

      <span className="font-mono text-[10px] tracking-[0.25em] text-ink-soft uppercase">
        {children}
      </span>

      <span className="h-px w-10 bg-line" />
    </div>
  )
}

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-paper text-ink font-serif overflow-hidden relative">
      {/* Paper texture */}
      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.055]"
        style={{
          backgroundImage: `
            radial-gradient(#000 0.6px, transparent 0.6px),
            radial-gradient(#000 0.4px, transparent 0.4px)
          `,
          backgroundPosition: '0 0, 7px 9px',
          backgroundSize: '13px 13px',
        }}
      />

      {/* Background notebook lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, transparent 31px, #b9b0a0 32px)',
          backgroundSize: '100% 32px',
        }}
      />

      <div className="relative z-10">
        {/* NAV */}
        <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <BugIcon className="w-7 h-7 text-stamp" />

            <span className="font-mono text-lg font-bold tracking-tight">
              BugMemory
            </span>

            <span className="hidden sm:inline-block font-mono text-[9px] text-ink-soft border border-line px-2 py-0.5 -rotate-2">
              v0.1
            </span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-7">
            <Link
              href="/community"
              className="hidden sm:block font-mono text-[10px] text-archive hover:text-ink uppercase tracking-[0.14em] transition"
            >
              Community
            </Link>

            <Link
              href="/login"
              className="font-mono text-[10px] text-ink-soft hover:text-ink uppercase tracking-[0.14em] transition"
            >
              Log in
            </Link>

            <Link
              href="/search"
              className="group relative font-mono text-[10px] bg-ink text-paper uppercase tracking-[0.12em] px-4 py-2.5 rounded-[2px] transition hover:-translate-y-0.5"
            >
              <span className="relative z-10">Try it free</span>

              <span className="absolute inset-0 border border-ink rotate-[1deg] opacity-0 group-hover:opacity-100 transition" />
            </Link>
          </div>
        </nav>

        {/* HERO */}
        <section className="relative max-w-6xl mx-auto px-6 pt-16 sm:pt-24 pb-24">
          {/* doodles */}
          <div className="hidden lg:block absolute left-[7%] top-28 -rotate-6 text-stamp">
            <div className="font-mono text-[10px] uppercase tracking-widest mb-1">
              note to self:
            </div>

            <div className="font-serif italic text-sm">
              stop debugging
              <br />
              the same bug.
            </div>

            <ArrowDoodle className="w-24 mt-1 ml-6" />
          </div>

          <div className="hidden lg:block absolute right-[5%] top-36 rotate-6">
            <div className="font-mono text-[9px] text-ink-soft border border-line px-3 py-2 bg-paper/80">
              <span className="text-stamp">●</span> INCIDENT #0427
              <br />
              <span className="text-ink-soft">
                status: <b>remembered</b>
              </span>
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 border border-stamp/40 bg-paper/80 px-3 py-1.5 rotate-[-1deg] shadow-[2px_2px_0_rgba(130,30,30,0.08)]">
              <span className="w-1.5 h-1.5 rounded-full bg-stamp" />

              <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.18em] text-stamp uppercase">
                For developers who debug the same thing twice
              </span>
            </div>

            <h1 className="relative mt-8 font-mono text-4xl sm:text-6xl lg:text-[72px] font-bold tracking-[-0.055em] leading-[0.95]">
              You&apos;ve already
              <br />

              <span className="relative inline-block">
                fixed this bug.
                <ScribbleCircle className="absolute -inset-x-4 -inset-y-3 w-[calc(100%+32px)] h-[calc(100%+24px)] text-stamp pointer-events-none" />
              </span>

              <br />

              <span className="text-ink-soft">
                You just don&apos;t remember.
              </span>
            </h1>

            <p className="max-w-2xl mx-auto mt-8 text-base sm:text-lg text-ink-soft leading-relaxed">
              BugMemory keeps a personal, searchable archive of every error
              you&apos;ve solved — so next time, you find your own fix in
              seconds instead of debugging from scratch.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/search"
                className="relative group font-mono text-xs sm:text-sm bg-ink text-paper uppercase tracking-[0.12em] px-6 py-3.5 rounded-[2px] transition hover:-translate-y-1"
              >
                <span>Start your archive →</span>

                <span className="absolute -bottom-1 -right-1 w-full h-full border border-stamp opacity-0 group-hover:opacity-100 transition" />
              </Link>

             
            </div>
          </div>

          {/* HERO BUG NOTE */}
          <div className="relative max-w-4xl mx-auto mt-20">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
              <Tape className="rotate-[-2deg]" />
            </div>

            <div className="relative bg-[#f8f5ec] border border-line shadow-[5px_6px_0_rgba(30,28,24,0.07)] rotate-[0.35deg]">
              <div className="absolute left-0 top-0 bottom-0 w-10 border-r border-dashed border-line/70" />

              <div className="p-7 sm:p-10 pl-16 sm:pl-20">
                <div className="flex items-start justify-between gap-4 mb-7">
                  <div>
                    <div className="font-mono text-[9px] text-ink-soft tracking-[0.18em] uppercase">
                      Bug report / personal archive
                    </div>

                    <div className="font-mono text-lg sm:text-xl font-bold mt-2">
                      CORS blocked — again.
                    </div>
                  </div>

                  <div className="hidden sm:block border-2 border-stamp text-stamp font-mono font-bold text-[9px] px-3 py-1 uppercase tracking-wider rotate-[-8deg]">
                    SOLVED
                  </div>
                </div>

                <div className="grid md:grid-cols-[1fr_auto_1fr] gap-5 items-center">
                  <div className="bg-paper border border-line p-4 rotate-[-1deg]">
                    <div className="font-mono text-[9px] text-stamp uppercase tracking-widest mb-2">
                      Error
                    </div>

                    <code className="font-mono text-[11px] leading-relaxed text-ink-soft">
                      Access-Control-Allow-Origin
                      <br />
                      missing from response...
                    </code>
                  </div>

                  <div className="hidden md:block text-stamp text-xl">
                    →
                  </div>

                  <div className="relative bg-white border border-line p-4 rotate-[1.2deg]">
                    <div className="font-mono text-[9px] text-archive uppercase tracking-widest mb-2">
                      Your fix
                    </div>

                    <p className="text-sm leading-relaxed">
                      Missing{' '}
                      <code className="font-mono text-[11px] bg-paper px-1">
                        credentials: true
                      </code>{' '}
                      in the CORS config.
                    </p>

                    <div className="absolute -right-3 -top-3 border-2 border-stamp text-stamp font-mono text-[8px] px-2 py-1 rotate-6 bg-paper">
                      MATCH 94%
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] text-ink-soft">
                  <span>PROJECT: OSSBUDDY</span>
                  <span>FOUND IN 4.2 SEC</span>
                  <span>← you&apos;ve seen this before</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BEFORE / AFTER */}
        <section className="max-w-5xl mx-auto px-6 pb-28">
          <SectionLabel number="01">The problem</SectionLabel>

          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <div className="relative bg-white/50 border border-dashed border-line p-7 rotate-[-1deg]">
              <div className="absolute -top-3 left-8 bg-paper px-2 font-mono text-[9px] text-ink-soft">
                BEFORE
              </div>

              <div className="font-mono text-xs tracking-widest text-ink-soft uppercase mb-5">
                Without BugMemory
              </div>

              <p className="text-base text-ink-soft leading-relaxed">
                Same CORS error. Re-Google it. Skim three Stack Overflow
                threads. Try two things that don&apos;t work.
              </p>

              <div className="mt-7 font-mono text-[10px] text-stamp">
                20 MINUTES GONE — AGAIN.
              </div>

              <div className="absolute right-6 bottom-5 text-stamp font-serif italic text-sm rotate-[-5deg]">
                seriously?
              </div>
            </div>

            <div className="relative bg-white border border-line p-7 shadow-[4px_5px_0_rgba(30,28,24,0.08)] rotate-[1deg]">
              <Tape className="-top-3 right-8 rotate-[4deg]" />

              <div className="font-mono text-xs tracking-widest text-archive uppercase mb-5">
                With BugMemory
              </div>

              <div className="font-mono text-[11px] text-ink-soft bg-paper border border-line p-3 mb-4">
                CORS blocked — Access-Control-Allow-Origin missing...
              </div>

              <div className="flex gap-3">
                <span className="font-mono text-[10px] font-bold text-archive uppercase pt-1">
                  Fix —
                </span>

                <p className="text-base leading-relaxed">
                  Missing{' '}
                  <code className="font-mono text-[11px] bg-paper border border-line px-1.5 py-0.5">
                    credentials: true
                  </code>{' '}
                  in CORS config.
                </p>
              </div>

              <div className="mt-6 font-mono text-[10px] text-archive">
                ✓ FOUND IN 4 SECONDS
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="max-w-6xl mx-auto px-6 pb-28">
          <SectionLabel number="02">The ritual</SectionLabel>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                no: '01',
                title: 'FILE',
                text: 'When you solve a bug, log the error and how you fixed it. Takes 20 seconds.',
              },
              {
                no: '02',
                title: 'SEARCH',
                text: 'Next time something breaks, paste the error. Search by meaning, not exact wording.',
              },
              {
                no: '03',
                title: 'RECALL',
                text: "If you've solved it before, your own fix shows up instantly.",
              },
            ].map((item, index) => (
              <div
                key={item.no}
                className={`relative border-t-2 border-ink pt-5 ${
                  index === 1 ? 'rotate-[1deg]' : index === 2 ? 'rotate-[-1deg]' : ''
                }`}
              >
                <div className="absolute -top-3 right-0 font-serif italic text-xs text-stamp">
                  {index === 0
                    ? 'write it down'
                    : index === 1
                      ? 'when it breaks'
                      : 'remember'}
                </div>

                <div className="font-mono text-[10px] text-stamp font-bold mb-3">
                  {item.no} — {item.title}
                </div>

                <p className="text-sm text-ink-soft leading-relaxed max-w-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="max-w-5xl mx-auto px-6 pb-28">
          <SectionLabel number="03">Inside the archive</SectionLabel>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                title: 'Semantic search',
                text: 'Matches by meaning, not exact keywords. Reword the error however you like.',
                tag: 'SEARCH',
                rotate: 'rotate-[-1deg]',
              },
              {
                title: 'Your archive, organized',
                text: 'Every fix is filed by project and browsable anytime — not only when you are stuck.',
                tag: 'ARCHIVE',
                rotate: 'rotate-[1deg]',
              },
              {
                title: 'Patterns over time',
                text: 'See which errors you hit most and find recurring pain points worth fixing at the root.',
                tag: 'PATTERNS',
                rotate: 'rotate-[0.5deg]',
              },
              {
                title: 'Share when you want',
                text: 'Keep fixes private by default, or publish one to help the next developer.',
                tag: 'COMMUNITY',
                rotate: 'rotate-[-0.5deg]',
              },
            ].map((feature, index) => (
              <div
                key={feature.title}
                className={`relative bg-white border border-line p-6 shadow-[3px_4px_0_rgba(30,28,24,0.055)] ${feature.rotate}`}
              >
                {index === 0 && <Tape className="-top-3 left-10 rotate-[-2deg]" />}

                <div className="flex items-start justify-between gap-4 mb-6">
                  <span className="font-mono text-[9px] tracking-[0.18em] text-stamp uppercase border border-stamp/30 px-2 py-1">
                    {feature.tag}
                  </span>

                  <span className="font-mono text-[9px] text-ink-soft">
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-mono text-base font-bold mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-ink-soft leading-relaxed">
                  {feature.text}
                </p>

                <div className="mt-6 border-t border-dashed border-line pt-3 font-mono text-[9px] text-ink-soft">
                  BUGMEMORY / PERSONAL KNOWLEDGE
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PATTERN NOTE */}
        <section className="max-w-4xl mx-auto px-6 pb-28">
          <div className="relative bg-[#eee8d9] border border-line p-8 sm:p-12 rotate-[-0.7deg]">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[1deg]" />

            <div className="grid md:grid-cols-[auto_1fr] gap-8 items-start">
              <div className="w-20 h-20 border-2 border-ink rounded-full flex items-center justify-center rotate-[-8deg]">
                <BugIcon className="w-10 h-10" />
              </div>

              <div>
                <div className="font-mono text-[9px] text-stamp uppercase tracking-[0.2em] mb-3">
                  Observation #017
                </div>

                <h2 className="font-mono text-xl sm:text-2xl font-bold tracking-tight mb-4">
                  &quot;Why do I keep fixing the same kind of bug?&quot;
                </h2>

                <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-xl">
                  BugMemory doesn&apos;t just help you find an old answer.
                  Over time, your archive starts showing you what keeps
                  breaking — and where you keep getting stuck.
                </p>

                <div className="mt-6 font-serif italic text-stamp text-sm rotate-[-2deg]">
                  maybe the pattern is the real bug.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMMUNITY */}
        <section className="max-w-5xl mx-auto px-6 pb-28">
          <SectionLabel number="04">Public archive</SectionLabel>

          <div className="relative bg-white border border-line p-8 sm:p-10 text-center shadow-[4px_5px_0_rgba(30,28,24,0.06)] rotate-[0.4deg]">
            <div className="absolute top-5 right-6 font-serif italic text-stamp text-xs rotate-6">
              worth sharing?
            </div>

            <div className="font-mono text-[10px] tracking-[0.2em] text-archive uppercase mb-4">
              Growing archive
            </div>

            <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight mb-4">
              Not just your fixes.
              <br />
              The community&apos;s too.
            </h2>

            <p className="text-sm text-ink-soft leading-relaxed max-w-lg mx-auto mb-7">
              Choose to share a fix publicly, and it helps the next developer
              who hits the exact same wall.
            </p>

            <Link
              href="/community"
              className="font-mono text-[10px] text-archive uppercase tracking-[0.15em] border-b border-archive pb-1 hover:text-ink hover:border-ink transition"
            >
              Browse the public archive →
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-6 pb-28">
          <SectionLabel number="05">Questions</SectionLabel>

          <div className="space-y-7">
            {[
              {
                q: 'Is my data private?',
                a: 'Yes, by default. Nothing becomes public unless you explicitly choose to share a specific fix.',
              },
              {
                q: 'How is this different from just Googling?',
                a: 'Google searches the whole internet. BugMemory searches what you already know — your own past fixes, instantly, without unrelated threads.',
              },
              {
                q: 'Does it work for any language or framework?',
                a: "Yes. It's text search over whatever errors and fixes you log, so it works with any stack you use.",
              },
            ].map((faq, index) => (
              <div
                key={faq.q}
                className={`relative border-t border-line pt-5 ${
                  index % 2 === 0 ? 'rotate-[0.2deg]' : 'rotate-[-0.2deg]'
                }`}
              >
                <span className="absolute right-0 top-4 font-mono text-[9px] text-ink-soft">
                  0{index + 1}
                </span>

                <h3 className="font-mono text-sm font-semibold mb-2 pr-10">
                  {faq.q}
                </h3>

                <p className="text-sm text-ink-soft leading-relaxed pr-8">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="border-t border-line relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 py-24 text-center">
            <div className="font-serif italic text-stamp text-sm rotate-[-3deg] mb-5">
              one less thing to forget
            </div>

            <h2 className="font-mono text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-tight mb-7">
              Start remembering
              <br />
              your own fixes.
            </h2>

            <Link
              href="/search"
              className="inline-flex items-center gap-3 font-mono text-xs sm:text-sm bg-ink text-paper uppercase tracking-[0.12em] px-7 py-4 hover:-translate-y-1 transition"
            >
              Start your archive
              <span>→</span>
            </Link>

            <div className="mt-7 font-mono text-[9px] text-ink-soft tracking-[0.15em]">
              YOUR BUGS. YOUR FIXES. YOUR MEMORY.
            </div>
          </div>

          <div className="absolute -bottom-10 -left-10 opacity-[0.07]">
            <BugIcon className="w-40 h-40" />
          </div>

          <div className="absolute -top-10 -right-10 opacity-[0.07] rotate-12">
            <BugIcon className="w-40 h-40" />
          </div>
        </section>

        {/* FOOTER */}
        <footer className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[9px] text-ink-soft">
          <div className="flex items-center gap-2">
            <BugIcon className="w-4 h-4" />
            <span>BugMemory — a personal archive for developers</span>
          </div>

          <span>BUILT FOR PEOPLE WHO HAVE SEEN THIS BUG BEFORE.</span>
        </footer>
      </div>
    </main>
  )
}