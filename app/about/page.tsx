import type { Metadata } from "next";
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

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-bg">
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
          <h1
            className="anim-fadeUp-16 max-w-[18ch] font-semibold text-text"
            style={{
              fontSize: "clamp(40px,6.4vw,94px)",
              lineHeight: "1.04",
              letterSpacing: "-0.035em",
            }}
          >
            Engineer by trade, <span className="text-grad">builder</span> by
            instinct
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
              src="/anna-makagonov-headshot.jpg"
              alt="Anna Makagonov"
              aspect="4/5"
              className="max-w-[420px]"
            />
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
              I build software that millions of fans actually touch: the
              ticket they buy, the suite they book, the page that introduces
              them to a venue they&apos;ll never forget.
            </p>
            <div className="mt-[30px] flex max-w-[58ch] flex-col gap-[18px] text-[16.5px] leading-[1.72] text-muted">
              <p className="m-0">
                At{" "}
                <strong className="font-semibold text-text">
                  MSG Entertainment
                </strong>
                , I architected and launched{" "}
                <strong className="font-semibold text-text">thesphere.com</strong>{" "}
                from 0 to 1, built a suite booking platform generating{" "}
                <strong className="font-semibold text-text">$1M+ a year</strong>
                , and integrated the payments behind it.
              </p>
              <p className="m-0">
                Today I lead technical design for{" "}
                <strong className="font-semibold text-text">msg.com</strong>,
                guiding architecture, reviewing code and mentoring engineers. I
                still love being close to the code, increasingly with AI in the
                loop. Outside work I build AI tools, from retrieval-augmented
                search to agents, because the best way to understand where
                software is going is to build it yourself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section
        className="mx-auto max-w-[1280px] px-10"
        style={{ paddingTop: "clamp(48px,6vw,84px)", paddingBottom: "clamp(24px,3vw,40px)" }}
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
        </div>
        <div className="flex flex-col">
          <TimelineItem
            marker="2025 – Now"
            markerColor="accent"
            title="Lead Software Engineer, MSG.com"
            desc="Leading technical design for the flagship platform across MSG's venues."
          />
          <TimelineItem
            marker="2023 – 2025"
            markerColor="white"
            title="Senior Software Engineer, Sphere and Suites"
            desc="Launched thesphere.com and the suite booking platform, and took FreedomPay through production certification."
          />
          <TimelineItem
            marker="2021 – 2023"
            markerColor="white"
            title="Software Engineer, MSG Entertainment"
            desc="Built a shared sign-up component, improved site search and SEO, and moved analytics to GA4."
          />
          <TimelineItem
            marker="2020 – 2021"
            markerColor="white"
            title="Software Engineering Resident, Galvanize"
            desc="Built internal features and mentored 100+ students in JavaScript, React and Node.js."
          />
          <TimelineItem
            marker="Always"
            markerColor="white"
            title="Building with AI"
            desc="Retrieval-augmented generation, MCP and the Claude API."
          />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
