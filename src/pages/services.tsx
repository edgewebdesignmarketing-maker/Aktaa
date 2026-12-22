import { PageIntro } from "@/components/layout";
import { CtaLink } from "@/components/ui/cta";
import { GlowCard } from "@/components/ui/spotlight-card";
import { serviceGroups } from "@/content";

export function ServicesPage() {
  return (
    <>
      <PageIntro title="Leistungen von Mundhygiene bis" accent="Zahnersatz">
        Das behandelt die Ordination in der Wiedner Hauptstraße 64, für alle Kassen und privat. Was in Ihrem Fall sinnvoll
        ist, klärt eine Untersuchung.
      </PageIntro>
      <div className="page grid grid-cols-1 gap-12 pb-16 lg:gap-32 lg:px-10 lg:pb-32">
        {serviceGroups.map((group) => (
          <section key={group.title} aria-label={group.title} className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
            <div>
              <div className="on-dark relative overflow-hidden rounded bg-ink text-white lg:sticky lg:top-5">
                <img
                  src={group.image}
                  alt=""
                  width={1024}
                  height={1536}
                  loading="lazy"
                  className="aspect-[5/4] w-full object-cover object-[50%_20%] lg:aspect-auto lg:h-[calc(100svh-40px)]"
                />
                <h2 className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink to-transparent p-6 pt-24 text-h2 text-balance lg:p-10 lg:pt-40">
                  {group.title}
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 content-start gap-3 sm:gap-5">
              {group.services.map(({ id, title, text }) => (
                <GlowCard key={id} id={id} className="reveal-card scroll-mt-5 p-5 sm:p-6 target:border-coral lg:p-10">
                  <h3 className="text-xl font-semibold lg:text-2xl lg:tracking-[-0.03em]">{title}</h3>
                  <p className="mt-3 lg:text-lg">{text}</p>
                </GlowCard>
              ))}
            </div>
          </section>
        ))}
        <CtaLink href="/kontakt" className="justify-self-start">
          Termin vereinbaren
        </CtaLink>
      </div>
    </>
  );
}
