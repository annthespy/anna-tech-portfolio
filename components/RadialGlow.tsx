interface Props {
  /** Tailwind classes for absolute positioning of the blob */
  className?: string;
  width?: number | string;
  height?: number | string;
  /** Whether to animate the gentle glowpulse opacity loop. */
  pulse?: boolean;
  /** Slightly dimmer variant used in mid-page sections. */
  variant?: "hero" | "soft" | "purple-tl" | "purple-br";
}

const variants: Record<NonNullable<Props["variant"]>, string> = {
  hero:
    "radial-gradient(ellipse at center, rgba(255,59,107,0.28), rgba(120,40,220,0.13) 45%, transparent 70%)",
  soft:
    "radial-gradient(ellipse at center, rgba(255,59,107,0.22), rgba(120,40,220,0.10) 45%, transparent 70%)",
  "purple-tl":
    "radial-gradient(ellipse at center, rgba(177,91,255,0.16), transparent 70%)",
  "purple-br":
    "radial-gradient(ellipse at center, rgba(177,91,255,0.18), transparent 70%)",
};

/**
 * The pink-to-purple radial glow blob that sits behind every hero section
 * and a few mid-page sections.
 *
 * Pair with `position: relative` on the parent and `z-index: 1` on the
 * actual content so the glow stays behind.
 */
export default function RadialGlow({
  className,
  width,
  height,
  pulse,
  variant = "hero",
}: Props) {
  return (
    <div
      aria-hidden
      className={
        (className ?? "") + (pulse ? " animate-glowpulse" : "")
      }
      style={{
        position: "absolute",
        width,
        height,
        background: variants[variant],
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
