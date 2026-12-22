import { GlowCard } from "@/components/ui/spotlight-card";
import { profileUrl, site } from "@/site";

const STAR = "M10 1.500l2.630 5.330 5.880.850-4.250 4.150 1 5.850L10 14.920l-5.260 2.760 1-5.850L1.490 7.680l5.880-.850z";

function Stars({ value }: { value: number }) {
  return (
    <svg viewBox="0 0 100 20" width="110" height="22" aria-hidden="true">
      <defs>
        <clipPath id="stars-filled">
          <rect width={value * 20} height="20" />
        </clipPath>
      </defs>
      {["fill-line", "fill-star"].map((fill) => (
        <g key={fill} className={fill} clipPath={fill === "fill-star" ? "url(#stars-filled)" : undefined}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={STAR} transform={`translate(${i * 20})`} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z" />
      <path fill="#4285F4" d="M46.980 24.550c0-1.570-.150-3.090-.380-4.550H24v9.020h12.940c-.580 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z" />
      <path fill="#FBBC05" d="M10.530 28.590c-.480-1.450-.760-2.990-.760-4.590s.270-3.140.760-4.590l-7.980-6.190C.920 16.460 0 20.120 0 24c0 3.880.920 7.540 2.560 10.780l7.970-6.190z" />
      <path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z" />
    </svg>
  );
}

export function GoogleRating() {
  const value = site.rating.value.toLocaleString("de-AT", { minimumFractionDigits: 1 });

  return (
    <GlowCard>
      <a
        href={profileUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${value} von 5 Sternen, über ${site.rating.count} Google-Rezensionen ansehen`}
        className="grid grid-cols-[1fr_1.4fr_1.4fr] divide-x divide-line rounded py-4 text-center"
      >
        <span className="flex items-center justify-center">
          <GoogleLogo />
        </span>
        <span className="flex flex-col items-center gap-1">
          <span className="text-2xl leading-none font-semibold">{value}</span>
          <Stars value={site.rating.value} />
        </span>
        <span className="flex flex-col items-center gap-1">
          <span className="text-2xl leading-none font-semibold">+{site.rating.count}</span>
          <span className="text-sm leading-[22px] text-muted">Rezensionen</span>
        </span>
      </a>
    </GlowCard>
  );
}
