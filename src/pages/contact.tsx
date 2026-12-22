import { CallbackForm } from "@/components/callback-form";
import { CallButton, Hours, PageIntro } from "@/components/layout";
import { GlowCard } from "@/components/ui/spotlight-card";
import { faq } from "@/content";
import { directionsUrl, site } from "@/site";

export function ContactPage() {
  const card = "p-5 sm:p-6 lg:p-8";
  return (
    <>
      <PageIntro title="Termin vereinbaren in" accent="1040 Wien">
        Am schnellsten geht es am Telefon. Sie können auch um einen Rückruf bitten.
      </PageIntro>

      <div className="page grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:px-10">
        <div className="grid grid-cols-1 gap-5">
          <GlowCard className={card}>
            <h2 className="text-xl font-semibold">Telefon</h2>
            <p className="mt-2 text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold">{site.phone}</p>
            <CallButton className="mt-6" />
          </GlowCard>
          <GlowCard className={card}>
            <h2 className="text-xl font-semibold">Öffnungszeiten</h2>
            <Hours className="mt-3 text-lg" />
            <p className="mt-3 text-muted">Termine nach telefonischer Vereinbarung.</p>
          </GlowCard>
          <GlowCard className={card}>
            <h2 className="text-xl font-semibold">Adresse</h2>
            <address className="mt-3 text-lg not-italic">
              {site.street}
              <br />
              {site.postalCode} {site.city}
              <br />
              <a href={directionsUrl} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center">
                Route in Google Maps
              </a>
              <br />
              <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center">
                {site.email}
              </a>
            </address>
          </GlowCard>
        </div>
        <GlowCard className={card}>
          <h2 className="mb-6 text-2xl">Rückruf anfragen</h2>
          <CallbackForm />
        </GlowCard>
      </div>

      <section aria-labelledby="fragen" className="page py-16 lg:px-10 lg:py-32">
        <h2 id="fragen" className="text-h2">
          Häufige <span className="accent text-teal">Fragen</span>
        </h2>
        <dl className="mt-8 grid gap-x-16 md:grid-cols-2 lg:mt-12">
          {faq.map(({ q, a }) => (
            <div key={q} className="border-t border-ink/30 py-6">
              <dt className="text-xl font-semibold">{q}</dt>
              <dd className="mt-2">{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
