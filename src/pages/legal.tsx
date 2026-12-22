import type { ReactNode } from "react";
import { PageIntro } from "@/components/layout";
import { site } from "@/site";

function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="page pb-16 lg:px-10 lg:pb-32">
      <div className="max-w-[42em] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:tracking-normal [&_p+p]:mt-3">
        {children}
      </div>
    </div>
  );
}

const address = (
  <p>
    {site.name}
    <br />
    {site.street}
    <br />
    {site.postalCode} {site.city}
    <br />
    Telefon: <a href={site.phoneHref}>{site.phone}</a>
    <br />
    E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
  </p>
);

/** The parts in square brackets have to come from the practice before launch. */
export function ImprintPage() {
  return (
    <>
      <PageIntro title="Impressum" accent="" />
      <Prose>
        <p>Informationen nach § 5 E-Commerce-Gesetz und Offenlegung nach § 25 Mediengesetz</p>
        <h2>Diensteanbieter und Medieninhaber</h2>
        {address}
        <h2>Beruf und Kammer</h2>
        <p>Berufsbezeichnung: [Berufsbezeichnung und Verleihungsstaat]</p>
        <p>Kammer: [zuständige Kammer]</p>
        <p>
          Berufsrecht: Zahnärztegesetz, abrufbar unter{" "}
          <a href="https://www.ris.bka.gv.at" target="_blank" rel="noreferrer">
            ris.bka.gv.at
          </a>
        </p>
        <p>UID-Nummer: [UID-Nummer, falls vorhanden]</p>
        <h2>Inhalt der Website</h2>
        <p>
          Diese Website informiert über die Leistungen der Ordination. Die Texte ersetzen keine Untersuchung und keine
          zahnärztliche Beratung.
        </p>
      </Prose>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <PageIntro title="Datenschutz" accent="" />
      <Prose>
        <h2>Verantwortlich</h2>
        {address}
        <h2>Aufruf der Website</h2>
        <p>
          Die Website wird bei Vercel Inc. (USA) gehostet. Beim Aufruf verarbeitet Vercel technisch notwendige Daten wie
          IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp, damit die Seite ausgeliefert werden kann und sicher
          bleibt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
        </p>
        <h2>Keine Cookies, keine Statistik</h2>
        <p>
          Diese Website setzt keine Cookies und verwendet keine Analyse- oder Werbedienste. Schriften und Bilder werden mit
          der Website selbst ausgeliefert.
        </p>
        <h2>Rückruf-Formular und E-Mail</h2>
        <p>
          Das Formular überträgt nichts an die Website. Es öffnet Ihr eigenes E-Mail-Programm mit einer vorbereiteten
          Nachricht. Wenn Sie diese absenden, verarbeitet die Ordination Ihre Angaben, um Sie zurückzurufen (Art. 6 Abs. 1
          lit. b und Art. 9 Abs. 2 lit. h DSGVO).
        </p>
        <p>Speicherdauer: [Speicherdauer für Anfragen]</p>
        <h2>Links zu Google</h2>
        <p>
          Die Links zu Google Maps führen auf Seiten von Google. Daten gehen erst dann an Google, wenn Sie einen solchen
          Link anklicken.
        </p>
        <h2>Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und
          Widerspruch. Wenden Sie sich dafür an die Ordination.
        </p>
        <p>
          Beschwerden können Sie bei der Österreichischen Datenschutzbehörde einbringen:{" "}
          <a href="https://www.dsb.gv.at" target="_blank" rel="noreferrer">
            dsb.gv.at
          </a>
        </p>
      </Prose>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageIntro title="Diese Seite gibt es" accent="nicht">
        Vielleicht hat sich die Adresse geändert. Auf der{" "}
        <a href="/" className="link">
          Startseite
        </a>{" "}
        finden Sie alles zur Ordination.
      </PageIntro>
    </>
  );
}
