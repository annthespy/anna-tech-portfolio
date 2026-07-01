import Link from "next/link";

type NavKey = "home" | "work" | "about" | "contact" | "resume";

interface Props {
  /** Item to omit from the link list (typically the current page). */
  omit?: NavKey;
}

const items: { key: NavKey; href: string; label: string }[] = [
  { key: "home", href: "/", label: "Home" },
  { key: "work", href: "/work", label: "Work" },
  { key: "about", href: "/about", label: "About" },
  { key: "contact", href: "/contact", label: "Contact" },
  { key: "resume", href: "/resume", label: "Résumé" },
];

export default function CompactFooter({ omit }: Props) {
  return (
    <footer className="border-t border-line bg-bg-2 text-text">
      <div
        className="mx-auto max-w-[1280px] px-10"
        style={{
          paddingTop: "clamp(40px,5vw,56px)",
          paddingBottom: "clamp(28px,3vw,40px)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-center gap-[11px] text-[20px] font-semibold tracking-[-0.01em] text-text no-underline"
          >
            <span
              className="h-[9px] w-[9px] rounded-full bg-accent"
              style={{ boxShadow: "0 0 14px #ff3b6b" }}
            />
            Anna Makagonov
          </Link>
          <div className="flex flex-wrap gap-[26px] font-mono text-[12px] uppercase tracking-[0.1em]">
            {items
              .filter((i) => i.key !== omit)
              .map((i) => (
                <Link
                  key={i.key}
                  href={i.href}
                  className="text-muted-2 no-underline transition-colors duration-300 hover:text-accent"
                >
                  {i.label}
                </Link>
              ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line-3 pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-5">
          <span>© 2026 Anna Makagonov</span>
          <span>annthe.dev</span>
          <span>Jersey City, NJ</span>
        </div>
      </div>
    </footer>
  );
}
