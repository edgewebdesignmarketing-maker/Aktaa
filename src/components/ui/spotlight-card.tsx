import { type ComponentProps, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Card with a light that follows the pointer, also when the pointer is only near it.
 *
 * Based on the supplied GlowCard. Changed for this site: the light uses the brand
 * colour, the styles live once in styles.css (`glow`), and touch scrolling stays on.
 */
export function GlowCard({ className, ...props }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover)").matches) return;
    const syncPointer = (event: PointerEvent) => {
      const card = ref.current;
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", (event.clientX - box.left).toFixed(1));
      card.style.setProperty("--y", (event.clientY - box.top).toFixed(1));
    };
    document.addEventListener("pointermove", syncPointer, { passive: true });
    return () => document.removeEventListener("pointermove", syncPointer);
  }, []);

  return <div ref={ref} className={cn("glow", className)} {...props} />;
}
