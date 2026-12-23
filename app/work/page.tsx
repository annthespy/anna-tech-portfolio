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
    <div className="min-h-screen overflow-x-clip bg-bg">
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
          <h1
            className="anim-fadeUp-16 font-semibold text-text"
            style={{
              fontSize: "clamp(48px,9vw,128px)",
              lineHeight: "0.98",
              letterSpacing: "-0.04em",
            }}
          >
            Things I&apos;ve
            <br />
            shipped
          </h1>
          <p
            className="anim-fadeUp-30 mt-[clamp(26px,3vw,40px)] max-w-[54ch] text-muted"
            style={{ fontSize: "clamp(16px,1.6vw,20px)", lineHeight: "1.6" }}
          >
            Six builds, including thesphere.com from 0 to 1, a suite booking
            platform generating $1M+ a year, a certified payment integration,
            and two AI tools I built on the side.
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

        {/* MSG.com */}
        <article
          data-reveal
          className="mt-[34px] grid items-start gap-[clamp(32px,5vw,64px)] border-t border-line-2 py-[clamp(44px,6vw,84px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <div>
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">01</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Tech Lead</span>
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
              I lead technical design and development for{" "}
              <strong className="font-semibold text-text">msg.com</strong>, the
              flagship platform for the Garden, Radio City, the Beacon, the
              Chicago Theatre and more.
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
              <span className={tag}>TypeScript</span>
              <span className={tag}>Node.js</span>
              <span className={tag}>AWS</span>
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
          <ImageSlot
            src="/work-msg.png"
            alt="MSG.com homepage showing New York Rangers tickets and event categories"
            aspect="751/643"
          />
        </article>

        {/* Sphere */}
        <article
          data-reveal
          className="grid items-start gap-[clamp(32px,5vw,64px)] border-t border-line-2 py-[clamp(44px,6vw,84px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <ImageSlot
            src="/work-sphere-metallica.png"
            alt="thesphere.com event page for Metallica at Sphere with ticket options and upcoming shows"
            aspect="751/713"
            className="order-1"
          />
          <div className="order-2">
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">02</span>
              <span className="h-px w-[30px] bg-edge-4" />
              <span className="text-muted-3">Founding Engineer</span>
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
              I architected and launched{" "}
              <strong className="font-semibold text-text">thesphere.com</strong>{" "}
              from 0 to 1, building the digital front door for one of the
              world&apos;s most advanced immersive venues.
            </p>
            <div className="mt-6 flex flex-col gap-[11px]">
              <Bullet>
                Led CMS selection and designed the content architecture in
                Hygraph
              </Bullet>
              <Bullet>
                Partnered closely with design to ship a brand-defining
                experience
              </Bullet>
              <Bullet>
                Stayed up with zero downtime through the Super Bowl traffic
                surge
              </Bullet>
            </div>
            <div className="mt-[26px] flex flex-wrap gap-2">
              <span className={tag}>Next.js</span>
              <span className={tag}>React</span>
              <span className={tag}>TypeScript</span>
              <span className={tag}>AWS</span>
              <span className={tag}>Hygraph</span>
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
              I led the build of a suite booking platform that lets fans
              reserve luxury suites for individual events, generating{" "}
              <strong className="border-b border-accent font-semibold text-text">
                over $1M in annual revenue
              </strong>
              .
            </p>
            <div className="mt-6 flex flex-col gap-[11px]">
              <Bullet>
                Owned the booking flow end to end, from discovery to checkout
              </Bullet>
              <Bullet>
                Designed a conversion-focused experience with a seamless
                booking flow
              </Bullet>
              <Bullet>
                Reached that revenue with half the available inventory, at a
                higher price per suite
              </Bullet>
            </div>
            <div className="mt-[26px] flex flex-wrap gap-2">
              <span className={tag}>React</span>
              <span className={tag}>Next.js</span>
              <span className={tag}>TypeScript</span>
              <span className={tag}>AWS</span>
            </div>
          </div>
          <ImageSlot
            src="/work-suites.png"
            alt="Single Event Suites reservation details for a suite at a New York Rangers game, with pass and deposit pricing"
            aspect="751/676"
          />
        </article>

        {/* FreedomPay */}
        <article
          data-reveal
          className="grid items-start gap-[clamp(32px,5vw,64px)] border-y border-line-2 py-[clamp(44px,6vw,84px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}
        >
          <ImageSlot
            src="/work-payments.png"
            alt="Suite reservation payment step with secure credit card fields powered by FreedomPay"
            aspect="1024/574"
            className="order-1"
          />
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
              I designed and built a secure serverless payment service that
              integrates{" "}
              <strong className="font-semibold text-text">FreedomPay</strong>{" "}
              into MSG&apos;s booking experience, and took it through
              production certification.
            </p>
            <div className="mt-6 flex flex-col gap-[11px]">
              <Bullet>Built the service with Node.js and AWS Lambda</Bullet>
              <Bullet>
                Handled payment authorization, retries and failure recovery
              </Bullet>
              <Bullet>Completed FreedomPay production certification</Bullet>
            </div>
            <div className="mt-[26px] flex flex-wrap gap-2">
              <span className={tag}>Node.js</span>
              <span className={tag}>AWS Lambda</span>
              <span className={tag}>Serverless</span>
              <span className={tag}>Payments</span>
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
              <span className="text-muted-3">Deep Atlas · RAG</span>
            </div>
            <h3
              className="m-0 mt-[16px] font-semibold text-text"
              style={{
                fontSize: "clamp(32px,3.6vw,46px)",
                lineHeight: "1.04",
                letterSpacing: "-0.03em",
              }}
            >
              Newsletter RAG
            </h3>
            <p className="mt-[16px] text-[15px] leading-[1.6] text-muted">
              Ask questions about your email newsletters in plain language and
              get answers with citations back to the source. Built during my
              AI/ML training at{" "}
              <strong className="font-semibold text-text">Deep Atlas</strong>.
            </p>
            <div className="mt-5 flex flex-col gap-[11px]">
              <Bullet>
                Combined vector and keyword search (BM25), fused and reranked
                for relevance
              </Bullet>
              <Bullet>
                Generated answers with Claude, constrained to the retrieved text
                and cited by document and page
              </Bullet>
              <Bullet>
                Built the pipeline from email files to a web app anyone can use
              </Bullet>
            </div>
            <div className="mt-[22px] flex flex-wrap gap-2">
              <span className={tag}>Python</span>
              <span className={tag}>RAG</span>
              <span className={tag}>ChromaDB</span>
              <span className={tag}>Claude</span>
              <span className={tag}>Streamlit</span>
            </div>
            <a
              href="https://github.com/annthespy/newsletter-rag"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-[10px] border-b border-text pb-[5px] font-mono text-[12px] uppercase tracking-[0.1em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              View on GitHub ↗
            </a>
          </article>

          <article data-reveal className="bg-bg-3 p-[clamp(30px,3.5vw,48px)]">
            <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-4">
              <span className="text-[15px] text-accent">06</span>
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
          </article>
        </div>
      </section>

      {/* CTA */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{
          paddingTop: "clamp(64px,8vw,110px)",
          paddingBottom: "clamp(24px,3vw,40px)",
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
              fontSize: "clamp(28px,4.4vw,56px)",
              lineHeight: "1.08",
              letterSpacing: "-0.03em",
            }}
          >
            Read about how I got here <span>→</span>
          </Link>
        </div>
      </section>

      <SiteFooter showCta={false} />
    </div>
  );
}
