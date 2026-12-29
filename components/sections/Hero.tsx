import Image from "next/image";
import Link from "next/link";
import { ChevronDown, UserPlus } from "lucide-react";
import { DM_Sans } from "next/font/google";
import { Button } from "@/components/ui/Button";

// Graisse 700 chargée pour ce seul titre, sans effet sur les autres pages
const titleFont = DM_Sans({ subsets: ["latin"], weight: ["700"], display: "swap" });

const texts = {
  fr: {
    title: [],
    intro: null,
    primary: { href: "/contact", label: "Prendre contact" },
    secondary: { href: "/cabinet", label: "Découvrir le cabinet" },
    vcard: "Ajouter à mes contacts",
    more: "Voir les domaines d'expertise",
  },
  en: {
    title: ["Court-registered", "real estate", "valuer"],
    intro: (
      <>
        Valuations for international owners of French property. Led by Serge Vitali, reports prepared to European valuation standards, in English or in French.
      </>
    ),
    primary: { href: "/en/contact", label: "Discuss your matter" },
    secondary: { href: "/en/firm", label: "About the firm" },
    vcard: "Add to my contacts",
    more: "See our areas of expertise",
  },
};

export function Hero({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const t = texts[lang];
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy">
      <div className="hero-zoom absolute inset-0">
        <Image src="/images/hero.jpg" alt="" fill priority quality={70} sizes="100vw" className="object-cover object-[center_70%] saturate-[0.75]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/40 to-navy/95" aria-hidden />

      <div className="hero-rise relative px-4 pb-8 pt-28 lg:px-[4%] lg:pb-12">
        <Image src="/images/logo-ivory.png" alt="Cabinet Vitali Expertises" width={190} height={85} priority className="mb-10 lg:hidden" />
        {lang === "fr" ? (
          <>
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-light md:text-sm">Serge Vitali</p>
            <h1 className={`${titleFont.className} max-w-4xl text-left text-[clamp(20px,min(2.4vw,4svh),34px)] font-bold uppercase leading-snug tracking-[0.02em] text-ivory`}>
              Expert près la Cour d&apos;appel <span className="whitespace-nowrap">d&apos;Aix-en-Provence</span> et la Cour administrative d&apos;appel de Marseille
            </h1>
          </>
        ) : (
          <h1 className={`${titleFont.className} text-[clamp(28px,min(7vw,7.5svh),68px)] font-bold uppercase leading-[1] tracking-[-0.02em] text-ivory`}>
            {t.title[0]}
            <br />
            {t.title[1]}
            <br />
            <span className="text-gold-light">{t.title[2]}</span>
          </h1>
        )}
        <div className={`mt-8 flex flex-col gap-6 border-t border-ivory/40 pt-6 lg:flex-row lg:items-end ${t.intro ? "lg:justify-between" : "lg:justify-end"}`}>
          {t.intro ? <p className="max-w-xl text-left font-sans text-base leading-relaxed text-ivory md:text-lg">{t.intro}</p> : null}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href={t.primary.href} variant="primary">{t.primary.label}</Button>
            <Link href={t.secondary.href} className="inline-flex items-center rounded-sm border border-ivory/60 px-6 py-3 font-sans text-sm font-medium text-ivory transition-colors hover:bg-ivory hover:text-navy">
              {t.secondary.label}
            </Link>
            <a href="/serge-vitali.vcf" download className="inline-flex items-center gap-2 font-sans text-sm text-ivory/80 underline-offset-4 hover:text-gold hover:underline">
              <UserPlus className="h-4 w-4" aria-hidden />
              {t.vcard}
            </a>
            <a href="#expertises" aria-label={t.more} className="hidden text-ivory/80 hover:text-gold lg:inline-flex">
              <ChevronDown className="h-7 w-7" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
