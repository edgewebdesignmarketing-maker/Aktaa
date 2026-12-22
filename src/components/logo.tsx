import { cn } from "@/lib/utils";

/** The practice's logo, redrawn as a vector from the supplied 250px image. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg
        viewBox="0 0 56 66"
        width="56"
        height="66"
        aria-hidden="true"
        className={cn("h-[60px] w-auto shrink-0 text-ink", onDark ? "rounded-xl bg-logo p-1 fill-white" : "fill-logo")}
      >
        <path d="M31 19.300C27 18.400 23.500 13.800 19 10.300C14.500 6.800 9 6 6 10.500C3.300 14.500 3.700 20 4.600 26C5.500 32 8 37 10 42.500C12 48 14.500 53.500 17.200 57C19.500 59.800 22.600 59.500 24 56.500C25.100 54 25.300 50.500 26.800 48C28.800 49 30.300 53 33 55.500C36 58 40 57.500 43 53.500C46 49.300 47.300 44 47.700 38C45.800 43 43.300 47.500 40.300 49.800C37.800 51.700 35.300 50.500 33.500 47.500C31.500 44 30.500 38.800 27.700 38.800C24.500 38.800 24 43 22.900 46.300C22.200 48.600 21.700 51 20.700 52C18.500 50 16.500 45.500 14.800 41.500C13 37 11.800 32.500 10.600 28.500C9.300 24 9 19.500 9.900 16.500C11 13 13.300 12.900 16.200 14.300C20 16.200 23 21.500 27.500 23.500Z" />
        <path fill="currentColor" d="M25.500 24.800C31 25.800 34 18.500 38.500 15C42.500 12 45.300 15.500 45 24C44.800 32.500 42.500 40 38 48.300C44.500 42 49.500 32 50 22C50.300 12.500 46.500 6.800 41 8C34.500 9.500 32 20.500 25.500 24.800Z" />
        <text x="5" y="36.500" textLength="25" lengthAdjust="spacingAndGlyphs" fill="currentColor" className="text-[18px] font-bold">
          DR.
        </text>
      </svg>
      <span className="text-lg leading-[1.15] font-bold uppercase">
        <span className="sr-only">Dr. </span>
        Ghazwan
        <br />
        Aktaa
      </span>
    </span>
  );
}
