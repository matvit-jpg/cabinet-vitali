import Image from "next/image";
import Link from "next/link";
import { ChevronDown, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";

const texts = {
  fr: {
    intro: null,
    primary: { href: "/contact", label: "Prendre contact" },
    secondary: { href: "/cabinet", label: "Découvrir le cabinet" },
    vcard: "Ajouter à mes contacts",
    more: "Voir les domaines d'expertise",
  },
  en: {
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
        <Image src="/images/hero.jpg" alt="" fill priority quality={70} sizes="100vw" className="object-cover object-[center_70%] saturate-[0.75] max-md:grayscale max-md:brightness-110" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/40 to-navy/95 max-md:from-navy/55 max-md:via-navy/35 max-md:to-navy/90" aria-hidden />
      <div className="absolute inset-0 bg-[#3d6288] mix-blend-color md:hidden" aria-hidden />

      <div className="hero-rise relative px-4 pb-8 pt-28 lg:px-[4%] lg:pb-12">
        <Image src="/images/logo-ivory.png" alt="Cabinet Vitali Expertises" width={190} height={85} priority className="mx-auto mb-10 lg:hidden" />
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-center font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">Serge Vitali</p>
          <h1 className="text-balance !text-center font-display text-2xl font-medium leading-snug text-ivory md:text-[32px]">
            {lang === "fr" ? (
              <>
                Expert près la Cour d&apos;appel <span className="whitespace-nowrap">d&apos;Aix-en-Provence</span> et la Cour administrative d&apos;appel de Marseille
              </>
            ) : (
              "Court-registered real estate valuer"
            )}
          </h1>
          {t.intro ? <p className="mx-auto mt-3 max-w-xl text-center font-sans text-sm font-light leading-relaxed text-ivory/80">{t.intro}</p> : null}
        </div>
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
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
