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

const tag =
  "rounded-full border border-edge-3 px-[12px] py-[6px] font-mono text-[11px] text-text-4";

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
    <div className="relative min-h-screen overflow-x-hidden bg-bg">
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
          <div className="anim-fadeUp-1 flex flex-wrap items-center gap-[14px] font-mono text-[13px] uppercase tracking-[0.2em] text-muted-2">
            <span className="text-accent">Lead Software Engineer</span>
            <span className="inline-block h-px w-6 bg-edge-4" />
            Tech Lead @ MSG Entertainment
          </div>

          <h1
            className="mt-[clamp(22px,3vw,40px)] max-w-[15ch] font-semibold text-text"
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
            <span className="anim-fadeUp-4 block">live experiences.</span>
          </h1>

          <div
            className="mt-[clamp(34px,4.5vw,56px)] grid items-end gap-9"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
          >
            <p
              className="anim-fadeUp-5 m-0 max-w-[46ch] text-muted"
              style={{ fontSize: "clamp(16px,1.5vw,19px)", lineHeight: "1.62" }}
            >
              I&apos;m Anna — a lead engineer and tech lead at MSG
              Entertainment. Founding engineer on{" "}
              <span className="border-b border-accent text-text">Sphere</span>,
              tech lead on{" "}
              <span className="border-b border-accent text-text">MSG.com</span>
              , and a builder of AI tooling on the side.
            </p>
            <div className="anim-fadeUp-6 flex flex-wrap gap-[14px]">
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

          <div className="anim-fadeUp-7 mt-[clamp(40px,5vw,72px)] flex flex-wrap items-center justify-between gap-5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-muted-4">
            <div className="flex flex-wrap items-center gap-[22px]">
              <span>◷ Jersey City, NJ</span>
              <span className="inline-flex items-center gap-2 text-muted-3">
                <span
                  className="inline-block h-[7px] w-[7px] animate-blink-fast rounded-full bg-green"
                  style={{ boxShadow: "0 0 10px #3ee08f" }}
                />
                Open to lead roles
              </span>
            </div>
            <div className="flex items-center gap-[9px]">
              Scroll
              <span
                className="relative inline-block h-[22px] w-[14px] rounded-[8px]"
                style={{ border: "1px solid #3a3a40" }}
              >
                <span className="absolute left-1/2 top-[5px] -ml-[1.5px] h-[3px] w-[3px] animate-scrolldot rounded-full bg-accent" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden border-y border-line bg-bg-2">
        <div className="mx-auto max-w-[1280px] px-10 pt-[18px] font-mono text-[11px] uppercase tracking-[0.22em] text-muted-5">
          Trusted on stages for
        </div>
        <div className="flex w-max animate-marquee py-[18px] pb-[22px]">
          <MarqueeRow />
          <MarqueeRow ariaHidden />
        </div>
      </section>

      {/* SELECTED WORK */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{
          paddingTop: "clamp(64px,8vw,118px)",
          paddingBottom: "clamp(20px,3vw,40px)",
        }}
      >
        <div data-reveal className="flex flex-wrap items-baseline justify-between gap-5">
          <h2
            className="m-0 font-semibold text-text"
            style={{
              fontSize: "clamp(34px,5vw,62px)",
              lineHeight: "1",
              letterSpacing: "-0.03em",
            }}
          >
            Selected work
          </h2>
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-4">
            [ 01 — 03 ]
          </span>
        </div>

        {/* Project 01 - Sphere */}
        <Link
          href="/work"
          data-reveal
          className="group mt-[clamp(28px,3vw,44px)] grid items-center gap-[clamp(28px,4vw,56px)] border-t border-line-2 py-[clamp(40px,5vw,60px)] text-text no-underline transition-colors duration-300 hover:text-accent"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          <div>
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[14px] text-accent">01</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Founding Engineer · 2021–23</span>
            </div>
            <h3
              className="m-0 mt-[14px] font-semibold transition-colors duration-300"
              style={{
                fontSize: "clamp(40px,6vw,74px)",
                lineHeight: "1.0",
                letterSpacing: "-0.035em",
              }}
            >
              Sphere
            </h3>
            <p className="mt-[18px] max-w-[48ch] text-[16px] leading-[1.62] text-muted">
              Founding engineer on thesphere.com — building the digital front
              door for the world&apos;s most advanced immersive venue, from zero
              to launch under intense scale and deadline pressure.
            </p>
            <div className="mt-[22px] flex flex-wrap gap-2">
              <span className={tag}>Next.js</span>
              <span className={tag}>TypeScript</span>
              <span className={tag}>AWS</span>
            </div>
          </div>
          <ImageSlot placeholder="Sphere screenshot" />
        </Link>

        {/* Project 02 - MSG.com (image left) */}
        <Link
          href="/work"
          data-reveal
          className="grid items-center gap-[clamp(28px,4vw,56px)] border-t border-line-2 py-[clamp(40px,5vw,60px)] text-text no-underline transition-colors duration-300 hover:text-accent"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          <div className="order-2">
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[14px] text-accent">02</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Tech Lead · 2023–Now</span>
            </div>
            <h3
              className="m-0 mt-[14px] font-semibold transition-colors duration-300"
              style={{
                fontSize: "clamp(40px,6vw,74px)",
                lineHeight: "1.0",
                letterSpacing: "-0.035em",
              }}
            >
              MSG.com
            </h3>
            <p className="mt-[18px] max-w-[48ch] text-[16px] leading-[1.62] text-muted">
              Tech lead on the flagship web platform serving millions of fans
              across MSG&apos;s iconic venues — owning architecture, performance,
              and the roadmap while mentoring the team that ships it.
            </p>
            <div className="mt-[22px] flex flex-wrap gap-2">
              <span className={tag}>React</span>
              <span className={tag}>Node.js</span>
              <span className={tag}>Tech Lead</span>
            </div>
          </div>
          <ImageSlot placeholder="MSG.com screenshot" className="order-1" />
        </Link>

        {/* Project 03 - Suites */}
        <Link
          href="/work"
          data-reveal
          className="grid items-center gap-[clamp(28px,4vw,56px)] border-y border-line-2 py-[clamp(40px,5vw,60px)] text-text no-underline transition-colors duration-300 hover:text-accent"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}
        >
          <div>
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[14px] text-accent">03</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Lead Engineer · Revenue</span>
            </div>
            <h3
              className="m-0 mt-[14px] font-semibold transition-colors duration-300"
              style={{
                fontSize: "clamp(40px,6vw,74px)",
                lineHeight: "1.02",
                letterSpacing: "-0.035em",
              }}
            >
              Single Event Suites
            </h3>
            <p className="mt-[18px] max-w-[48ch] text-[16px] leading-[1.62] text-muted">
              Led the build of a premium suite-booking experience that
              generated over{" "}
              <span className="border-b border-accent text-text">
                $1M in revenue
              </span>{" "}
              — plus a FreedomPay integration that made checkout fast, secure,
              and reliable.
            </p>
            <div className="mt-[22px] flex flex-wrap gap-2">
              <span className={tag}>React</span>
              <span className={tag}>FreedomPay</span>
              <span className={tag}>Payments</span>
            </div>
          </div>
          <ImageSlot placeholder="Suites screenshot" />
        </Link>

        <div data-reveal className="mt-[clamp(32px,3.5vw,48px)]">
          <Link
            href="/work"
            className="inline-flex items-center gap-[11px] border-b border-text pb-[5px] font-mono text-[12px] uppercase tracking-[0.1em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            See all projects, incl. AI work <span>→</span>
          </Link>
        </div>
      </section>

      {/* BY THE NUMBERS */}
      <section
        className="relative overflow-hidden border-t border-line"
        style={{
          background: "linear-gradient(180deg, #0a0a0d, #050506)",
          marginTop: "clamp(56px,7vw,100px)",
        }}
      >
        <RadialGlow
          variant="purple-br"
          width={560}
          height={480}
          className="-bottom-[160px] -right-[80px]"
        />
        <div
          className="relative mx-auto max-w-[1280px] px-10"
          style={{ paddingTop: "clamp(64px,8vw,110px)", paddingBottom: "clamp(64px,8vw,110px)" }}
        >
          <div
            data-reveal
            className="mb-[clamp(36px,4vw,56px)] flex items-center gap-[14px] font-mono text-[12px] uppercase tracking-[0.2em] text-muted-3"
          >
            <span
              className="h-[7px] w-[7px] rounded-full bg-accent"
              style={{ boxShadow: "0 0 10px #ff3b6b" }}
            />
            By the numbers
          </div>
          <div
            className="grid gap-[clamp(36px,4vw,48px)]"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}
          >
            <div data-reveal>
              <div
                className="text-grad font-semibold"
                style={{
                  fontSize: "clamp(58px,8vw,100px)",
                  lineHeight: "0.92",
                  letterSpacing: "-0.04em",
                }}
              >
                <AnimatedCount target={1_000_000} format="money" initial="$1M+" />
              </div>
              <div className="mt-[14px] max-w-[24ch] text-[15px] leading-[1.5] text-muted">
                in revenue driven by the Single Event Suites app
              </div>
            </div>
            <div data-reveal>
              <div
                className="font-semibold text-text"
                style={{
                  fontSize: "clamp(58px,8vw,100px)",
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
            <div data-reveal>
              <div
                className="font-semibold text-text"
                style={{
                  fontSize: "clamp(48px,6.4vw,82px)",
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
          <span className="max-w-[34ch] text-right font-mono text-[12px] uppercase tracking-[0.12em] text-muted-4">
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
              items: ["React & Next.js", "TypeScript", "Design systems", "Performance"],
            },
            {
              label: "02 / Backend",
              title: "Systems & cloud",
              items: ["Node.js", "AWS", "APIs & integrations", "Payments"],
            },
            {
              label: "03 / Leadership",
              title: "Leading the build",
              items: ["Tech leadership", "Architecture", "Mentoring", "Roadmapping"],
            },
            {
              label: "04 / AI",
              title: "AI-native tooling",
              items: ["LangChain", "MCP", "Claude API", "Agents"],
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
          className="grid items-center gap-[clamp(36px,5vw,64px)] border-t border-line-2 pt-[clamp(48px,6vw,80px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
        >
          <ImageSlot
            placeholder="Headshot"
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
              From a Hack Reactor bootcamp to leading engineering on some of
              the most iconic stages in the world — I build products that
              millions of fans actually{" "}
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

      <SiteFooter current="home" />
    </div>
  );
}
