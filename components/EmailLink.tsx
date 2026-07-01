"use client";

import { useEmail } from "./use-email";

interface Props {
  className?: string;
  style?: React.CSSProperties;
  /** Default body for the case when JS hasn't loaded. */
  children?: React.ReactNode;
}

export default function EmailLink({ className, style, children }: Props) {
  const { addr, href } = useEmail();
  return (
    <a href={href} className={className} style={style}>
      {children ?? addr}
    </a>
  );
}

export function EmailText() {
  const { addr } = useEmail();
  return <>{addr}</>;
}
