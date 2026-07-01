"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="cursor-pointer rounded-full border-0 bg-accent px-[17px] py-[10px] font-mono text-[12px] uppercase tracking-[0.1em] text-text transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgba(255,59,107,0.7)]"
    >
      ↓ Save PDF
    </button>
  );
}
