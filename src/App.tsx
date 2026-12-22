import { AppointmentForm } from "@/components/appointment-form";
import { Arrow } from "@/components/arrow";
import { GoogleRating } from "@/components/google-rating";
import { ShimmeringText } from "@/components/ui/shimmering-text";
import { directionsUrl, site } from "@/site";

function Wordmark() {
  return (
    <p className="text-lg leading-tight font-semibold tracking-tight md:text-xl">
      <span className="block text-sm font-medium tracking-normal opacity-80">Ordination</span>
      {site.doctor}
    </p>
  );
}

function Hero() {
  return (
    <div className="page grid gap-8 py-5 lg:min-h-svh lg:grid-cols-2 lg:gap-5">
      <div className="flex flex-col gap-8 lg:pl-5">
        <header className="flex min-h-14 items-center justify-between gap-4">
          <Wordmark />
          <a
            href={site.phoneHref}
            className="flex min-h-11 items-center font-semibold whitespace-nowrap underline decoration-coral decoration-2 underline-offset-8 hover:decoration-ink lg:hidden"
          >
            {site.phone}
          </a>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center py-2 text-center">
          <h1 className="text-h1 lg:text-h1-split">
            <ShimmeringText
              text={site.h1}
              minOpacity={0.55}
              rest={4}
              className="block max-w-[6.6em]"
              wordClassName={(i) => (i > 1 ? "accent text-teal" : undefined)}
            />
          </h1>
          <p className="mt-6 max-w-[26em] text-lg text-balance xl:text-xl xl:leading-normal">
            Ob Kontrolle oder Zahnschmerzen: Ihren Termin vereinbaren Sie direkt mit der Ordination in der{" "}
            {site.street}.
          </p>
          <a href="#termin" className="cta mt-8">
            <span>Termin anfragen</span>
            <Arrow />
          </a>
        </div>

        <GoogleRating />
      </div>

      <div className="relative min-h-[480px] overflow-hidden rounded lg:min-h-0">
        <img
          src="/images/wartezimmer.webp"
          width={765}
          height={900}
          fetchPriority="high"
          alt="Wartezimmer der Ordination mit Sesseln am Fenster, Wasserspender und Pflanzen"
          className="absolute inset-0 size-full object-cover object-top"
        />
        <a
          href={site.phoneHref}
          className="absolute top-5 right-5 hidden min-h-14 items-center rounded-full bg-ink px-8 text-lg font-semibold text-white transition-colors hover:bg-panel lg:flex"
        >
          {site.phone}
        </a>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="group absolute right-5 bottom-5 left-5 rounded bg-cream p-6 sm:left-auto"
        >
          <span className="block text-xl leading-snug font-semibold">
            {site.street}
            <br />
            {site.postalCode} {site.city}
          </span>
          <span className="mt-2 block underline decoration-coral decoration-2 underline-offset-4 group-hover:decoration-ink">
            Route in Google Maps
          </span>
        </a>
      </div>
    </div>
  );
}

const visit = [
  { term: "Termin", text: `Rufen Sie an unter ${site.phone} oder schicken Sie eine Anfrage über das Formular.` },
  { term: "Wartezimmer", text: "Sie sitzen am Fenster, ein Wasserspender steht bereit." },
  { term: "Öffnungszeiten", text: site.hours },
];

function Visit() {
  return (
    <section aria-labelledby="besuch" className="on-dark bg-teal text-white">
      <div className="page grid gap-12 py-5 lg:grid-cols-2 lg:gap-5">
        <div className="flex flex-col justify-center pt-12 lg:py-24 lg:pr-16 lg:pl-5">
          <h2 id="besuch" className="text-h2">
            Ihr Besuch in der <span className="accent">Ordination</span>
          </h2>
          <dl className="mt-8 lg:mt-12">
            {visit.map(({ term, text }) => (
              <div key={term} className="border-t border-white/50 py-6">
                <dt className="text-xl font-semibold">{term}</dt>
                <dd className="mt-2 text-lg">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <img
          src="/images/empfang.webp"
          width={625}
          height={750}
          loading="lazy"
          alt="Eingangsbereich der Ordination mit Blick auf den Empfang"
          className="aspect-[5/6] size-full rounded object-cover"
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="termin" className="on-dark bg-ink pb-24 text-white lg:pb-0">
      <div className="page py-16 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_520px]">
          <div>
            <Wordmark />
            <p className="mt-8 max-w-[10em] text-h2 leading-[1.08] [word-spacing:0.08em] font-semibold tracking-[-0.035em]">
              Lieber gleich <span className="accent">anrufen?</span>
            </p>
            <a
              href={site.phoneHref}
              className="mt-6 inline-flex min-h-14 items-center text-2xl font-semibold underline decoration-coral decoration-2 underline-offset-8 hover:decoration-white"
            >
              {site.phone}
            </a>
            <address className="mt-8 text-lg not-italic">
              {site.street}
              <br />
              {site.postalCode} {site.city}
              <br />
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-coral decoration-2 underline-offset-4 hover:decoration-white"
              >
                Route in Google Maps
              </a>
            </address>
          </div>
          <AppointmentForm />
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-white/25 pt-8 text-sm sm:flex-row sm:justify-between">
          <p>{site.name}</p>
          <p className="flex gap-4">
            <span>[Impressum]</span>
            <span>[Datenschutz]</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Visit />
      </main>
      <Footer />
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-cream p-2 pb-[max(8px,env(safe-area-inset-bottom))] lg:hidden">
        <a
          href={site.phoneHref}
          className="flex min-h-14 items-center justify-center rounded-full bg-ink text-lg font-semibold text-white"
        >
          Jetzt anrufen
        </a>
      </div>
    </>
  );
}
