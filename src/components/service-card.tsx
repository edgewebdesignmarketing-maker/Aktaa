import { Arrow } from "@/components/ui/cta";
import { GlowCard } from "@/components/ui/spotlight-card";
import type { Service } from "@/content";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <GlowCard className="grid grid-cols-[1fr_auto] items-center gap-x-4 p-5 md:flex md:flex-col md:items-stretch md:p-6 lg:p-8">
      <h3 className="text-xl font-semibold">{service.title}</h3>
      <p className="mt-1 md:mt-3 md:mb-6">{service.short}</p>
      <a
        href={`/leistungen#${service.id}`}
        aria-label={`Mehr zu ${service.title}`}
        className="link col-start-2 row-span-2 row-start-1 inline-flex min-h-11 min-w-6 items-center font-semibold md:mt-auto md:self-start after:absolute after:inset-0"
      >
        <span className="hidden md:inline">Mehr dazu</span>
        <span className="text-coral md:hidden">
          <Arrow />
        </span>
      </a>
    </GlowCard>
  );
}
