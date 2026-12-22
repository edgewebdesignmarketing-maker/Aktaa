import { MapsPin } from "@/components/maps-pin";
import { GoogleRating } from "@/components/google-rating";
import { CallButton, Hours, LogoLink, Menu } from "@/components/layout";
import { ServiceCard } from "@/components/service-card";
import { CtaLink } from "@/components/ui/cta";
import { ShimmeringText } from "@/components/ui/shimmering-text";
import { GlowCard } from "@/components/ui/spotlight-card";
import { services } from "@/content";
import { directionsUrl, site } from "@/site";

/** Below lg the column wrappers dissolve, so photo and button can sit right under the headline. */
function Hero() {
  return (
    <div className="page flex flex-col gap-5 py-4 sm:py-5 lg:grid lg:min-h-svh lg:grid-cols-2">
      <div className="contents lg:flex lg:flex-col lg:gap-6 lg:pl-5">
        <header className="flex items-center justify-between gap-4">
          <LogoLink />
          <Menu path="/" />
        </header>

        <div className="contents text-center lg:flex lg:flex-1 lg:flex-col lg:items-center lg:justify-center lg:py-2">
          <h1 className="self-center text-h1 lg:text-h1-split">
            <ShimmeringText
              text={site.h1}
              minOpacity={0.55}
              rest={4}
              className="block max-w-[6.6em]"
              wordClassName={(i) => (i > 1 ? "accent text-teal" : undefined)}
            />
          </h1>
          <p className="order-3 max-w-[30em] self-center text-base text-balance sm:text-lg lg:order-none lg:mt-6">
            Ihre Zahnarztordination im 4. Bezirk für Mundhygiene, Wurzelbehandlung, Zahnersatz, Zahnspangen und
            Bleaching. Alle Kassen und privat, auch am Samstag.
          </p>
          <CtaLink href="/kontakt" className="order-2 self-center lg:order-none lg:mt-8">
            Termin vereinbaren
          </CtaLink>
        </div>

        <div className="order-4 lg:order-none">
          <GoogleRating />
        </div>
      </div>

      <div className="contents lg:flex lg:flex-col lg:gap-5">
        <div className="relative order-1 h-[min(38svh,60vw)] min-h-[180px] overflow-hidden rounded lg:order-none lg:h-auto lg:min-h-[460px] lg:flex-1">
          <img
            src="/images/wartezimmer.webp"
            width={765}
            height={900}
            fetchPriority="high"
            alt="Wartezimmer der Ordination mit Sesseln am Fenster, Wasserspender und Pflanzen"
            className="absolute inset-0 size-full object-cover object-[50%_25%] lg:object-top"
          />
          <div className="rise absolute bottom-0 left-1/2 aspect-[550/427] h-[82%] -translate-x-1/2 lg:h-[52%] xl:-left-[3%] xl:h-[47%] xl:translate-x-0">
            <img
              src="/images/dr-ghazwan-aktaa.webp"
              width={550}
              height={427}
              alt={`${site.doctor}, Zahnarzt in 1040 Wien`}
              className="block size-full drop-shadow-[0_0_5px_rgb(255_244_214/0.45)]"
            />
          </div>
          <CallButton className="absolute top-5 right-5 hidden lg:inline-flex" />
          <div className="absolute right-5 bottom-5 hidden xl:block">
            <AddressCard />
          </div>
        </div>
        <div className="order-5 lg:order-none xl:hidden">
          <AddressCard />
        </div>
      </div>
    </div>
  );
}

function AddressCard() {
  return (
    <GlowCard>
      <a href={directionsUrl} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 rounded px-5 py-4">
        <span>
          <span className="block leading-snug font-semibold min-[360px]:whitespace-nowrap">
            {site.street}
            <br />
            {site.postalCode} {site.city}
          </span>
          <span className="link mt-2 block w-fit">Route in Google Maps</span>
        </span>
        <MapsPin className="h-12 w-auto shrink-0" />
      </a>
    </GlowCard>
  );
}

function Services() {
  return (
    <section aria-labelledby="leistungen" className="page py-16 lg:px-10 lg:py-32">
      <h2 id="leistungen" className="max-w-[14em] text-h2 text-balance">
        Zahnbehandlungen in <span className="accent text-teal">1040 Wien</span>
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5 lg:mt-16 lg:grid-cols-3">
        {services
          .filter((service) => service.onHome)
          .map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
      </div>
      <CtaLink href="/leistungen" className="mt-8 lg:mt-12">
        Alle Leistungen
      </CtaLink>
    </section>
  );
}

function Visit() {
  const row = "border-t border-white/50 py-6";
  return (
    <section aria-labelledby="besuch" className="on-dark bg-teal text-white">
      <div className="page grid grid-cols-1 gap-12 py-5 lg:grid-cols-2 lg:gap-5">
        <div className="flex flex-col justify-center pt-12 lg:py-24 lg:pr-16 lg:pl-5">
          <h2 id="besuch" className="text-h2">
            Ihr Besuch in der <span className="accent">Ordination</span>
          </h2>
          <dl className="mt-8 lg:mt-12">
            <div className={row}>
              <dt className="text-xl font-semibold">Termin</dt>
              <dd className="mt-2 text-lg">Termine vergeben wir telefonisch unter {site.phone}.</dd>
            </div>
            <div className={row}>
              <dt className="text-xl font-semibold">Kassen</dt>
              <dd className="mt-2 text-lg">Wir behandeln Patientinnen und Patienten aller Kassen und auch privat.</dd>
            </div>
            <div className={row}>
              <dt className="text-xl font-semibold">Öffnungszeiten</dt>
              <dd className="mt-2 max-w-[24em] text-lg">
                <Hours />
              </dd>
            </div>
          </dl>
          <a href="/ordination" className="link inline-flex min-h-11 items-center self-start text-lg font-semibold">
            Ordination ansehen
          </a>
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

export function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Visit />
    </>
  );
}
