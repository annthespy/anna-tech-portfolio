import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import EmailLink, { EmailText } from "@/components/EmailLink";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Résumé of Anna Makagonov, lead software engineer and tech lead at MSG Entertainment.",
  alternates: { canonical: "/resume" },
  openGraph: {
    url: "/resume",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "Anna Makagonov — Lead Software Engineer",
      },
    ],
  },
};

function SheetSectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 border-b border-sheet-line pb-[10px] font-mono text-[11px] uppercase tracking-[0.14em] text-sheet-accent">
      {children}
    </div>
  );
}

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Dark page header (no-print) */}
      <header
        data-noprint
        className="sticky top-0 z-[60] border-b border-line"
        style={{
          background: "rgba(5,5,6,0.72)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-6 px-10 py-[18px]">
          <Link
            href="/"
            className="flex items-center gap-[11px] text-[19px] font-semibold tracking-[-0.01em] text-text no-underline"
          >
            <span
              className="inline-block h-[9px] w-[9px] animate-blink rounded-full bg-accent"
              style={{ boxShadow: "0 0 14px #ff3b6b" }}
            />
            Anna Makagonov
          </Link>
          <nav className="flex flex-wrap items-center gap-[30px] font-mono text-[12px] uppercase tracking-[0.12em]">
            <Link
              href="/work"
              className="text-muted-3 no-underline transition-colors duration-300 hover:text-accent"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="text-muted-3 no-underline transition-colors duration-300 hover:text-accent"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-muted-3 no-underline transition-colors duration-300 hover:text-accent"
            >
              Contact
            </Link>
            <PrintButton />
          </nav>
        </div>
      </header>

      <div
        data-noprint
        className="mx-auto flex max-w-[1000px] flex-wrap items-center justify-between gap-4 px-10"
        style={{ paddingTop: "clamp(28px,4vw,48px)" }}
      >
        <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-muted-3">
          Résumé · 2026
        </div>
        <div className="font-mono text-[12px] tracking-[0.04em] text-muted-4">
          Tip: print → &ldquo;Save as PDF&rdquo;
        </div>
      </div>

      <main
        className="mx-auto max-w-[1000px] px-10"
        style={{
          paddingTop: "clamp(20px,3vw,28px)",
          paddingBottom: "clamp(56px,7vw,90px)",
        }}
      >
        <div
          className="overflow-hidden rounded-[14px] border border-sheet-line bg-sheet text-sheet-ink"
          style={{
            boxShadow: "0 30px 80px -30px rgba(0,0,0,0.7)",
            animation: "fadeUp .7s cubic-bezier(.2,.7,.2,1) both",
          }}
        >
          {/* Dark banner with radial glow */}
          <div
            className="relative overflow-hidden text-text"
            style={{
              background: "#0a0a0d",
              padding: "clamp(34px,4.5vw,56px) clamp(30px,4vw,56px)",
            }}
          >
            <div
              aria-hidden
              className="absolute -top-[120px] -right-[60px] pointer-events-none"
              style={{
                width: 420,
                height: 360,
                background:
                  "radial-gradient(ellipse at center, rgba(255,59,107,0.30), rgba(177,91,255,0.12) 50%, transparent 72%)",
              }}
            />
            <div className="relative">
              <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-muted-2">
                Lead Software Engineer · Tech Lead
              </div>
              <h1
                className="mt-3 font-semibold text-text"
                style={{
                  fontSize: "clamp(44px,7vw,78px)",
                  lineHeight: "0.98",
                  letterSpacing: "-0.04em",
                }}
              >
                Anna Makagonov
              </h1>
              <div className="mt-6 flex flex-wrap gap-x-[26px] gap-y-[10px] font-mono text-[12.5px] tracking-[0.03em] text-text-4">
                <EmailLink className="text-text-4 no-underline transition-colors duration-300 hover:text-accent">
                  <EmailText />
                </EmailLink>
                <span className="text-muted-6">·</span>
                <span>annthe.dev</span>
                <span className="text-muted-6">·</span>
                <a
                  href="https://www.linkedin.com/in/anna-makagonov"
                  target="_blank"
                  rel="noopener"
                  className="text-text-4 no-underline transition-colors duration-300 hover:text-accent"
                >
                  in/anna-makagonov
                </a>
                <span className="text-muted-6">·</span>
                <a
                  href="https://github.com/annthespy"
                  target="_blank"
                  rel="noopener"
                  className="text-text-4 no-underline transition-colors duration-300 hover:text-accent"
                >
                  github/annthespy
                </a>
                <span className="text-muted-6">·</span>
                <span>Jersey City, NJ</span>
              </div>
            </div>
          </div>

          {/* Two-column body */}
          <div
            className="grid text-sheet-ink"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
          >
            {/* LEFT SIDEBAR */}
            <aside
              className="flex flex-col border-r border-sheet-line-2"
              style={{
                padding: "clamp(28px,3.5vw,44px) clamp(26px,3vw,38px)",
                gap: "clamp(28px,3.5vw,40px)",
              }}
            >
              <div>
                <SheetSectionHeader>Skills</SheetSectionHeader>
                <div className="flex flex-col gap-4">
                  <div>
                    <div className="mb-[6px] text-[12px] font-semibold tracking-[0.02em] text-sheet-ink">
                      Frontend
                    </div>
                    <div className="text-[14px] leading-[1.55] text-sheet-ink-3">
                      React · Next.js · TypeScript · JavaScript · Design
                      systems
                    </div>
                  </div>
                  <div>
                    <div className="mb-[6px] text-[12px] font-semibold tracking-[0.02em] text-sheet-ink">
                      Backend &amp; Cloud
                    </div>
                    <div className="text-[14px] leading-[1.55] text-sheet-ink-3">
                      Node.js · AWS · REST APIs · FreedomPay (payments)
                    </div>
                  </div>
                  <div>
                    <div className="mb-[6px] text-[12px] font-semibold tracking-[0.02em] text-sheet-ink">
                      AI &amp; Agents
                    </div>
                    <div className="text-[14px] leading-[1.55] text-sheet-ink-3">
                      LangChain · MCP · Claude API · Agentic tooling
                    </div>
                  </div>
                  <div>
                    <div className="mb-[6px] text-[12px] font-semibold tracking-[0.02em] text-sheet-ink">
                      Leadership
                    </div>
                    <div className="text-[14px] leading-[1.55] text-sheet-ink-3">
                      Tech leadership · Architecture · Mentoring · Roadmapping
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <SheetSectionHeader>Education</SheetSectionHeader>
                <div className="text-[20px] font-semibold leading-[1.15] tracking-[-0.01em] text-sheet-ink">
                  Hack Reactor
                </div>
                <div className="mt-[6px] text-[14px] leading-[1.5] text-sheet-ink-3">
                  Software Engineering Immersive
                </div>
                <div className="mt-2 font-mono text-[11px] text-sheet-muted">
                  New York, NY
                </div>
              </div>

              <div>
                <SheetSectionHeader>Shipped for</SheetSectionHeader>
                <div className="text-[14px] leading-[1.7] text-sheet-ink-3">
                  Madison Square Garden · Sphere · Radio City Music Hall · The
                  Theater at MSG · Beacon Theatre · The Chicago Theatre · New
                  York Knicks · New York Rangers
                </div>
              </div>
            </aside>

            {/* RIGHT MAIN */}
            <div
              className="flex min-w-0 flex-col"
              style={{
                padding: "clamp(28px,3.5vw,44px) clamp(26px,3vw,40px)",
                gap: "clamp(26px,3vw,36px)",
              }}
            >
              <div>
                <SheetSectionHeader>Summary</SheetSectionHeader>
                <p className="m-0 text-[15.5px] leading-[1.62] text-sheet-ink-2">
                  Lead software engineer and tech lead with a track record of
                  building and shipping high-traffic products for some of the
                  world&apos;s most iconic live-entertainment venues. Founding
                  engineer on Sphere, tech lead on MSG.com, and a $1M revenue
                  driver — equally comfortable setting architecture, mentoring
                  a team, or going deep in the code, increasingly with AI in
                  the loop.
                </p>
              </div>

              <div>
                <SheetSectionHeader>Experience</SheetSectionHeader>
                <div className="mb-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-[14px]">
                    <h3 className="m-0 text-[23px] font-semibold leading-[1.1] tracking-[-0.02em] text-sheet-ink">
                      MSG Entertainment
                    </h3>
                    <span className="whitespace-nowrap font-mono text-[11.5px] text-sheet-muted">
                      2021 — Present
                    </span>
                  </div>
                  <div className="mt-1 text-[13px] font-semibold tracking-[0.02em] text-sheet-accent">
                    Lead Software Engineer / Tech Lead
                  </div>
                  <div className="mt-[14px] flex flex-col gap-[9px]">
                    <div className="flex items-baseline gap-[11px] text-[14.5px] leading-[1.55] text-sheet-ink-2">
                      <span className="shrink-0 font-mono text-[11px] text-sheet-accent">
                        →
                      </span>
                      <span>
                        <strong className="font-semibold">
                          Tech lead on msg.com
                        </strong>{" "}
                        — own architecture, performance and roadmap for the
                        flagship multi-venue platform serving millions of fans
                        (React, Next.js, Node.js, AWS).
                      </span>
                    </div>
                    <div className="flex items-baseline gap-[11px] text-[14.5px] leading-[1.55] text-sheet-ink-2">
                      <span className="shrink-0 font-mono text-[11px] text-sheet-accent">
                        →
                      </span>
                      <span>
                        <strong className="font-semibold">
                          Founding engineer on thesphere.com
                        </strong>{" "}
                        — built core front-end systems from zero to launch for
                        the world&apos;s most advanced immersive venue.
                      </span>
                    </div>
                    <div className="flex items-baseline gap-[11px] text-[14.5px] leading-[1.55] text-sheet-ink-2">
                      <span className="shrink-0 font-mono text-[11px] text-sheet-accent">
                        →
                      </span>
                      <span>
                        Led the{" "}
                        <strong className="font-semibold">
                          Single Event Suites
                        </strong>{" "}
                        product to{" "}
                        <strong className="font-semibold">
                          $1M+ in revenue
                        </strong>
                        , owning the booking experience end to end.
                      </span>
                    </div>
                    <div className="flex items-baseline gap-[11px] text-[14.5px] leading-[1.55] text-sheet-ink-2">
                      <span className="shrink-0 font-mono text-[11px] text-sheet-accent">
                        →
                      </span>
                      <span>
                        Integrated{" "}
                        <strong className="font-semibold">FreedomPay</strong>{" "}
                        across purchase flows for secure, high-volume
                        transactions.
                      </span>
                    </div>
                    <div className="flex items-baseline gap-[11px] text-[14.5px] leading-[1.55] text-sheet-ink-2">
                      <span className="shrink-0 font-mono text-[11px] text-sheet-accent">
                        →
                      </span>
                      <span>
                        Mentor engineers and lead architecture &amp;
                        code-review across the team.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <SheetSectionHeader>
                  Selected Independent Projects
                </SheetSectionHeader>
                <div className="flex flex-col gap-[14px]">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-[14px]">
                      <h4 className="m-0 text-[18px] font-semibold leading-[1.1] tracking-[-0.01em] text-sheet-ink">
                        MCP Task Manager
                      </h4>
                      <span className="font-mono text-[11px] text-sheet-muted">
                        LangChain · MCP
                      </span>
                    </div>
                    <p className="mt-[6px] text-[14px] leading-[1.5] text-sheet-ink-3">
                      An agentic task manager that reads, plans and acts
                      through tools via the Model Context Protocol.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-[14px]">
                      <h4 className="m-0 text-[18px] font-semibold leading-[1.1] tracking-[-0.01em] text-sheet-ink">
                        PetVault
                      </h4>
                      <span className="font-mono text-[11px] text-sheet-muted">
                        Claude API · Next.js
                      </span>
                    </div>
                    <p className="mt-[6px] text-[14px] leading-[1.5] text-sheet-ink-3">
                      A home for pet records that uses the Claude API to turn
                      scattered notes into clear answers for owners.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
