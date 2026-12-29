import Link from "next/link";
import { ArrowRight } from "lucide-react";

const bandsFr = [
  { title: "Valeur locative et baux commerciaux", href: "/expertises/valeurs-locatives" },
  { title: "Indemnité d'éviction", href: "/expertises/indemnite-eviction" },
  { title: "Évaluation immobilière", href: "/expertises/evaluation-immobiliere" },
  { title: "Expertises judiciaires", href: "/expertise-judiciaire", gold: true },
];

const bandsEn = [
  { title: "Rental value and commercial leases", href: "/en/expertise" },
  { title: "Eviction compensation", href: "/en/expertise" },
  { title: "Market value", href: "/en/expertise" },
  { title: "Court appointments", href: "/en/expertise", gold: true },
];

export function ExpertiseBands({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const bands = lang === "en" ? bandsEn : bandsFr;
  return (
    <section id="expertises" aria-label={lang === "en" ? "Areas of expertise" : "Domaines d'expertise"} className="scroll-mt-20 bg-[#3a4757] max-md:bg-grey-light">
      {lang === "fr" && (
        <div className="bg-white px-6 max-md:bg-ivory py-10 lg:px-8 lg:py-14">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-navy md:text-4xl">Domaines d&apos;expertise</h2>
          <p className="mt-3 max-w-2xl font-sans text-sm font-light text-grey-mid md:text-lg">
            Une pratique structurée autour de l&apos;évaluation immobilière et du cadre judiciaire.
          </p>
        </div>
      )}
      <ul className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
        {bands.map((b) => (
          <li key={b.title}>
            <Link
              href={b.href}
              className={`group flex h-full flex-col justify-between gap-8 px-6 py-10 max-md:gap-4 max-md:py-7 transition-colors lg:min-h-[320px] lg:px-8 lg:py-14 ${b.gold ? "bg-gold text-navy hover:bg-gold-light max-md:bg-ivory max-md:text-navy" : "bg-navy text-ivory hover:bg-navy-light max-md:bg-ivory max-md:text-navy"}`}
            >
              <h3 className="font-display text-3xl font-semibold leading-tight lg:text-4xl">{b.title}</h3>
              <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-2 max-md:text-gold" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
