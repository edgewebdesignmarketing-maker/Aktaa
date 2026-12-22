import { GoogleRating } from "@/components/google-rating";
import { Hours, PageIntro } from "@/components/layout";
import { CtaLink } from "@/components/ui/cta";
import { GlowCard } from "@/components/ui/spotlight-card";
import { site } from "@/site";

export function PracticePage() {
  return (
    <>
      <PageIntro title="Die Ordination in der" accent="Wiedner Hauptstraße">
        {site.doctor} behandelt im 4. Bezirk: von der Mundhygiene über Zahnspangen bis zu Kronen, Brücken und Prothesen.
      </PageIntro>

      <section aria-label={site.doctor} className="page grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="relative flex min-h-[340px] items-end justify-center overflow-hidden rounded bg-teal px-5 pt-12 lg:min-h-[560px]">
          <img
            src="/images/dr-ghazwan-aktaa.webp"
            width={550}
            height={427}
            alt={`Porträt von ${site.doctor}`}
            className="block h-auto w-full max-w-[580px]"
          />
        </div>
        <div className="flex flex-col justify-between gap-8 py-4 lg:px-10 lg:py-8">
          <div>
            <h2 className="text-h2">{site.doctor}</h2>
            <p className="mt-6 max-w-[34em] text-lg">
              In der Ordination werden Zähne kontrolliert, gereinigt, behandelt und ersetzt. Auch Zahnspangen bekommen Sie
              hier, abnehmbar oder festsitzend.
            </p>
            <p className="mt-4 max-w-[34em] text-lg">
              Behandelt werden Patientinnen und Patienten aller Kassen und auch privat. Termine gibt es nach telefonischer
              Vereinbarung.
            </p>
            <CtaLink href="/kontakt" className="mt-8">
              Termin vereinbaren
            </CtaLink>
          </div>
          <GoogleRating />
        </div>
      </section>

      <section aria-labelledby="raeume" className="page py-16 lg:py-32">
        <h2 id="raeume" className="text-h2 lg:px-5">
          Empfang und <span className="accent text-teal">Wartezimmer</span>
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16">
          <div className="unveil overflow-hidden rounded">
            <img
            src="/images/empfang.webp"
            width={625}
            height={750}
            loading="lazy"
            alt="Eingangsbereich mit Garderobe, Sesseln und Blick auf den Empfang"
            className="aspect-[5/6] size-full object-cover"
          />
          </div>
          <div className="unveil overflow-hidden rounded">
            <img
            src="/images/wartezimmer.webp"
            width={765}
            height={900}
            loading="lazy"
            alt="Wartezimmer mit Fensterplätzen, Wasserspender und Bildschirm"
            className="aspect-[5/6] size-full object-cover"
          />
          </div>
        </div>
        <GlowCard className="mt-5 grid grid-cols-1 gap-x-16 gap-y-4 p-5 sm:p-6 md:grid-cols-2 lg:p-8">
          <h3 className="text-xl font-semibold">Öffnungszeiten</h3>
          <Hours className="text-lg" />
        </GlowCard>
      </section>
    </>
  );
}
