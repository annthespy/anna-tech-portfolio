import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RevealOnScroll from "@/components/RevealOnScroll";
import AnimatedCount from "@/components/AnimatedCount";
import ImageSlot from "@/components/ImageSlot";
import RadialGlow from "@/components/RadialGlow";
export const metadata: Metadata = {
  title: {
    absolute: "Anna Makagonov — Lead Software Engineer",
  },
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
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

const marqueeItems = [
  "Madison Square Garden",
  "Sphere",
  "Radio City Music Hall",
  "New York Knicks",
  "The Chicago Theatre",
  "Beacon Theatre",
  "New York Rangers",
  "The Theater at MSG",
];

function MarqueeRow({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {marqueeItems.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span
            className="whitespace-nowrap px-[34px] font-medium text-text"
            style={{
              fontSize: "clamp(24px,3.2vw,40px)",
              letterSpacing: "-0.02em",
            }}
          >
            {item}
          </span>
          <span className="h-[7px] w-[7px] rounded-full bg-accent" />
        </span>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-bg">
      <RevealOnScroll />
      <SiteHeader />

      {/* HERO */}
      <section
        className="relative mx-auto max-w-[1280px] px-10"
        style={{
          paddingTop: "clamp(56px,9vw,120px)",
          paddingBottom: "clamp(40px,5vw,64px)",
        }}
      >
        <RadialGlow
          pulse
          variant="hero"
          className="-top-[200px] left-1/2 -translate-x-1/2"
          width="min(900px, 90vw)"
          height={600}
        />
        <div className="relative z-[1]">
          <h1
            className="max-w-[15ch] font-semibold text-text"
            style={{
              fontSize: "clamp(46px,8.4vw,118px)",
              lineHeight: "0.99",
              letterSpacing: "-0.035em",
            }}
          >
            <span className="anim-fadeUp-2 block">Building the software</span>
            <span className="anim-fadeUp-3 block">
              behind&nbsp;
              <span className="text-grad relative whitespace-nowrap">
                unforgettable
                <svg
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="absolute left-0 w-full overflow-visible"
                  style={{ bottom: "-0.12em", height: "0.32em" }}
                >
                  <defs>
                    <linearGradient id="ulhero" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#ff3b6b" />
                      <stop offset="1" stopColor="#b15bff" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M3 9 C 70 2, 150 2, 297 8"
                    stroke="url(#ulhero)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    className="underline-draw"
                  />
                </svg>
              </span>
            </span>
            <span className="anim-fadeUp-4 block">live experiences</span>
          </h1>

          <div
            className="mt-[clamp(34px,4.5vw,56px)] grid items-end gap-9"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
          >
            <p
              className="anim-fadeUp-5 m-0 max-w-[46ch] text-muted"
              style={{ fontSize: "clamp(16px,1.5vw,19px)", lineHeight: "1.62" }}
            >
              I&apos;m Anna, a lead engineer at MSG Entertainment. I built{" "}
              <a
                href="https://www.thesphere.com"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-accent text-text no-underline transition-colors duration-300 hover:text-accent"
              >
                thesphere.com
              </a>{" "}
              from 0 to 1, lead technical design for{" "}
              <a
                href="https://www.msg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-accent text-text no-underline transition-colors duration-300 hover:text-accent"
              >
                msg.com
              </a>
              ,
              and build AI tools on the side.
            </p>
            <div className="anim-fadeUp-6 flex flex-wrap items-center justify-center gap-[14px] self-center">
              <Link
                href="/work"
                className="inline-flex items-center gap-[10px] rounded-full bg-accent px-[22px] py-[15px] font-mono text-[12px] uppercase tracking-[0.08em] text-text no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(255,59,107,0.6)]"
              >
                View selected work <span className="text-[15px]">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-[10px] rounded-full border border-edge-3 bg-transparent px-[22px] py-[15px] font-mono text-[12px] uppercase tracking-[0.08em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden border-y border-line bg-bg-2">
        <div
          data-reveal
          className="mx-auto max-w-[1280px] px-10 pt-[30px]"
        >
          <p className="m-0 font-mono text-[12px] uppercase tracking-[0.12em] text-muted-3">
            Live across MSG&apos;s venues &amp; teams
          </p>
        </div>
        <div className="flex w-max animate-marquee py-[18px] pb-[22px]">
          <MarqueeRow />
          <MarqueeRow ariaHidden />
        </div>
      </section>

      {/* BY THE NUMBERS */}
      <section
        className="relative overflow-hidden border-t border-line"
        style={{ background: "linear-gradient(180deg, #0a0a0d, #050506)" }}
      >
        <RadialGlow
          variant="purple-br"
          width={560}
          height={480}
          className="-bottom-[160px] -right-[80px]"
        />
        <div
          className="relative mx-auto max-w-[1280px] px-10"
          style={{ paddingTop: "85px", paddingBottom: "85px" }}
        >
          <div
            data-reveal
            className="mb-[clamp(36px,4vw,56px)] font-mono text-[12px] uppercase tracking-[0.2em] text-muted-3"
          >
            By the numbers
          </div>
          <div
            className="grid grid-cols-1 gap-[clamp(36px,4vw,48px)] sm:grid-cols-2 xl:grid-cols-4"
          >
            <div data-reveal style={{ containerType: "inline-size" }}>
              <div
                className="text-grad font-semibold"
                style={{
                  fontSize: "min(100px, 22cqw, 13vw)",
                  lineHeight: "0.92",
                  letterSpacing: "-0.04em",
                }}
              >
                <AnimatedCount target={1_000_000} format="money" initial="$1M+" />
              </div>
              <div className="mt-[14px] max-w-[24ch] text-[15px] leading-[1.5] text-muted">
                in annual revenue driven by the Single Event Suites app
              </div>
            </div>
            <div data-reveal style={{ containerType: "inline-size" }}>
              <div
                className="font-semibold text-text"
                style={{
                  fontSize: "min(100px, 22cqw, 13vw)",
                  lineHeight: "0.92",
                  letterSpacing: "-0.04em",
                }}
              >
                <AnimatedCount target={8} format="int" initial="8" />
              </div>
              <div className="mt-[14px] max-w-[24ch] text-[15px] leading-[1.5] text-muted">
                iconic venues &amp; teams shipped for, from the Garden to Sphere
              </div>
            </div>
            <div data-reveal style={{ containerType: "inline-size" }}>
              <div
                className="font-semibold text-text"
                style={{
                  fontSize: "min(82px, 14cqw, 9vw)",
                  lineHeight: "0.96",
                  letterSpacing: "-0.035em",
                }}
              >
                Founding
              </div>
              <div className="mt-[14px] max-w-[24ch] text-[15px] leading-[1.5] text-muted">
                engineer on thesphere.com, from first commit to launch
              </div>
            </div>
            <div data-reveal style={{ containerType: "inline-size" }}>
              <div
                className="font-semibold text-text"
                style={{
                  fontSize: "min(82px, 14cqw, 9vw)",
                  lineHeight: "0.96",
                  letterSpacing: "-0.035em",
                }}
              >
                Zero
              </div>
              <div className="mt-[14px] max-w-[24ch] text-[15px] leading-[1.5] text-muted">
                downtime on thesphere.com through the Super Bowl traffic surge
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW I WORK */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{ paddingTop: "clamp(64px,8vw,118px)", paddingBottom: "clamp(20px,3vw,40px)" }}
      >
        <div
          data-reveal
          className="mb-[clamp(32px,4vw,52px)] flex flex-wrap items-baseline justify-between gap-5"
        >
          <h2
            className="m-0 font-semibold"
            style={{
              fontSize: "clamp(34px,5vw,62px)",
              lineHeight: "1",
              letterSpacing: "-0.03em",
            }}
          >
            How I work
          </h2>
          <span className="max-w-[34ch] text-left font-mono text-[12px] uppercase tracking-[0.12em] text-muted-4">
            Full-stack, product-minded, and increasingly AI-native
          </span>
        </div>
        <div
          className="grid gap-px overflow-hidden rounded-[14px] border border-edge-1 bg-edge-1"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}
        >
          {[
            {
              label: "01 / Frontend",
              title: "Interfaces at scale",
              items: [
                "React & Next.js",
                "TypeScript",
                "Performance",
                "Accessibility",
                "SSR & SEO",
              ],
            },
            {
              label: "02 / Backend",
              title: "Systems & cloud",
              items: [
                "Node.js",
                "AWS & serverless",
                "GraphQL & REST",
                "Headless CMS",
                "Search & payments",
              ],
            },
            {
              label: "03 / Leadership",
              title: "Leading the build",
              items: [
                "Tech leadership",
                "Architecture",
                "Mentoring",
                "Code review",
                "Hiring",
              ],
            },
            {
              label: "04 / AI",
              title: "AI-native tooling",
              items: [
                "MCP",
                "Claude API",
                "RAG",
                "Prompt engineering",
                "LangChain",
              ],
            },
          ].map((c) => (
            <div key={c.label} data-reveal className="bg-bg-3 px-[26px] py-[30px]">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {c.label}
              </div>
              <h3 className="m-0 my-[14px] text-[25px] font-semibold tracking-[-0.02em]">
                {c.title}
              </h3>
              <div className="flex flex-col gap-[7px] text-[14px] leading-[1.5] text-muted">
                {c.items.map((it) => (
                  <span key={it}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{ paddingBottom: "clamp(72px,9vw,120px)" }}
      >
        <div
          data-reveal
          className="grid grid-cols-1 items-center gap-[clamp(36px,5vw,64px)] border-t border-line-2 pt-[clamp(48px,6vw,80px)] md:grid-cols-[minmax(0,380px)_1fr]"
        >
          <ImageSlot
            src="/anna-makagonov-headshot.jpg"
            alt="Anna Makagonov"
            aspect="4/5"
            className="max-w-[380px]"
          />
          <div>
            <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-muted-3">
              A bit about me
            </div>
            <p
              className="mt-5 font-medium text-text"
              style={{
                fontSize: "clamp(26px,3.4vw,40px)",
                lineHeight: "1.22",
                letterSpacing: "-0.02em",
              }}
            >
              I lead technical design and build web products for some of the
              most iconic stages in the world, from the first line of
              architecture to the features millions of fans actually{" "}
              <span className="text-grad">touch</span>.
            </p>
            <Link
              href="/about"
              className="mt-[30px] inline-flex items-center gap-[11px] border-b border-text pb-[5px] font-mono text-[12px] uppercase tracking-[0.1em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              Read my story <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
