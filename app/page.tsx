import { languageAlternates } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { ExpertiseBands } from "@/components/sections/ExpertiseBands";
import { CredentialsStrip } from "@/components/sections/CredentialsStrip";
import { DecideursLogo } from "@/components/sections/DecideursLogo";
import { ExpertiseGrid } from "@/components/sections/ExpertiseGrid";

const homeTitle =
  "Expert immobilier et expert judiciaire à Marseille, Aubagne et Aix, en PACA | Cabinet Vitali";

export const metadata = {
  ...createMetadata({
    title: "Accueil",
    description:
      "Expert immobilier et expert judiciaire à Marseille, Aubagne et Aix : valeur vénale, valeur locative, indemnité d'éviction. Serge Vitali, cour d'appel d'Aix.",
    path: "/",
    languages: languageAlternates("/", "/en"),
  }),
  title: { absolute: homeTitle },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExpertiseBands />
      <ExpertiseGrid />
      <CredentialsStrip />
      <DecideursLogo />
    </>
  );
}