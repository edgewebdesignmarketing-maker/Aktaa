import { type ReactNode, useRef } from "react";
import { Logo } from "@/components/logo";
import { nav } from "@/content";
import { cn } from "@/lib/utils";
import { directionsUrl, site } from "@/site";

export function CallButton({ className }: { className?: string }) {
  return (
    <a href={site.phoneHref} aria-label={`Anrufen: ${site.phone}`} className={cn("btn-call", className)}>
      Anrufen
    </a>
  );
}

export function LogoLink() {
  return (
    <a href="/" aria-label={`${site.name}, Startseite`} className="rounded">
      <Logo />
    </a>
  );
}

export function Menu({ path }: { path: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  const round =
    "flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink/30 transition-colors hover:border-ink hover:bg-white";

  return (
    <>
      <button type="button" aria-label="Menü öffnen" onClick={() => dialog.current?.showModal()} className={round}>
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label="Menü"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="menu m-3 ml-auto w-[min(520px,calc(100vw-24px))] max-w-none rounded bg-cream text-ink"
      >
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" aria-label="Menü schließen" onClick={close} className={round}>
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 5l14 14M19 5 5 19" />
              </svg>
            </button>
          </div>
          <nav aria-label="Hauptmenü" className="mt-8">
            {nav.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                aria-current={href === path ? "page" : undefined}
                className="block border-t border-line py-4 text-2xl font-semibold transition-colors hover:text-teal aria-[current=page]:text-teal"
              >
                {label}
              </a>
            ))}
          </nav>
          <CallButton className="mt-4 w-full" />
        </div>
      </dialog>
    </>
  );
}

function Footer() {
  return (
    <footer className="on-dark bg-ink pb-20 text-white lg:pb-0">
      <div className="page py-12 lg:px-10 lg:py-24">
        <a href="/kontakt" className="footer-cta block py-2 text-[clamp(2.375rem,9.4vw,9rem)] leading-[1.05] font-semibold tracking-[-0.045em] whitespace-nowrap">
          Termin <span className="accent">vereinbaren</span>
        </a>
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:mt-24 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo onDark />
            <a href={site.phoneHref} className="link mt-6 inline-flex min-h-14 items-center text-2xl font-semibold">
              {site.phone}
            </a>
          </div>
          <div>
            <p className="text-xl font-semibold">Ordination</p>
            <address className="mt-4 not-italic">
              {site.street}
              <br />
              {site.postalCode} {site.city}
              <br />
              <a href={directionsUrl} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center">
                Route in Google Maps
              </a>
            </address>
            <Hours className="mt-4" />
          </div>
          <nav aria-label="Fußzeile">
            <p className="text-xl font-semibold">Seiten</p>
            <ul className="mt-2 grid grid-cols-2 lg:grid-cols-1">
              {nav.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 items-center underline-offset-6 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 lg:mt-16 border-t border-white/25 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>{site.name}</p>
          <p className="flex gap-6">
            {[
              ["/impressum", "Impressum"],
              ["/datenschutz", "Datenschutz"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center underline-offset-6 hover:underline">
                {label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Hours({ className }: { className?: string }) {
  return (
    <dl className={className}>
      {site.hours.map(({ days, time }) => (
        <div key={days} className="flex flex-wrap justify-between gap-x-6">
          <dt>{days}</dt>
          <dd>{time}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PageHeader({ path }: { path: string }) {
  return (
    <header className="page flex items-center justify-between gap-4 py-5 lg:px-10">
      <LogoLink />
      <nav aria-label="Hauptmenü" className="hidden gap-8 lg:flex">
        {nav.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            aria-current={href === path ? "page" : undefined}
            className="inline-flex min-h-11 items-center font-semibold decoration-coral decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
          >
            {label}
          </a>
        ))}
      </nav>
      <CallButton className="hidden lg:inline-flex" />
      <div className="lg:hidden">
        <Menu path={path} />
      </div>
    </header>
  );
}

/** Title block that opens every page except the home page. */
export function PageIntro({ title, accent, children }: { title: string; accent: string; children?: ReactNode }) {
  return (
    <div className="page pt-8 pb-12 lg:px-10 lg:pt-16 lg:pb-16">
      <h1 className="text-[clamp(2.75rem,6vw,5.25rem)] text-balance">
        {title} <span className="accent text-teal">{accent}</span>
      </h1>
      {children && <p className="mt-6 max-w-[38em] text-lg text-pretty lg:text-xl lg:leading-normal">{children}</p>}
    </div>
  );
}

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  return (
    <>
      {path !== "/" && <PageHeader path={path} />}
      <main>{children}</main>
      <Footer />
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-cream p-2 pb-[max(8px,env(safe-area-inset-bottom))] lg:hidden">
        <CallButton className="w-full" />
      </div>
    </>
  );
}
