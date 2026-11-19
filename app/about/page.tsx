import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RevealOnScroll from "@/components/RevealOnScroll";
import ImageSlot from "@/components/ImageSlot";
import RadialGlow from "@/components/RadialGlow";

export const metadata: Metadata = {
  title: "About",
  description:
    "Anna Makagonov is a lead software engineer and tech lead at MSG Entertainment, founding engineer on Sphere and tech lead on MSG.com.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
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

const venues = [
  "Madison Square Garden",
  "Sphere",
  "Radio City Music Hall",
  "The Theater at MSG",
  "Beacon Theatre",
  "The Chicago Theatre",
  "New York Knicks",
  "New York Rangers",
];

function TimelineItem({
  marker,
  markerColor,
  title,
  desc,
}: {
  marker: string;
  markerColor: "accent" | "white";
  title: string;
  desc: string;
}) {
  return (
    <div
      data-reveal
      className="grid gap-[clamp(20px,4vw,56px)] border-t border-line-2 py-7"
      style={{ gridTemplateColumns: "minmax(120px, 180px) 1fr" }}
    >
      <div
        className={
          "flex items-start gap-3 font-mono text-[12px] uppercase tracking-[0.1em] " +
          (markerColor === "accent" ? "text-accent" : "text-muted-3")
        }
      >
        <span
          className="mt-1 h-2 w-2 shrink-0 rounded-full"
          style={
            markerColor === "accent"
              ? {
                  background: "#ff3b6b",
                  boxShadow: "0 0 10px #ff3b6b",
                }
              : { background: "#ffffff" }
          }
        />
        {marker}
      </div>
      <div>
        <h3
          className="m-0 font-semibold text-text"
          style={{
            fontSize: "clamp(24px,3vw,32px)",
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </h3>
        <p className="mt-[10px] max-w-[60ch] text-[15.5px] leading-[1.6] text-muted">
          {desc}
        </p>
      </div>
    </div>
  );
}

function ToolkitCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div data-reveal>
      <div className="border-t border-line-4 pt-[18px] font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
        {title}
      </div>
      <div className="mt-4 flex flex-col gap-[10px]">
        {items.map((it) => (
          <span key={it} className="text-[17px] text-text-2">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-bg">
      <RevealOnScroll />
      <SiteHeader active="about" />

      {/* HERO */}
      <section
        className="relative mx-auto max-w-[1280px] px-10"
        style={{
          paddingTop: "clamp(56px,8vw,104px)",
          paddingBottom: "clamp(40px,5vw,64px)",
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
            <span className="text-accent">About</span>
            <span className="inline-block h-px w-6 bg-edge-4" />
            Anna Makagonov
          </div>
          <h1
            className="anim-fadeUp-16 mt-[clamp(20px,3vw,38px)] max-w-[18ch] font-semibold text-text"
            style={{
              fontSize: "clamp(40px,6.4vw,94px)",
              lineHeight: "1.04",
              letterSpacing: "-0.035em",
            }}
          >
            Engineer by trade, <span className="text-grad">builder</span> by
            instinct.
          </h1>
        </div>
      </section>

      {/* BIO */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{ paddingBottom: "clamp(48px,6vw,80px)" }}
      >
        <div
          data-reveal
          className="grid items-start gap-[clamp(36px,5vw,72px)] border-t border-line-2 pt-[clamp(40px,5vw,64px)]"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))" }}
        >
          <div className="sticky top-[100px]">
            <ImageSlot
              placeholder="Headshot"
              aspect="4/5"
              className="max-w-[420px]"
            />
            <div className="mt-5 flex flex-col gap-[7px] font-mono text-[12px] tracking-[0.04em] text-muted-3">
              <div className="flex justify-between gap-3">
                <span className="text-muted-5">ROLE</span>
                <span>Lead Software Engineer</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted-5">AT</span>
                <span>MSG Entertainment</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted-5">BASE</span>
                <span>Jersey City, NJ</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted-5">STATUS</span>
                <span className="text-green">Open to lead roles</span>
              </div>
            </div>
          </div>
          <div>
            <p
              className="m-0 font-medium text-text"
              style={{
                fontSize: "clamp(24px,3vw,36px)",
                lineHeight: "1.28",
                letterSpacing: "-0.02em",
              }}
            >
              I build software that millions of fans actually touch — the
              ticket they buy, the suite they book, the page that introduces
              them to a venue they&apos;ll never forget.
            </p>
            <div className="mt-[30px] flex max-w-[58ch] flex-col gap-[18px] text-[16.5px] leading-[1.72] text-muted">
              <p className="m-0">
                My route into engineering wasn&apos;t the traditional one. I
                went through the{" "}
                <strong className="font-semibold text-text">Hack Reactor</strong>{" "}
                immersive bootcamp in NYC, traded a previous career for a
                keyboard, and never looked back. What I lacked in a CS degree I
                made up for in obsession — shipping, breaking, fixing, and
                shipping again.
              </p>
              <p className="m-0">
                That obsession landed me at{" "}
                <strong className="font-semibold text-text">
                  MSG Entertainment
                </strong>
                , where I became a founding engineer on{" "}
                <strong className="font-semibold text-text">thesphere.com</strong>{" "}
                and, later, the tech lead on{" "}
                <strong className="font-semibold text-text">msg.com</strong>.
                Along the way I led a product to{" "}
                <strong className="font-semibold text-text">
                  $1M in revenue
                </strong>{" "}
                and integrated the payments that keep it all running.
              </p>
              <p className="m-0">
                These days I lead teams and architecture, but I still love
                being close to the code — increasingly with AI in the loop. On
                nights and weekends I build agentic tools with LangChain, MCP,
                and the Claude API, because the best way to understand where
                software is going is to build there yourself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{ paddingTop: "clamp(48px,6vw,84px)", paddingBottom: "clamp(48px,6vw,84px)" }}
      >
        <div
          data-reveal
          className="mb-[clamp(30px,4vw,52px)] flex flex-wrap items-baseline justify-between gap-5 border-t border-line-5 pt-[22px]"
        >
          <h2
            className="m-0 font-semibold text-text"
            style={{
              fontSize: "clamp(32px,4.6vw,56px)",
              lineHeight: "1",
              letterSpacing: "-0.03em",
            }}
          >
            The path so far
          </h2>
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-4">
            Bootcamp → Lead
          </span>
        </div>
        <div className="flex flex-col">
          <TimelineItem
            marker="The pivot"
            markerColor="accent"
            title="Hack Reactor, NYC"
            desc="An immersive, full-time software engineering bootcamp. Months of relentless building that turned a career change into a craft."
          />
          <TimelineItem
            marker="2021 — 23"
            markerColor="white"
            title="Founding Engineer — Sphere"
            desc="Joined MSG Entertainment and helped build thesphere.com from zero to launch — the digital presence for the world's most advanced immersive venue."
          />
          <TimelineItem
            marker="2023 — Now"
            markerColor="white"
            title="Tech Lead — MSG.com"
            desc="Leading architecture, performance, and team for the flagship platform across MSG's iconic venues — plus the $1M Single Event Suites product and FreedomPay integration."
          />
          <div
            data-reveal
            className="grid gap-[clamp(20px,4vw,56px)] border-y border-line-2 py-7"
            style={{ gridTemplateColumns: "minmax(120px, 180px) 1fr" }}
          >
            <div className="flex items-start gap-3 font-mono text-[12px] uppercase tracking-[0.1em] text-muted-3">
              <span
                className="mt-1 h-2 w-2 shrink-0 rounded-full"
                style={{ background: "#ffffff" }}
              />
              Always
            </div>
            <div>
              <h3
                className="m-0 font-semibold text-text"
                style={{
                  fontSize: "clamp(24px,3vw,32px)",
                  lineHeight: "1.1",
                  letterSpacing: "-0.02em",
                }}
              >
                Building with AI, on the side
              </h3>
              <p className="mt-[10px] max-w-[60ch] text-[15.5px] leading-[1.6] text-muted">
                Agentic tooling with LangChain &amp; MCP, products on the
                Claude API — staying hands-on at the edge of where engineering
                is heading.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLKIT */}
      <section
        className="relative overflow-hidden border-t border-line"
        style={{ background: "linear-gradient(180deg, #0a0a0d, #050506)" }}
      >
        <RadialGlow
          variant="purple-tl"
          className="-top-[120px] -left-[80px]"
          width={500}
          height={440}
        />
        <div
          className="relative mx-auto max-w-[1280px] px-10"
          style={{ paddingTop: "clamp(56px,7vw,100px)", paddingBottom: "clamp(56px,7vw,100px)" }}
        >
          <div
            data-reveal
            className="mb-[clamp(34px,4vw,52px)] flex flex-wrap items-baseline justify-between gap-5"
          >
            <h2
              className="m-0 font-semibold text-text"
              style={{
                fontSize: "clamp(32px,4.6vw,56px)",
                lineHeight: "1",
                letterSpacing: "-0.03em",
              }}
            >
              The toolkit
            </h2>
            <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-3">
              What I reach for
            </span>
          </div>
          <div
            className="grid gap-[clamp(28px,3vw,40px)]"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}
          >
            <ToolkitCol
              title="Frontend"
              items={["React", "Next.js", "TypeScript", "Design systems"]}
            />
            <ToolkitCol
              title="Backend & Cloud"
              items={["Node.js", "AWS", "REST & APIs", "Payments (FreedomPay)"]}
            />
            <ToolkitCol
              title="AI & Agents"
              items={["LangChain", "MCP", "Claude API", "Agentic tooling"]}
            />
            <ToolkitCol
              title="Leadership"
              items={[
                "Tech leadership",
                "Architecture",
                "Mentoring",
                "Roadmapping",
              ]}
            />
          </div>
        </div>
      </section>

      {/* VENUES */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{ paddingTop: "clamp(56px,7vw,100px)", paddingBottom: "clamp(56px,7vw,100px)" }}
      >
        <div
          data-reveal
          className="mb-[clamp(30px,4vw,48px)] border-t border-line-5 pt-[22px]"
        >
          <h2
            className="m-0 font-semibold text-text"
            style={{
              fontSize: "clamp(32px,4.6vw,56px)",
              lineHeight: "1",
              letterSpacing: "-0.03em",
            }}
          >
            Names on the marquee
          </h2>
          <p className="mt-[14px] font-mono text-[12px] uppercase tracking-[0.12em] text-muted-3">
            Venues &amp; teams my work has shipped for
          </p>
        </div>
        <div
          className="grid gap-px overflow-hidden rounded-[14px] border border-edge-1 bg-edge-1"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}
        >
          {venues.map((v) => (
            <div
              key={v}
              data-reveal
              className="bg-bg-3 px-[26px] py-[30px] font-semibold text-text"
              style={{
                fontSize: "clamp(22px,2.2vw,29px)",
                lineHeight: "1.14",
                letterSpacing: "-0.025em",
              }}
            >
              {v}
            </div>
          ))}
        </div>
        <div
          data-reveal
          className="mt-[clamp(40px,5vw,68px)] flex flex-wrap items-center gap-4"
        >
          <Link
            href="/resume"
            className="inline-flex items-center gap-[10px] rounded-full bg-accent px-[22px] py-[15px] font-mono text-[12px] uppercase tracking-[0.08em] text-text no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(255,59,107,0.6)]"
          >
            View résumé <span className="text-[15px]">→</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-[10px] rounded-full border border-edge-3 bg-transparent px-[22px] py-[15px] font-mono text-[12px] uppercase tracking-[0.08em] text-text no-underline transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <SiteFooter current="about" />
    </div>
  );
}
