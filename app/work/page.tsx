import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RevealOnScroll from "@/components/RevealOnScroll";
import ImageSlot from "@/components/ImageSlot";
import RadialGlow from "@/components/RadialGlow";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work by Anna Makagonov: founding engineer on Sphere, tech lead on MSG.com, a $1M suites product, payments at scale, and AI tools.",
  alternates: { canonical: "/work" },
  openGraph: {
    url: "/work",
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

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-[12px] text-[15px] leading-[1.5] text-muted">
      <span className="shrink-0 font-mono text-[12px] text-accent">→</span>
      <span>{children}</span>
    </div>
  );
}

export default function WorkPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-bg">
      <RevealOnScroll />
      <SiteHeader active="work" />

      {/* HERO */}
      <section
        className="relative mx-auto max-w-[1280px] px-10"
        style={{
          paddingTop: "clamp(56px,8vw,104px)",
          paddingBottom: "clamp(36px,4vw,56px)",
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
            <span className="text-accent">Selected Work</span>
            <span className="inline-block h-px w-6 bg-edge-4" />
            2021 — 2026
          </div>
          <h1
            className="anim-fadeUp-16 mt-[clamp(18px,2.5vw,32px)] font-semibold text-text"
            style={{
              fontSize: "clamp(48px,9vw,128px)",
              lineHeight: "0.98",
              letterSpacing: "-0.04em",
            }}
          >
            Things I&apos;ve
            <br />
            shipped.
          </h1>
          <p
            className="anim-fadeUp-30 mt-[clamp(26px,3vw,40px)] max-w-[54ch] text-muted"
            style={{ fontSize: "clamp(16px,1.6vw,20px)", lineHeight: "1.6" }}
          >
            Six builds that span the founding of a venue&apos;s digital
            presence, a $1M-revenue product, a payments integration trusted at
            scale, and a couple of AI tools I made because I couldn&apos;t
            help myself.
          </p>
        </div>
      </section>

      {/* SECTION 01 */}
      <section className="mx-auto max-w-[1280px] px-10">
        <div
          data-reveal
          className="flex items-baseline gap-4 border-t border-line-5 pt-[22px]"
        >
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent">
            § 01
          </span>
          <h2 className="m-0 font-mono text-[13px] font-semibold uppercase tracking-[0.16em] text-text">
            At MSG Entertainment
          </h2>
        </div>

        {/* Sphere */}
        <article
          data-reveal
          className="mt-[34px] grid items-start gap-[clamp(32px,5vw,64px)] border-t border-line-2 py-[clamp(44px,6vw,84px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <div>
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">01</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Founding Engineer · 2021–23</span>
            </div>
            <h3
              className="m-0 mt-[14px] font-semibold text-text"
              style={{
                fontSize: "clamp(42px,6.5vw,82px)",
                lineHeight: "0.98",
                letterSpacing: "-0.04em",
              }}
            >
              Sphere
            </h3>
            <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.64] text-muted">
              As a founding engineer on{" "}
              <strong className="font-semibold text-text">thesphere.com</strong>
              , I helped build the digital front door for the most advanced
              immersive venue on the planet — from the first commit through a
              high-stakes public launch.
            </p>
            <div className="mt-6 flex flex-col gap-[11px]">
              <Bullet>
                Architected core front-end systems from zero under intense
                launch deadlines
              </Bullet>
              <Bullet>
                Built for massive, spiky traffic around marquee event on-sales
              </Bullet>
              <Bullet>
                Partnered closely with design to ship a brand-defining
                experience
              </Bullet>
            </div>
            <div className="mt-[26px] flex flex-wrap gap-2">
              <span className={tag}>Next.js</span>
              <span className={tag}>TypeScript</span>
              <span className={tag}>React</span>
              <span className={tag}>AWS</span>
            </div>
            <a
              href="https://www.thesphere.com"
              target="_blank"
              rel="noopener"
              className="mt-[28px] inline-flex items-center gap-[10px] border-b border-text pb-[5px] font-mono text-[12px] uppercase tracking-[0.1em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              Visit thesphere.com ↗
            </a>
          </div>
          <ImageSlot placeholder="Sphere screenshot" />
        </article>

        {/* MSG.com */}
        <article
          data-reveal
          className="grid items-start gap-[clamp(32px,5vw,64px)] border-t border-line-2 py-[clamp(44px,6vw,84px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <ImageSlot placeholder="MSG.com screenshot" className="order-1" />
          <div className="order-2">
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">02</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Tech Lead · 2023–Now</span>
            </div>
            <h3
              className="m-0 mt-[14px] font-semibold text-text"
              style={{
                fontSize: "clamp(42px,6.5vw,82px)",
                lineHeight: "0.98",
                letterSpacing: "-0.04em",
              }}
            >
              MSG.com
            </h3>
            <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.64] text-muted">
              I&apos;m the tech lead on{" "}
              <strong className="font-semibold text-text">msg.com</strong> —
              the flagship platform serving millions of fans across the Garden,
              Radio City, Beacon, the Chicago Theatre and more. I own the
              architecture and roadmap, and grow the team that ships it.
            </p>
            <div className="mt-6 flex flex-col gap-[11px]">
              <Bullet>
                Set technical direction across a multi-venue web platform
              </Bullet>
              <Bullet>
                Drove performance, reliability, and accessibility at scale
              </Bullet>
              <Bullet>
                Mentored engineers and led code review &amp; architecture
                decisions
              </Bullet>
            </div>
            <div className="mt-[26px] flex flex-wrap gap-2">
              <span className={tag}>React</span>
              <span className={tag}>Next.js</span>
              <span className={tag}>Node.js</span>
              <span className={tag}>Tech Lead</span>
            </div>
            <a
              href="https://www.msg.com"
              target="_blank"
              rel="noopener"
              className="mt-[28px] inline-flex items-center gap-[10px] border-b border-text pb-[5px] font-mono text-[12px] uppercase tracking-[0.1em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              Visit msg.com ↗
            </a>
          </div>
        </article>

        {/* Suites */}
        <article
          data-reveal
          className="grid items-start gap-[clamp(32px,5vw,64px)] border-t border-line-2 py-[clamp(44px,6vw,84px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <div>
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">03</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Lead Engineer · Revenue</span>
            </div>
            <h3
              className="m-0 mt-[14px] font-semibold text-text"
              style={{
                fontSize: "clamp(38px,5.6vw,70px)",
                lineHeight: "1.0",
                letterSpacing: "-0.04em",
              }}
            >
              Single Event Suites
            </h3>
            <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.64] text-muted">
              I led the build of a premium suite-booking product that let fans
              reserve luxury suites for individual events — an experience that
              generated{" "}
              <strong className="border-b border-accent font-semibold text-text">
                over $1M in revenue
              </strong>
              .
            </p>
            <div className="mt-6 flex flex-col gap-[11px]">
              <Bullet>
                Owned the end-to-end booking flow, from discovery to checkout
              </Bullet>
              <Bullet>
                Turned a premium offering into a measurable, seven-figure
                revenue line
              </Bullet>
            </div>
            <div className="mt-[26px] flex flex-wrap gap-2">
              <span className={tag}>React</span>
              <span className={tag}>Node.js</span>
              <span className={tag}>Revenue</span>
            </div>
          </div>
          <ImageSlot placeholder="Suites screenshot" />
        </article>

        {/* FreedomPay */}
        <article
          data-reveal
          className="grid items-start gap-[clamp(32px,5vw,64px)] border-y border-line-2 py-[clamp(44px,6vw,84px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <ImageSlot placeholder="Checkout / payments" className="order-1" />
          <div className="order-2">
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">04</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Integration · Payments</span>
            </div>
            <h3
              className="m-0 mt-[14px] font-semibold text-text"
              style={{
                fontSize: "clamp(40px,6vw,74px)",
                lineHeight: "1.0",
                letterSpacing: "-0.04em",
              }}
            >
              FreedomPay
            </h3>
            <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.64] text-muted">
              Integrated{" "}
              <strong className="font-semibold text-text">FreedomPay</strong>{" "}
              across MSG&apos;s purchase flows — making checkout fast, secure,
              and PCI-conscious for high-volume ticketing and hospitality
              transactions.
            </p>
            <div className="mt-6 flex flex-col gap-[11px]">
              <Bullet>
                Connected secure payment processing to live booking experiences
              </Bullet>
              <Bullet>
                Hardened reliability for transactions that can&apos;t afford to
                fail
              </Bullet>
            </div>
            <div className="mt-[26px] flex flex-wrap gap-2">
              <span className={tag}>Node.js</span>
              <span className={tag}>Payments</span>
              <span className={tag}>Security</span>
            </div>
          </div>
        </article>
      </section>

      {/* SECTION 02 - AI */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{ paddingTop: "clamp(56px,7vw,96px)" }}
      >
        <div
          data-reveal
          className="flex items-baseline gap-4 border-t border-line-5 pt-[22px]"
        >
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent">
            § 02
          </span>
          <h2 className="m-0 font-mono text-[13px] font-semibold uppercase tracking-[0.16em] text-text">
            On the side — building with AI
          </h2>
        </div>

        <div
          className="mt-[34px] grid gap-px overflow-hidden rounded-[14px] border border-edge-1 bg-edge-1"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <article data-reveal className="bg-bg-3 p-[clamp(30px,3.5vw,48px)]">
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">05</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Personal · Agents</span>
            </div>
            <h3
              className="m-0 mt-[16px] font-semibold text-text"
              style={{
                fontSize: "clamp(32px,3.6vw,46px)",
                lineHeight: "1.04",
                letterSpacing: "-0.03em",
              }}
            >
              MCP Task Manager
            </h3>
            <p className="mt-[16px] text-[15px] leading-[1.6] text-muted">
              A task manager wired up with{" "}
              <strong className="font-semibold text-text">LangChain</strong>{" "}
              and the Model Context Protocol — so an agent can read, plan, and
              act on tasks through tools instead of just chatting about them.
            </p>
            <div className="mt-[22px] flex flex-wrap gap-2">
              <span className={tag}>LangChain</span>
              <span className={tag}>MCP</span>
              <span className={tag}>Node.js</span>
            </div>
            <a
              href="https://github.com/annthespy"
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-[10px] border-b border-text pb-[5px] font-mono text-[12px] uppercase tracking-[0.1em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              View on GitHub ↗
            </a>
          </article>

          <article data-reveal className="bg-bg-3 p-[clamp(30px,3.5vw,48px)]">
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">06</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Personal · Claude API</span>
            </div>
            <h3
              className="m-0 mt-[16px] font-semibold text-text"
              style={{
                fontSize: "clamp(32px,3.6vw,46px)",
                lineHeight: "1.04",
                letterSpacing: "-0.03em",
              }}
            >
              PetVault
            </h3>
            <p className="mt-[16px] text-[15px] leading-[1.6] text-muted">
              A home for everything about your pet, with the{" "}
              <strong className="font-semibold text-text">Claude API</strong>{" "}
              doing the heavy lifting — turning scattered records and notes
              into clear, helpful answers for owners.
            </p>
            <div className="mt-[22px] flex flex-wrap gap-2">
              <span className={tag}>Claude API</span>
              <span className={tag}>React</span>
              <span className={tag}>Next.js</span>
            </div>
            <a
              href="https://github.com/annthespy"
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-[10px] border-b border-text pb-[5px] font-mono text-[12px] uppercase tracking-[0.1em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              View on GitHub ↗
            </a>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{
          paddingTop: "clamp(64px,8vw,110px)",
          paddingBottom: "clamp(72px,9vw,120px)",
        }}
      >
        <div data-reveal className="text-center">
          <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-muted-3">
            Want the rest of the story?
          </div>
          <Link
            href="/about"
            className="mt-[18px] inline-block font-semibold text-text no-underline transition-colors duration-300 hover:text-accent"
            style={{
              fontSize: "clamp(34px,5.5vw,70px)",
              lineHeight: "1.05",
              letterSpacing: "-0.035em",
            }}
          >
            Read about how I got here <span>→</span>
          </Link>
        </div>
      </section>

      <SiteFooter current="work" />
    </div>
  );
}
