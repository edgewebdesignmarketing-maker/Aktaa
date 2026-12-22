import { PageIntro } from "@/components/layout";
import { CtaLink } from "@/components/ui/cta";
import { GlowCard } from "@/components/ui/spotlight-card";
import { serviceGroups } from "@/content";
import { cn } from "@/lib/utils";

export function ServicesPage() {
  return (
    <>
      <PageIntro title="Leistungen von Mundhygiene bis" accent="Zahnersatz">
        Das behandelt die Ordination in der Wiedner Hauptstraße 64, für alle Kassen und privat. Was in Ihrem Fall sinnvoll
        ist, klärt eine Untersuchung.
      </PageIntro>
      <div className="page grid grid-cols-1 gap-12 pb-16 lg:gap-24 lg:px-10 lg:pb-32">
        {serviceGroups.map((group) => (
          <section key={group.title} aria-label={group.title}>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)]">{group.title}</h2>
            <div className={cn("mt-5 grid grid-cols-1 gap-3 sm:gap-5 lg:mt-8", group.services.length % 3 ? "lg:grid-cols-2" : "lg:grid-cols-3")}>
              {group.services.map(({ id, title, text }) => (
                <GlowCard key={id} id={id} className="scroll-mt-5 p-5 sm:p-6 target:border-coral lg:p-8">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-3">{text}</p>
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
