export const nav = [
  { href: "/", label: "Startseite" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/ordination", label: "Ordination" },
  { href: "/kontakt", label: "Kontakt" },
];

export type Service = { id: string; title: string; short: string; text: string; onHome?: boolean };

export const serviceGroups: { title: string; services: Service[] }[] = [
  {
    title: "Vorsorge",
    services: [
      {
        id: "mundhygiene",
        title: "Mundhygiene",
        short: "Zahnstein und Beläge entfernen, auch dort, wo die Zahnbürste nicht hinkommt.",
        text: "Bei der professionellen Zahnreinigung werden Zahnstein und Beläge entfernt, auch zwischen den Zähnen und am Zahnfleischrand. Danach werden die Zähne poliert. Sie erfahren außerdem, welche Stellen Sie zu Hause besser putzen können.",
        onHome: true,
      },
      {
        id: "fissurenversiegelung",
        title: "Fissurenversiegelung",
        short: "Schutz für die Kauflächen der Backenzähne, vor allem bei Kindern.",
        text: "Backenzähne haben feine Rillen, in denen sich leicht Karies bildet. Bei der Versiegelung werden diese Rillen mit einem dünnen Kunststoff verschlossen. Das ist vor allem bei Kindern und Jugendlichen sinnvoll, sobald die bleibenden Backenzähne da sind.",
      },
      {
        id: "zahnfleisch",
        title: "Zahnfleischbehandlung",
        short: "Bei Zahnfleischbluten, Entzündungen und Parodontitis.",
        text: "Blutet das Zahnfleisch beim Putzen, ist es oft entzündet. Bleibt die Entzündung unbehandelt, kann sie den Knochen rund um den Zahn angreifen. Bei der Behandlung werden Beläge und Bakterien auch unter dem Zahnfleischrand entfernt.",
      },
    ],
  },
  {
    title: "Zähne erhalten und ersetzen",
    services: [
      {
        id: "wurzelbehandlung",
        title: "Wurzelbehandlung",
        short: "Einen entzündeten Zahn behandeln, statt ihn zu ziehen.",
        text: "Ist der Zahnnerv entzündet, kann eine Wurzelbehandlung den Zahn oft erhalten. Das entzündete Gewebe wird entfernt, die Wurzelkanäle werden gereinigt und dicht verschlossen. Die Behandlung erfolgt mit örtlicher Betäubung und braucht manchmal mehrere Termine.",
        onHome: true,
      },
      {
        id: "weisheitszaehne",
        title: "Weisheitszähne",
        short: "Entfernung, wenn Weisheitszähne schmerzen oder keinen Platz haben.",
        text: "Nicht jeder Weisheitszahn muss heraus. Eine Entfernung ist sinnvoll, wenn er schmerzt, sich entzündet oder keinen Platz zum Durchbrechen hat. Vor dem Eingriff besprechen Sie Ablauf, Betäubung und die Tage danach.",
      },
      {
        id: "kronen-bruecken",
        title: "Kronen und Brücken",
        short: "Fest sitzender Ersatz auf eigenen Zähnen oder Implantaten.",
        text: "Eine Krone schützt einen stark beschädigten Zahn, eine Brücke schließt eine Lücke. Beide werden auf eigenen Zähnen oder auf Implantaten befestigt und sitzen fest. Herausnehmen kann sie nur die Ordination.",
        onHome: true,
      },
      {
        id: "zahnersatz",
        title: "Zahnersatz",
        short: "Prothesen und Teilprothesen, auch ohne sichtbare Metallklammern.",
        text: "Fehlen mehrere Zähne, hilft eine Teilprothese oder Vollprothese beim Kauen und Sprechen. Klammerfreie Teilprothesen kommen ohne sichtbare Metallklammern aus und sind eine Alternative zur Modellgussprothese.",
        onHome: true,
      },
    ],
  },
  {
    title: "Stellung und Aussehen",
    services: [
      {
        id: "zahnspangen",
        title: "Zahnspangen",
        short: "Abnehmbare und festsitzende Spangen für schief stehende Zähne.",
        text: "Schief stehende Zähne lassen sich mit abnehmbaren oder festsitzenden Zahnspangen regulieren. Welche Spange passt, hängt von der Zahnstellung und vom Alter ab. Das klären Sie bei einer Untersuchung in der Ordination.",
        onHome: true,
      },
      {
        id: "bleaching",
        title: "Bleaching",
        short: "Verfärbte Zähne in der Ordination aufhellen lassen.",
        text: "Beim Bleaching werden verfärbte Zähne in der Ordination aufgehellt. Vorher wird geprüft, ob Zähne und Zahnfleisch gesund sind. Füllungen und Kronen verändern ihre Farbe dabei nicht.",
        onHome: true,
      },
      {
        id: "aesthetik",
        title: "Ästhetische Zahnheilkunde",
        short: "Form und Farbe einzelner Zähne korrigieren.",
        text: "Abgebrochene Ecken, Lücken oder alte dunkle Füllungen fallen beim Lachen oft als Erstes auf. In der Ordination besprechen Sie, was Sie stört und welche Korrektur dafür infrage kommt.",
      },
    ],
  },
];

export const services = serviceGroups.flatMap((group) => group.services);

export const faq = [
  {
    q: "Nehmen Sie alle Krankenkassen?",
    a: "Ja, die Ordination behandelt Patientinnen und Patienten aller Kassen und auch privat. Bitte bringen Sie Ihre e-card mit.",
  },
  {
    q: "Wie bekomme ich einen Termin?",
    a: "Termine vergibt die Ordination nach telefonischer Vereinbarung unter 01\u00a05866292. Sie können auch über das Formular um einen Rückruf bitten.",
  },
  {
    q: "Hat die Ordination am Samstag offen?",
    a: "Ja, am Samstag von 10 bis 12 Uhr. Bitte vereinbaren Sie auch für Samstag vorher telefonisch einen Termin.",
  },
  {
    q: "Was mache ich bei akuten Zahnschmerzen?",
    a: "Rufen Sie während der Öffnungszeiten an und sagen Sie gleich dazu, dass Sie Schmerzen haben. Außerhalb der Öffnungszeiten hilft der zahnärztliche Notdienst in Wien.",
  },
];
