import Image from "next/image";

interface Props {
  /** Optional image src. If omitted, a styled placeholder is rendered. */
  src?: string;
  alt?: string;
  placeholder?: string;
  /** e.g. "4/3", "4/5" */
  aspect?: string;
  className?: string;
}

/**
 * Dark-mode image placeholder/wrapper. Pass `src` to display an actual image.
 */
export default function ImageSlot({
  src,
  alt,
  placeholder = "Image",
  aspect = "4/3",
  className,
}: Props) {
  return (
    <div
      className={
        "overflow-hidden rounded-[12px] border border-edge-2 bg-bg-4 " +
        (className ?? "")
      }
    >
      <div className="relative block w-full" style={{ aspectRatio: aspect }}>
        {src ? (
          <Image
            src={src}
            alt={alt ?? placeholder}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted-5">
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
}
