import { GlowCard } from "@/components/ui/spotlight-card";
import type { Service } from "@/content";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <GlowCard className="flex flex-col p-6 lg:p-8">
      <h3 className="text-xl font-semibold">{service.title}</h3>
      <p className="mt-3 mb-6">{service.short}</p>
      <a
        href={`/leistungen#${service.id}`}
        aria-label={`Mehr zu ${service.title}`}
        className="link mt-auto inline-flex min-h-11 items-center self-start font-semibold after:absolute after:inset-0"
      >
        Mehr dazu
      </a>
    </GlowCard>
  );
}
