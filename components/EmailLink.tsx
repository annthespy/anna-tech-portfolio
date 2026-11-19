"use client";

import { useEmail } from "./use-email";

interface Props {
  className?: string;
  /** Default body for the case when JS hasn't loaded. */
  children?: React.ReactNode;
}

export default function EmailLink({ className, children }: Props) {
  const { addr, href } = useEmail();
  return (
    <a href={href} className={className}>
      {children ?? addr}
    </a>
  );
}

export function EmailText() {
  const { addr } = useEmail();
  return <>{addr}</>;
}
