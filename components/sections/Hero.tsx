import Image from "next/image";
import Link from "next/link";
import { ChevronDown, UserPlus } from "lucide-react";
import { DM_Sans } from "next/font/google";
import { Button } from "@/components/ui/Button";

// Graisse 700 chargée pour ce seul titre, sans effet sur les autres pages
const titleFont = DM_Sans({ subsets: ["latin"], weight: ["700"], display: "swap" });

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy">
      <div className="hero-zoom absolute inset-0">
        <Image src="/images/hero.jpg" alt="" fill priority quality={70} sizes="100vw" className="object-cover object-[center_70%] saturate-[0.75]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/40 to-navy/95" aria-hidden />

      <div className="hero-rise relative px-4 pb-8 pt-28 lg:px-[4%] lg:pb-12">
        <Image src="/images/logo-ivory.png" alt="Cabinet Vitali Expertises" width={190} height={85} priority className="mb-10 lg:hidden" />
        <h1 className={`${titleFont.className} text-[clamp(28px,min(7vw,7.5svh),68px)] font-bold uppercase leading-[1] tracking-[-0.02em] text-ivory`}>
          Expert
          <br />
          de justice
          <br />
          <span className="text-gold-light">immobilier</span>
        </h1>
        <div className="mt-8 flex flex-col gap-6 border-t border-ivory/40 pt-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl font-sans text-base leading-relaxed text-ivory md:text-lg">
            Serge Vitali, expert près la Cour d&apos;appel <span className="whitespace-nowrap">d&apos;Aix-en-Provence</span> et la Cour administrative d&apos;appel de Marseille.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href="/contact" variant="primary">Prendre contact</Button>
            <Link href="/cabinet" className="inline-flex items-center rounded-sm border border-ivory/60 px-6 py-3 font-sans text-sm font-medium text-ivory transition-colors hover:bg-ivory hover:text-navy">
              Découvrir le cabinet
            </Link>
            <a href="/serge-vitali.vcf" download className="inline-flex items-center gap-2 font-sans text-sm text-ivory/80 underline-offset-4 hover:text-gold hover:underline">
              <UserPlus className="h-4 w-4" aria-hidden />
              Ajouter à mes contacts
            </a>
            <a href="#expertises" aria-label="Voir les domaines d'expertise" className="hidden text-ivory/80 hover:text-gold lg:inline-flex">
              <ChevronDown className="h-7 w-7" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
