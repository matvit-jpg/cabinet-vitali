import Link from "next/link";
import { ArrowRight } from "lucide-react";

const bands = [
  { title: "Valeur locative et baux commerciaux", href: "/expertises/valeurs-locatives" },
  { title: "Indemnité d'éviction", href: "/expertises/indemnite-eviction" },
  { title: "Évaluation immobilière", href: "/expertises/evaluation-immobiliere" },
  { title: "Expertises judiciaires", href: "/expertise-judiciaire", gold: true },
];

export function ExpertiseBands() {
  return (
    <section id="expertises" aria-label="Domaines d'expertise" className="scroll-mt-20 bg-[#3a4757]">
      <ul className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
        {bands.map((b) => (
          <li key={b.href}>
            <Link
              href={b.href}
              className={`group flex h-full flex-col justify-between gap-8 px-6 py-10 transition-colors lg:min-h-[320px] lg:px-8 lg:py-14 ${b.gold ? "bg-gold text-navy hover:bg-gold-light" : "bg-navy text-ivory hover:bg-navy-light"}`}
            >
              <h2 className="font-display text-3xl font-semibold leading-tight lg:text-4xl">{b.title}</h2>
              <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-2" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
