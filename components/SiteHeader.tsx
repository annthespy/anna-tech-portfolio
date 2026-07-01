import Link from "next/link";

type NavKey = "work" | "about" | "contact" | "resume";

interface Props {
  active?: NavKey;
}

const linkBase =
  "text-muted-3 no-underline transition-colors duration-300 hover:text-accent";
const activeLink =
  "text-text no-underline border-b border-accent pb-[3px]";

export default function SiteHeader({ active }: Props) {
  return (
    <header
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
            className={active === "work" ? activeLink : linkBase}
          >
            Work
          </Link>
          <Link
            href="/about"
            className={active === "about" ? activeLink : linkBase}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={active === "contact" ? activeLink : linkBase}
          >
            Contact
          </Link>
          <Link
            href="/resume"
            className="rounded-full bg-text px-[17px] py-[10px] font-medium text-bg no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_-6px_rgba(255,255,255,0.4)]"
          >
            Résumé
          </Link>
        </nav>
      </div>
    </header>
  );
}
