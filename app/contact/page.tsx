import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import CompactFooter from "@/components/CompactFooter";
import RevealOnScroll from "@/components/RevealOnScroll";
import RadialGlow from "@/components/RadialGlow";
import ContactForm from "@/components/ContactForm";
import EmailLink, { EmailText } from "@/components/EmailLink";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Anna Makagonov about a lead or tech-lead role, or about shipping software at scale.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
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

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-bg">
      <RevealOnScroll />
      <SiteHeader active="contact" />

      {/* HERO */}
      <section
        className="relative mx-auto w-full max-w-[1280px] px-10"
        style={{
          paddingTop: "clamp(56px,8vw,104px)",
          paddingBottom: "clamp(36px,4vw,52px)",
        }}
      >
        <RadialGlow
          pulse
          variant="soft"
          className="-top-[180px] left-1/2 -translate-x-1/2"
          width="min(820px, 90vw)"
          height={520}
        />
        <div className="relative z-[1]">
          <div className="anim-fadeUp-1 flex flex-wrap items-center gap-[14px] font-mono text-[13px] uppercase tracking-[0.2em] text-muted-2">
            <span className="inline-flex items-center gap-2 text-muted-3">
              <span
                className="inline-block h-[7px] w-[7px] animate-blink-fast rounded-full bg-green"
                style={{ boxShadow: "0 0 10px #3ee08f" }}
              />
              Open to lead roles
            </span>
            <span className="inline-block h-px w-6 bg-edge-4" />
            Replies within a day or two
          </div>
          <h1
            className="anim-fadeUp-16 mt-[clamp(18px,2.5vw,32px)] font-semibold text-text"
            style={{
              fontSize: "clamp(48px,9vw,128px)",
              lineHeight: "0.98",
              letterSpacing: "-0.04em",
            }}
          >
            Let&apos;s <span className="text-grad">talk.</span>
          </h1>
          <p
            className="anim-fadeUp-30 mt-[clamp(24px,3vw,38px)] max-w-[50ch] text-muted"
            style={{ fontSize: "clamp(16px,1.6vw,20px)", lineHeight: "1.6" }}
          >
            Hiring for a lead or tech-lead role, building something ambitious,
            or just want to compare notes on shipping at scale? Drop me a line.
          </p>
        </div>
      </section>

      {/* TWO COLUMNS */}
      <section
        className="mx-auto w-full max-w-[1280px] flex-1 px-10"
        style={{ paddingBottom: "clamp(72px,9vw,120px)" }}
      >
        <div
          className="grid items-start gap-[clamp(40px,6vw,90px)] border-t border-line-2 pt-[clamp(40px,5vw,64px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          <div data-reveal>
            <div className="mb-7 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-3">
              Send a message
            </div>
            <ContactForm />
          </div>

          <div data-reveal>
            <div className="mb-7 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-3">
              Or reach me directly
            </div>
            <div className="flex flex-col">
              <EmailLink className="block border-t border-line-2 py-[22px] text-text no-underline transition-colors duration-300 hover:text-accent">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted-4">
                  Email
                </span>
                <span
                  className="block break-words font-medium text-text"
                  style={{
                    fontSize: "clamp(21px,2.2vw,28px)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  <EmailText />
                </span>
              </EmailLink>
              <a
                href="https://www.linkedin.com/in/anna-makagonov"
                target="_blank"
                rel="noopener"
                className="block border-t border-line-2 py-[22px] text-text no-underline transition-colors duration-300 hover:text-accent"
              >
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted-4">
                  LinkedIn
                </span>
                <span
                  className="block font-medium text-text"
                  style={{
                    fontSize: "clamp(21px,2.2vw,28px)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  anna-makagonov ↗
                </span>
              </a>
              <a
                href="https://github.com/annthespy"
                target="_blank"
                rel="noopener"
                className="block border-y border-line-2 py-[22px] text-text no-underline transition-colors duration-300 hover:text-accent"
              >
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted-4">
                  GitHub
                </span>
                <span
                  className="block font-medium text-text"
                  style={{
                    fontSize: "clamp(21px,2.2vw,28px)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  annthespy ↗
                </span>
              </a>
            </div>
            <div className="mt-9 grid grid-cols-2 gap-5">
              <div className="rounded-[12px] border border-edge-2 bg-bg-3 p-[22px]">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-4">
                  Based in
                </div>
                <div
                  className="font-semibold text-text"
                  style={{
                    fontSize: "23px",
                    lineHeight: "1.1",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Jersey City,
                  <br />
                  New Jersey
                </div>
                <div className="mt-[10px] font-mono text-[11px] text-muted-3">
                  EST · 40.7178° N
                </div>
              </div>
              <div className="rounded-[12px] border border-edge-2 bg-bg-3 p-[22px]">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-4">
                  Status
                </div>
                <div
                  className="inline-flex items-center gap-[9px] font-semibold text-text"
                  style={{
                    fontSize: "23px",
                    lineHeight: "1.1",
                    letterSpacing: "-0.02em",
                  }}
                >
                  <span
                    className="inline-block h-[10px] w-[10px] shrink-0 animate-blink-fast rounded-full bg-green"
                    style={{ boxShadow: "0 0 10px #3ee08f" }}
                  />
                  Available
                </div>
                <div className="mt-[10px] font-mono text-[11px] text-muted-3">
                  Lead / Tech-lead roles
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CompactFooter omit="contact" />
    </div>
  );
}
