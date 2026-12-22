import { type CSSProperties, useState } from "react";
import { MapsPin } from "@/components/maps-pin";
import { GoogleRating } from "@/components/google-rating";
import { CallButton, Hours, LogoLink, Menu } from "@/components/layout";
import { Arrow, CtaLink } from "@/components/ui/cta";
import { ImageCompare } from "@/components/ui/image-compare";
import { ShimmeringText } from "@/components/ui/shimmering-text";
import { GlowCard } from "@/components/ui/spotlight-card";
import { comparisons, serviceGroups, services, visitSteps } from "@/content";
import { cn } from "@/lib/utils";
import { directionsUrl, profileUrl, site } from "@/site";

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

/** The sentence fills in word by word while it scrolls through the screen. */
function Statement() {
  const words =
    "Eine Ordination im 4. Bezirk für Ihre Zähne: von der ersten Kontrolle über die Zahnspange bis zur Brücke.".split(" ");
  return (
    <section aria-label="Über die Ordination" className="page py-24 lg:px-10 lg:py-48">
      <p className="statement max-w-[18em] text-statement leading-[1.12] font-semibold tracking-[-0.035em]">
        {words.map((word, i) => (
          <span key={i} style={{ "--at": i / words.length } as CSSProperties}>
            {word}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}

/** Full-screen panels that slide over each other on large screens. */
function Services() {
  return (
    <section aria-labelledby="leistungen" className="on-dark bg-ink text-white">
      <h2 id="leistungen" className="sr-only">
        Zahnbehandlungen in 1040 Wien
      </h2>
      {serviceGroups.map((group, i) => {
        const words = group.title.split(" ");
        return (
          <article key={group.title} className={cn("service-panel", i % 2 ? "bg-ink" : "bg-deep")}>
            <div className="overflow-hidden lg:absolute lg:inset-y-0 lg:left-0 lg:w-1/2">
              <img
                src={group.image}
                alt=""
                width={1024}
                height={1536}
                loading="lazy"
                className="drift aspect-[5/4] w-full object-cover object-[50%_12%] lg:aspect-auto lg:h-[116%] lg:object-center"
              />
            </div>
            <div className="page relative flex flex-col gap-8 py-10 lg:min-h-svh lg:justify-between lg:px-10 lg:py-16">
              <ul className="order-2 lg:order-none lg:ml-auto lg:w-[calc(50%-40px)]">
                {group.services.map((service) => (
                  <li key={service.id} className="reveal border-b border-white/25">
                    <a href={`/leistungen#${service.id}`} className="row-link flex min-h-16 items-center justify-between gap-6 py-4">
                      <span>
                        <span className="block text-xl font-semibold lg:text-2xl lg:tracking-[-0.03em]">{service.title}</span>
                        <span className="mt-1 block text-white/80">{service.short}</span>
                      </span>
                      <Arrow />
                    </a>
                  </li>
                ))}
              </ul>
              <h3 className="reveal text-giant leading-[1] font-semibold tracking-[-0.045em] text-balance">
                {words.slice(0, -1).join(" ")} <span className="accent">{words.at(-1)}</span>
              </h3>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function BeforeAfter() {
  const [active, setActive] = useState(0);
  const item = comparisons[active];
  return (
    <section aria-labelledby="vergleich" className="page py-24 lg:px-10 lg:py-48">
      <h2 id="vergleich" className="reveal text-giant leading-[1]">
        Vorher und <span className="accent text-teal">nachher</span>
      </h2>
      <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="reveal">
          <ImageCompare
            key={item.id}
            before={{ src: `/images/vergleich/${item.id}-vorher.webp`, alt: item.before }}
            after={{ src: `/images/vergleich/${item.id}-nachher.webp`, alt: item.after }}
            label={`${item.title}: Vorher und Nachher vergleichen`}
          />
        </div>
        <div>
          <div className="border-t border-ink/25">
            {comparisons.map(({ id, title, text }, i) => (
              <button
                key={id}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className="case block w-full cursor-pointer border-b border-ink/25 py-5 text-left lg:py-7"
              >
                <span className="block text-h2 leading-tight font-semibold tracking-[-0.035em]">{title}</span>
                <span className="case-text">
                  <span className="block overflow-hidden text-lg">{text}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Symbolbilder, mit KI erstellt. Sie zeigen keine Patientinnen oder Patienten der Ordination. Wie ein Ergebnis
            aussieht, ist bei jedem Menschen anders.
          </p>
        </div>
      </div>
    </section>
  );
}

/** The portrait stands in front of the headline. */
function Dentist() {
  return (
    <section aria-labelledby="zahnarzt" className="on-dark overflow-clip bg-teal text-white">
      <div className="page relative pt-20 lg:px-10 lg:pt-28">
        <h2 id="zahnarzt" className="slide-in text-center text-poster leading-[0.95] whitespace-nowrap">
          Ihr <span className="accent">Zahnarzt</span>
        </h2>
        <div className="relative -mt-[3vw] grid grid-cols-1 items-end gap-8 lg:-mt-[5vw] lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)_minmax(0,1fr)]">
          <p className="order-2 text-h2 leading-tight font-semibold tracking-[-0.035em] lg:order-none lg:pb-20">{site.doctor}</p>
          <img
            src="/images/dr-ghazwan-aktaa.webp"
            width={550}
            height={427}
            loading="lazy"
            alt={`Porträt von ${site.doctor}`}
            className="rise-in order-1 block h-auto w-full lg:order-none"
          />
          <div className="order-3 pb-16 lg:order-none lg:pb-20">
            <p className="text-lg">
              Kontrolle, Mundhygiene, Zahnspangen, Kronen und Prothesen, für alle Kassen und privat.
            </p>
            <a href="/ordination" className="link mt-4 inline-flex min-h-11 items-center text-lg font-semibold">
              Ordination ansehen
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Only figures that are on Google or on this site. */
function Figures() {
  const rating = site.rating.value.toLocaleString("de-AT", { minimumFractionDigits: 1 });
  const figures = [
    { value: rating, label: "von 5 Sternen auf Google", size: "lg:size-[340px]" },
    { value: `+${site.rating.count}`, label: "Google-Rezensionen", size: "lg:size-[400px] lg:translate-y-24" },
    { value: String(services.length), label: "Behandlungen", size: "lg:size-[300px]" },
  ];
  return (
    <section aria-labelledby="zahlen" className="on-dark relative overflow-clip bg-ink py-24 text-white lg:py-40">
      <svg viewBox="0 0 1000 1000" fill="none" aria-hidden="true" className="orbit absolute top-1/4 left-1/2 w-[max(900px,86vw)] -translate-x-1/2">
        <circle cx="500" cy="500" r="498" pathLength="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <div className="page relative lg:px-10">
        <h2 id="zahlen" className="reveal text-center text-giant leading-[1]">
          Die Ordination in <span className="accent">Zahlen</span>
        </h2>
        <dl className="mt-14 grid grid-cols-2 gap-3 sm:gap-6 lg:mt-20 lg:flex lg:items-center lg:justify-center lg:gap-0 lg:pb-24">
          {figures.map(({ value, label, size }, i) => (
            <div
              key={label}
              className={cn(
                "bubble flex aspect-square flex-col items-center justify-center rounded-full px-3 text-center lg:px-6 text-ink lg:aspect-auto",
                i === 1 ? "bg-coral-bright" : "bg-cream",
                i === 2 && "max-lg:col-span-2 max-lg:mx-auto max-lg:w-1/2",
                size,
              )}
              style={{ "--i": i } as CSSProperties}
            >
              <dt className="order-2 mt-2 max-w-[9em] text-sm leading-snug lg:max-w-none lg:text-base">{label}</dt>
              <dd className="text-giant leading-none font-semibold tracking-[-0.05em] tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <a href={profileUrl} target="_blank" rel="noreferrer" className="link mx-auto mt-10 flex min-h-11 w-fit items-center text-lg font-semibold">
          Rezensionen auf Google lesen
        </a>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section aria-labelledby="besuch" className="page grid grid-cols-1 gap-12 py-24 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-48">
      <div>
        <div className="lg:sticky lg:top-10">
          <div className="unveil overflow-hidden rounded">
            <img
              src="/images/empfang.webp"
              width={625}
              height={750}
              loading="lazy"
              alt="Eingangsbereich der Ordination mit Blick auf den Empfang"
              className="aspect-[5/6] w-full object-cover lg:aspect-auto lg:h-[calc(100svh-80px)]"
            />
          </div>
        </div>
      </div>
      <div>
        <h2 id="besuch" className="reveal text-giant leading-[1]">
          So läuft Ihr <span className="accent text-teal">Besuch</span> ab
        </h2>
        <ol className="mt-10 lg:mt-20">
          {visitSteps.map(({ title, text }, i) => (
            <li key={title} className="reveal grid grid-cols-[56px_minmax(0,1fr)] border-t border-ink/25 py-8 lg:grid-cols-[96px_minmax(0,1fr)] lg:py-12">
              <span aria-hidden="true" className="accent text-h2 leading-none text-teal">
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl leading-tight font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="mt-3 text-lg">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <GlowCard className="reveal p-6 lg:p-8">
          <h3 className="text-xl font-semibold">Öffnungszeiten</h3>
          <Hours className="mt-3 text-lg" />
        </GlowCard>
        <CtaLink href="/kontakt" className="mt-8">
          Termin vereinbaren
        </CtaLink>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Services />
      <BeforeAfter />
      <Dentist />
      <Figures />
      <Visit />
    </>
  );
}
