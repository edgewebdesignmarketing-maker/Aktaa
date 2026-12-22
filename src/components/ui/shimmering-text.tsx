"use client";

/**
 * Based on PrequelUI Animate (MIT), https://prequeluianimate.terravidhal.me
 *
 * Changed for use in a headline: words never break in the middle, `minOpacity`
 * keeps the text readable throughout, `rest` sets the pause between sweeps, and
 * the text is not a live region. `wordClassName` styles single words.
 */

import { motion, useInView, useReducedMotion } from "motion/react";
import * as React from "react";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

function useHydratedReducedMotion() {
  const reduce = useReducedMotion() ?? false;
  const mounted = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return mounted ? reduce : false;
}

export type ShimmeringTextProps = Omit<React.ComponentProps<"span">, "children"> & {
  text: string;
  /** Seconds one character takes to dip and return. @default 1.4 */
  duration?: number;
  /** Seconds between two neighbouring characters. @default 0.045 */
  stagger?: number;
  /** Seconds of stillness between sweeps. @default 0 */
  rest?: number;
  /** Lowest opacity during the sweep. @default 0.32 */
  minOpacity?: number;
  /** Lift each character slightly. @default true */
  wave?: boolean;
  paused?: boolean;
  /** Extra classes per word, for example to accent part of a headline. */
  wordClassName?: (index: number) => string | undefined;
};

export function ShimmeringText({
  text,
  duration = 1.4,
  stagger = 0.045,
  rest = 0,
  minOpacity = 0.32,
  wave = true,
  paused = false,
  wordClassName,
  className,
  ...props
}: ShimmeringTextProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const reduce = useHydratedReducedMotion();
  const playing = inView && !reduce && !paused;
  const words = React.useMemo(() => text.split(" ").map((word) => Array.from(word)), [text]);
  const repeatDelay = text.length * stagger + rest;

  let index = 0;

  return (
    <span ref={ref} data-slot="shimmering-text" className={cn("relative", className)} {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((chars, w) => (
          <React.Fragment key={w}>
            {w > 0 && " "}
            <span className={cn("inline-block whitespace-nowrap", wordClassName?.(w))}>
              {chars.map((char, c) => {
                const delay = index++ * stagger;
                return (
                  <motion.span
                    key={c}
                    className="inline-block"
                    initial={false}
                    animate={
                      playing
                        ? { opacity: [1, minOpacity, 1], ...(wave && { y: [0, -4, 0] }) }
                        : { opacity: 1, y: 0 }
                    }
                    transition={
                      playing
                        ? { duration, delay, repeat: Infinity, repeatDelay, ease: "easeInOut" }
                        : { duration: 0 }
                    }
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          </React.Fragment>
        ))}
      </span>
    </span>
  );
}

export default ShimmeringText;
