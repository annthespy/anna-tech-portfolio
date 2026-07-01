"use client";

import { FormEvent, useState } from "react";
import EmailLink from "./EmailLink";

const inputBase =
  "w-full bg-transparent border-0 border-b border-edge-3 py-3 text-[19px] text-text outline-none transition-colors duration-300 focus:border-accent font-sans";

const labelBase =
  "block mb-[10px] font-mono text-[11px] uppercase tracking-[0.12em] text-muted-3";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const addr = "makagonova.ann" + "@" + "gmail.com";
    const subject = encodeURIComponent(
      "Portfolio inquiry" + (name ? " — " + name : "")
    );
    const body = encodeURIComponent(
      msg + "\n\n— " + name + (email ? " (" + email + ")" : "")
    );
    window.location.href =
      "mailto:" + addr + "?subject=" + subject + "&body=" + body;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="animate-pop rounded-[14px] border border-edge-2 bg-bg-3 p-[clamp(28px,4vw,44px)]">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-full text-[22px] text-text"
          style={{
            background: "linear-gradient(135deg, #ff3b6b, #b15bff)",
          }}
        >
          ✓
        </div>
        <h3
          className="m-0 mt-[22px] font-semibold leading-[1.1] tracking-[-0.03em]"
          style={{ fontSize: "clamp(26px,3.4vw,38px)" }}
        >
          Your email client should be opening.
        </h3>
        <p className="mt-[14px] text-[16px] leading-[1.6] text-muted">
          If it didn&apos;t, email me directly at{" "}
          <EmailLink className="border-b border-accent text-text no-underline" />{" "}
          — I read everything and reply within a day or two.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-[26px] cursor-pointer rounded-full border border-edge-3 bg-transparent px-5 py-[13px] font-mono text-[12px] uppercase tracking-[0.08em] text-text transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          Send another ↺
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[30px]">
      <label className="block">
        <span className={labelBase}>Your name</span>
        <input
          type="text"
          required
          placeholder="Jane Recruiter"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputBase}
        />
      </label>
      <label className="block">
        <span className={labelBase}>Your email</span>
        <input
          type="email"
          required
          placeholder="jane@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputBase}
        />
      </label>
      <label className="block">
        <span className={labelBase}>Message</span>
        <textarea
          required
          rows={4}
          placeholder="Tell me a little about the role or project…"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className={inputBase + " resize-y leading-[1.5]"}
        />
      </label>
      <button
        type="submit"
        className="inline-flex cursor-pointer items-center gap-[11px] self-start rounded-full bg-accent px-[26px] py-[16px] font-mono text-[12px] uppercase tracking-[0.08em] text-text transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(255,59,107,0.6)]"
      >
        Send message <span className="text-[15px]">→</span>
      </button>
    </form>
  );
}
