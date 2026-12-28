import { createMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { OutilsPage } from "@/components/outils/OutilsPage";

export const metadata = createMetadata({
  title: "Outils : baux commerciaux et évaluation immobilière",
  description:
    "Calculs et repères pour les baux commerciaux et l'évaluation immobilière : indexation, révision du loyer, capitalisation, usufruit, viager, pièces à réunir.",
  path: "/outils",
});

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Outils" }]}
        title="Outils"
        intro="Calculer, connaître les règles, réunir les pièces : baux commerciaux et évaluation immobilière."
      />
      <OutilsPage />
    </>
  );
}
