import { useId } from "react";

/** Google Maps pin, redrawn from the supplied logo. */
export function MapsPin({ className }: { className?: string }) {
  // The page holds a phone and a desktop copy; a shared id would point at the hidden one.
  const id = useId();
  return (
    <svg viewBox="378 0 543 780" aria-hidden="true" className={className}>
      <clipPath id={id}>
        <path
          clipRule="evenodd"
          d="M649 0C499 0 378 122 378 273c0 46 10 91 26 128 30 67 78 117 123 176 28 36 58 83 70 110 28 63 23 92 52 92s24-29 52-92c45-101 149-187 194-286 16-38 26-83 26-128C921 122 799 0 649 0zm0 168a104 104 0 1 1 0 208 104 104 0 0 1 0-208z"
        />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <path fill="#34A853" d="M378 0h543v780H378z" />
        <path fill="#FBBC04" d="M890 147 527 577 378 780V0h543z" />
        <path fill="#4285F4" d="M890 147 733 333 569 205 731 12 921 0z" />
        <path fill="#1A73E8" d="M731 12 569 205 441 97 378 0h353z" />
        <path fill="#EA4335" d="M569 205 404 401h-26V44l63 53z" />
      </g>
    </svg>
  );
}
