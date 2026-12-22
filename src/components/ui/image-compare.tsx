import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Picture = { src: string; alt: string };

/** Before and after in one frame. A range input on top makes it work by mouse, touch and keyboard. */
export function ImageCompare({ before, after, label }: { before: Picture; after: Picture; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [position, setPosition] = useState(50);

  // Sweeps once when it comes into view, to show that the line can be moved.
  useEffect(() => {
    if (!inView || reduce || touched.current) return;
    const sweep = animate(50, [50, 82, 22, 50], {
      duration: 2.6,
      ease: "easeInOut",
      onUpdate: (value) => (touched.current ? sweep.stop() : setPosition(value)),
    });
    return () => sweep.stop();
  }, [inView, reduce]);

  const image = "absolute inset-0 size-full object-cover";
  const tag = "absolute bottom-4 rounded-full bg-cream px-4 py-1 text-sm font-semibold text-ink";
  return (
    <div ref={ref} className="compare relative aspect-[4/3] overflow-hidden rounded bg-line">
      <img src={after.src} alt={after.alt} width={1200} height={900} loading="lazy" className={image} />
      <img
        src={before.src}
        alt={before.alt}
        width={1200}
        height={900}
        loading="lazy"
        className={image}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <span className={`${tag} left-4`}>Vorher</span>
      <span className={`${tag} right-4`}>Nachher</span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(position)}
        onPointerDown={() => (touched.current = true)}
        onChange={(event) => {
          touched.current = true;
          setPosition(Number(event.target.value));
        }}
        aria-label={label}
        aria-valuetext={`${Math.round(position)} Prozent vorher`}
        className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <span
        aria-hidden="true"
        className="compare-line pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-cream"
        style={{ left: `${position}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-14 -translate-1/2 items-center justify-center rounded-full bg-cream text-ink">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m9 6-6 6 6 6m6-12 6 6-6 6" />
          </svg>
        </span>
      </span>
    </div>
  );
}
