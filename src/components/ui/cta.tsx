import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

export function CtaLink({ className, children, ...props }: ComponentProps<"a">) {
  return (
    <a className={cn("cta", className)} {...props}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

export function CtaButton({ className, children, ...props }: ComponentProps<"button">) {
  return (
    <button className={cn("cta", className)} {...props}>
      <span>{children}</span>
      <Arrow />
    </button>
  );
}
