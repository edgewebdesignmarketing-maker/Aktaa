import type { ComponentType } from "react";
import { Layout } from "@/components/layout";
import { ContactPage } from "@/pages/contact";
import { Home } from "@/pages/home";
import { ImprintPage, NotFoundPage, PrivacyPage } from "@/pages/legal";
import { PracticePage } from "@/pages/practice";
import { ServicesPage } from "@/pages/services";

type Page = { title: string; description: string; component: ComponentType };

export const pages: Record<string, Page> = {
  "/": {
    title: "Zahnarzt 1040 Wien | Dr. Ghazwan Aktaa",
    description:
      "Zahnarzt in Wien Wieden: Mundhygiene, Wurzelbehandlung, Zahnersatz, Zahnspangen. Alle Kassen und privat. Jetzt anrufen: 01 5866292.",
    component: Home,
  },
  "/leistungen": {
    title: "Zahnbehandlungen 1040 Wien | Dr. Ghazwan Aktaa",
    description:
      "Mundhygiene, Wurzelbehandlung, Kronen, Zahnersatz, Zahnspangen und Bleaching in 1040 Wien. Termin vereinbaren: 01 5866292.",
    component: ServicesPage,
  },
  "/ordination": {
    title: "Zahnarztordination Wien Wieden | Dr. Ghazwan Aktaa",
    description:
      "Die Zahnarztordination von Dr. Ghazwan Aktaa in der Wiedner Hauptstraße 64, 1040 Wien. Alle Kassen und privat. Jetzt anrufen: 01 5866292.",
    component: PracticePage,
  },
  "/kontakt": {
    title: "Termin Zahnarzt 1040 Wien | Dr. Ghazwan Aktaa",
    description:
      "Zahnarzttermin in 1040 Wien: Mo bis Fr 9 bis 18 Uhr, Sa 10 bis 12 Uhr, Wiedner Hauptstraße 64. Jetzt anrufen: 01 5866292.",
    component: ContactPage,
  },
  "/impressum": {
    title: "Impressum | Dr. Ghazwan Aktaa",
    description: "Impressum der Ordination Dr. Ghazwan Aktaa, 1040 Wien.",
    component: ImprintPage,
  },
  "/datenschutz": {
    title: "Datenschutz | Dr. Ghazwan Aktaa",
    description: "Datenschutzerklärung der Ordination Dr. Ghazwan Aktaa, 1040 Wien.",
    component: PrivacyPage,
  },
};

const notFound: Page = {
  title: "Seite nicht gefunden | Dr. Ghazwan Aktaa",
  description: "Diese Seite gibt es nicht.",
  component: NotFoundPage,
};

export const getPage = (path: string) => pages[path] ?? notFound;

export default function App({ path }: { path: string }) {
  const { component: Component } = getPage(path);
  return (
    <Layout path={path}>
      <Component />
    </Layout>
  );
}
