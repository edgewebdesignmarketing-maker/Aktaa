import { type FormEvent, useState } from "react";
import { CtaButton } from "@/components/ui/cta";
import { services } from "@/content";
import { site } from "@/site";

/** There is no server: the form fills in an email that the visitor sends from their own mail program. */
export function CallbackForm() {
  const [mailto, setMailto] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = ["Name", "Telefon", "Anliegen", "Am besten erreichbar"]
      .map((key) => `${key}: ${data.get(key) || "-"}`)
      .join("\r\n");
    const href = `mailto:${site.email}?subject=${encodeURIComponent("Bitte um Rückruf")}&body=${encodeURIComponent(body)}`;
    setMailto(href);
    window.location.href = href;
  }

  return (
    <form onSubmit={handleSubmit} method="post" className="grid grid-cols-1 gap-4">
      <label className="grid grid-cols-1 gap-2">
        Name
        <input className="field" name="Name" autoComplete="name" required />
      </label>
      <label className="grid grid-cols-1 gap-2">
        Telefon
        <input className="field" name="Telefon" type="tel" autoComplete="tel" required />
      </label>
      <label className="grid grid-cols-1 gap-2">
        Anliegen
        <select className="field" name="Anliegen" defaultValue="Kontrolle">
          <option>Kontrolle</option>
          <option>Zahnschmerzen</option>
          {services.map(({ id, title }) => (
            <option key={id}>{title}</option>
          ))}
          <option>Anderes</option>
        </select>
      </label>
      <label className="grid grid-cols-1 gap-2">
        Wann sind Sie am besten erreichbar?
        <input className="field" name="Am besten erreichbar" placeholder="z. B. vormittags" />
      </label>
      <CtaButton type="submit" className="mt-2 w-full">
        Rückruf anfragen
      </CtaButton>
      <p role="status" className="text-sm text-muted">
        {mailto ? (
          <>
            Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Erst wenn Sie sie dort absenden, kommt sie bei uns
            an. Nichts passiert?{" "}
            <a href={mailto} className="link text-ink">
              Noch einmal öffnen
            </a>{" "}
            oder anrufen: {site.phone}.
          </>
        ) : (
          "Der Knopf öffnet Ihr E-Mail-Programm mit der fertigen Nachricht."
        )}
      </p>
    </form>
  );
}
