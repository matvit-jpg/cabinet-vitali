import Image from "next/image";
import Link from "next/link";

type Item = { name: string; full?: string; url?: string; logo: string };

const items: Item[] = [
  { name: "CNEJI", url: "https://www.cneji.fr", logo: "/images/cneji.jpg" },
  { name: "EEFIC", url: "https://eefic.eu/accueil", logo: "/images/eefic.png" },
  { name: "CECAAM", full: "Compagnie des experts près la cour administrative d'appel de Marseille (CECAAM)", url: "https://www.cecaam.expert", logo: "/images/cecaam.png" },
  { name: "Confédération des experts fonciers", full: "Confédération des experts fonciers (CEF)", url: "https://www.experts-fonciers.com", logo: "/images/cnefaf.jpg" },
  { name: "CNEFAF", full: "Conseil national de l'expertise foncière, agricole et forestière (CNEFAF)", url: "https://www.cnefaf.fr", logo: "/images/cnefaf-logo.png" },
  { name: "REV — TEGoVA", url: "https://www.tegova.org", logo: "/images/rev.png" },
  { name: "CFEI", url: "https://www.cfei.fr", logo: "/images/cfei.jpeg" },
];

/** Bandeau sobre des compagnies et certifications (accueil). */
export function CredentialsStrip() {
  return (
    <section className="border-t border-grey-light bg-ivory py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="text-center font-sans text-xs font-semibold uppercase tracking-widest text-gold-dark">
          Compagnies et certifications
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {items.map((i) => (
            <li
              key={i.name}
              className="relative h-16 w-28 rounded-sm border border-grey-light bg-white p-2 md:h-20 md:w-36"
              title={i.full ?? i.name}
            >
              {i.url ? (
                <a href={i.url} target="_blank" rel="noopener noreferrer" aria-label={i.full ?? i.name} className="block h-full w-full">
                  <Image src={i.logo} alt={i.full ?? i.name} fill sizes="144px" className="object-contain p-2 max-md:grayscale" />
                </a>
              ) : (
                <Image src={i.logo} alt={i.full ?? i.name} fill sizes="144px" className="object-contain p-2 max-md:grayscale" />
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Link href="/cabinet" className="font-sans text-sm text-navy underline-offset-4 hover:text-gold-dark hover:underline">
            Voir le détail sur la page Le Cabinet
          </Link>
        </div>
      </div>
    </section>
  );
}
