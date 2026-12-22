import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { GoogleRating } from "@/components/google-rating";
import { ShimmeringText } from "@/components/ui/shimmering-text";
import { cn } from "@/lib/utils";
import { directionsUrl, site } from "@/site";

const MeshBackground = lazy(() => import("@/components/ui/mesh-background"));

function Header() {
  return (
    <header className="border-b-4 border-brand bg-white">
      <div className="page flex min-h-16 items-center justify-between gap-4 md:min-h-20">
        <p className="font-display text-lg leading-tight font-semibold tracking-tight md:text-xl">
          <span className="block text-sm font-medium tracking-normal text-slate">Ordination</span>
          {site.doctor}
        </p>
        <a
          href={site.phoneHref}
          className="flex min-h-11 items-center text-base font-semibold whitespace-nowrap text-brand underline-offset-4 hover:text-brand-dark hover:underline md:text-xl"
        >
          {site.phone}
        </a>
      </div>
    </header>
  );
}

/** Mobile call bar. Appears once the call button in the hero has scrolled away. */
function CallBar({ watch }: { watch: React.RefObject<HTMLElement | null> }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!watch.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(watch.current);
    return () => observer.disconnect();
  }, [watch]);

  return (
    <div
      className={cn(
        "on-dark fixed inset-x-0 bottom-0 z-10 bg-mesh-1 p-2 pb-[max(8px,env(safe-area-inset-bottom))] transition-[translate,visibility] duration-200 motion-reduce:transition-none md:hidden",
        !visible && "invisible translate-y-full",
      )}
    >
      <a href={site.phoneHref} className="btn btn-solid w-full">
        Jetzt anrufen
      </a>
    </div>
  );
}

function Hero({ callRef }: { callRef: React.RefObject<HTMLAnchorElement | null> }) {
  // The shader needs WebGL, so it loads after the static page. Until then the plain hero colour shows.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="on-dark relative isolate flex flex-1 items-center overflow-hidden bg-mesh-2 text-white">
      <div className="absolute inset-0 -z-10">
        {mounted && (
          <Suspense fallback={null}>
            <MeshBackground />
          </Suspense>
        )}
      </div>

      <div className="page grid gap-x-6 gap-y-12 py-8 md:grid-cols-12 md:items-center md:py-16">
        <div className="md:col-span-7">
          <p className="text-base font-medium md:text-lg">
            {site.street}, {site.postalCode} {site.city}
          </p>
          <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl">
            <ShimmeringText text={site.h1.join(" ")} minOpacity={0.55} rest={4} className="block max-w-[7em]" />
          </h1>
          <p className="mt-6 max-w-[34em] text-lg text-pretty">
            Ob Kontrolle oder Zahnschmerzen: Rufen Sie an und vereinbaren Sie Ihren Termin direkt mit der
            Ordination {site.doctor}.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row md:flex-col lg:flex-row">
            <a ref={callRef} href={site.phoneHref} className="btn btn-solid">
              Anrufen: {site.phone}
            </a>
            <a href={directionsUrl} target="_blank" rel="noreferrer" className="btn btn-outline max-sm:hidden">
              Route planen
            </a>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[400px] overflow-hidden rounded md:col-span-5 md:mr-0 md:max-w-[clamp(280px,calc((100svh-300px)*0.8),440px)]">
          <img
            src="/images/dr-aktaa-ghazwan.webp"
            width={476}
            height={595}
            fetchPriority="high"
            alt={`Porträt von ${site.doctor}, Zahnarztordination in 1040 Wien`}
            className="block h-auto w-full"
          />
          <figcaption>
            <GoogleRating />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Contact() {
  const link = "inline-flex min-h-11 items-center text-brand underline decoration-line underline-offset-4 hover:text-brand-dark hover:decoration-brand";

  return (
    <section aria-labelledby="kontakt" className="page py-16 md:py-24">
      <h2 id="kontakt" className="text-2xl md:text-3xl">
        So erreichen Sie die Ordination
      </h2>
      <dl className="mt-8 grid gap-x-6 gap-y-8 md:mt-12 md:grid-cols-3">
        <div className="border-t border-ink pt-4">
          <dt className="text-slate">Adresse</dt>
          <dd className="mt-2 text-xl leading-snug font-medium">
            {site.street}
            <br />
            {site.postalCode} {site.city}
            <br />
            <a href={directionsUrl} target="_blank" rel="noreferrer" className={`${link} text-base`}>
              Route in Google Maps
            </a>
          </dd>
        </div>
        <div className="border-t border-ink pt-4">
          <dt className="text-slate">Termin per Telefon</dt>
          <dd className="text-xl leading-snug font-medium">
            <a href={site.phoneHref} className={link}>
              {site.phone}
            </a>
          </dd>
        </div>
        <div className="border-t border-ink pt-4">
          <dt className="text-slate">Öffnungszeiten</dt>
          <dd className="mt-2 text-xl leading-snug font-medium">{site.hours}</dd>
        </div>
      </dl>
    </section>
  );
}

export default function App() {
  const callRef = useRef<HTMLAnchorElement>(null);

  return (
    <>
      <div className="flex flex-col md:min-h-svh">
        <Header />
        <main className="flex flex-1 flex-col">
          <Hero callRef={callRef} />
        </main>
      </div>
      <Contact />
      <footer className="border-t border-line pb-24 md:pb-0">
        <div className="page flex flex-col gap-2 py-8 text-sm text-slate md:flex-row md:justify-between">
          <p>
            {site.name}, {site.street}, {site.postalCode} {site.city}
          </p>
          <p className="flex gap-4">
            <span>[Impressum]</span>
            <span>[Datenschutz]</span>
          </p>
        </div>
      </footer>
      <CallBar watch={callRef} />
    </>
  );
}
