import Link from "next/link";
import EmailLink from "./EmailLink";
import ResumePdfLink from "./ResumePdfLink";
import CurrentYear from "./CurrentYear";

/**
 * Footer used on every page. The "Let's talk" CTA shows on Home and About.
 */
export default function SiteFooter({ showCta = true }: { showCta?: boolean }) {
  return (
    <footer className="border-t border-line bg-bg-2 text-text">
      <div className="mx-auto max-w-[1280px] px-10 pb-[clamp(32px,4vw,44px)] pt-[clamp(40px,5vw,64px)]">
        {showCta && (
          <>
            <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-muted-3">
              Let&apos;s talk
            </div>
            <Link
              href="/contact"
              className="mt-[18px] block max-w-[22ch] font-semibold text-text no-underline transition-colors duration-300 hover:text-accent"
              style={{
                fontSize: "clamp(28px,4.4vw,56px)",
                lineHeight: "1.08",
                letterSpacing: "-0.03em",
              }}
            >
              Let&apos;s build something unforgettable <span>→</span>
            </Link>
          </>
        )}

        <div
          className={
            showCta
              ? "mt-[clamp(48px,6vw,80px)] grid gap-8 border-t border-line-3 pt-9"
              : "grid gap-8"
          }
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
              Résumé
            </div>
            <ResumePdfLink className="text-[15px] text-text-3 no-underline transition-colors duration-300 hover:text-accent">
              Résumé (PDF)
            </ResumePdfLink>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-5">
          <span>© <CurrentYear /> Anna Makagonov</span>
        </div>
      </div>
    </footer>
  );
}
