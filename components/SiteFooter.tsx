import Link from "next/link";
import EmailLink from "./EmailLink";

type Current = "home" | "work" | "about" | "contact";

interface Props {
  current?: Current;
}

/**
 * Big "Let's talk" footer used on Home, Work, About.
 */
export default function SiteFooter({ current = "home" }: Props) {
  return (
    <footer className="border-t border-line bg-bg-2 text-text">
      <div className="mx-auto max-w-[1280px] px-10 pb-[clamp(32px,4vw,44px)] pt-[clamp(64px,8vw,104px)]">
        <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-muted-3">
          Let&apos;s talk
        </div>
        <Link
          href="/contact"
          className="mt-[18px] block max-w-[16ch] font-semibold text-text no-underline transition-colors duration-300 hover:text-accent"
          style={{
            fontSize: "clamp(38px,7vw,90px)",
            lineHeight: "1.02",
            letterSpacing: "-0.035em",
          }}
        >
          Let&apos;s build something unforgettable. <span>→</span>
        </Link>

        <div
          className="mt-[clamp(48px,6vw,80px)] grid gap-8 border-t border-line-3 pt-9"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}
        >
          <div>
            <div className="mb-[14px] font-mono text-[11px] uppercase tracking-[0.14em] text-muted-4">
              Email
            </div>
            <EmailLink className="break-words text-[15px] text-text-3 no-underline transition-colors duration-300 hover:text-accent" />
          </div>
          <div>
            <div className="mb-[14px] font-mono text-[11px] uppercase tracking-[0.14em] text-muted-4">
              Elsewhere
            </div>
            <div className="flex flex-col gap-[9px]">
              <a
                href="https://github.com/annthespy"
                target="_blank"
                rel="noopener"
                className="text-[15px] text-text-3 no-underline transition-colors duration-300 hover:text-accent"
              >
                GitHub ↗ annthespy
              </a>
              <a
                href="https://www.linkedin.com/in/anna-makagonov"
                target="_blank"
                rel="noopener"
                className="text-[15px] text-text-3 no-underline transition-colors duration-300 hover:text-accent"
              >
                LinkedIn ↗ anna-makagonov
              </a>
            </div>
          </div>
          <div>
            <div className="mb-[14px] font-mono text-[11px] uppercase tracking-[0.14em] text-muted-4">
              Navigate
            </div>
            <div className="flex flex-col gap-[9px]">
              {current !== "home" && (
                <Link
                  href="/"
                  className="text-[15px] text-text-3 no-underline transition-colors duration-300 hover:text-accent"
                >
                  Home
                </Link>
              )}
              {current !== "work" && (
                <Link
                  href="/work"
                  className="text-[15px] text-text-3 no-underline transition-colors duration-300 hover:text-accent"
                >
                  Work
                </Link>
              )}
              {current !== "about" && (
                <Link
                  href="/about"
                  className="text-[15px] text-text-3 no-underline transition-colors duration-300 hover:text-accent"
                >
                  About
                </Link>
              )}
              {current !== "contact" && (
                <Link
                  href="/contact"
                  className="text-[15px] text-text-3 no-underline transition-colors duration-300 hover:text-accent"
                >
                  Contact
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-5">
          <span>© 2026 Anna Makagonov</span>
          <span>annthe.dev</span>
          <span>Jersey City, NJ · 40.7178° N</span>
        </div>
      </div>
    </footer>
  );
}
