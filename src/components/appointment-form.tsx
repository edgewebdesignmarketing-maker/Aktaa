import { type FormEvent, useState } from "react";
import { Arrow } from "@/components/arrow";
import { site } from "@/site";

/** Demo form: it validates, but nothing is sent or stored. Connect it before launch. */
export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-4 rounded bg-panel p-6 md:p-8">
      <h2 className="text-2xl">Termin anfragen</h2>
      <label className="grid gap-2">
        Name
        <input className="field" name="name" autoComplete="name" required />
      </label>
      <label className="grid gap-2">
        Telefon
        <input className="field" name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label className="grid gap-2">
        Wunschtag
        <input className="field" name="date" type="date" />
      </label>
      <label className="grid gap-2">
        Nachricht
        <textarea className="field" name="message" rows={3} />
      </label>
      <button type="submit" className="cta mt-2 w-full">
        <span>Termin anfragen</span>
        <Arrow />
      </button>
      <p role="status" className={submitted ? "" : "sr-only"}>
        {submitted && (
          <>
            Demo: Ihre Anfrage wurde nicht gesendet. Bitte rufen Sie an:{" "}
            <a href={site.phoneHref} className="font-semibold whitespace-nowrap underline underline-offset-4">
              {site.phone}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
