import { Download, Eye } from "lucide-react";
import { StaggerList } from "@/components/motion/Stagger";
import { expertises } from "@/lib/expertises";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Divider } from "@/components/ui/Divider";
import { ExpertiseListCard } from "@/components/sections/ExpertiseListCard";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { Button } from "@/components/ui/Button";

export function ExpertiseGrid() {
  return (
    <SectionWrapper id="expertises" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeInSection>
          <h2 className="font-display text-xl font-semibold tracking-tight text-navy md:text-4xl lg:text-5xl">
            Domaines d&apos;expertise
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-sm font-light text-grey-mid md:text-lg">
            Une pratique structurée autour de l&apos;évaluation immobilière et
            du cadre judiciaire.
          </p>
        </FadeInSection>
        <Divider />
        <StaggerList className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {["expertises-judiciaires", "valeurs-locatives", "indemnite-eviction", "evaluation-immobiliere"].map((slug) => {
            const e = expertises.find((x) => x.slug === slug)!;
            return <ExpertiseListCard key={e.slug} {...e} />;
          })}
        </StaggerList>
        <div className="mt-14 flex flex-col items-start gap-5 rounded-sm bg-navy px-6 py-7 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <h2 className="font-display text-xl font-semibold text-ivory md:text-2xl">Calcul du loyer plafonné</h2>
            <p className="mt-2 max-w-2xl font-sans text-sm font-light text-ivory/80 md:text-base">
              Bail commercial renouvelé : estimez le plafond prévu à l&apos;article L. 145-34 du Code de commerce.
            </p>
          </div>
          <a href="/outils/loyer-plafonne" className="inline-flex shrink-0 items-center rounded-sm bg-gold px-6 py-3 font-sans text-sm font-medium text-navy transition-colors hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            Utiliser le calculateur
          </a>
        </div>
        <div className="mt-14 flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <Button href="/expertises" variant="secondary">
            Voir toutes nos expertises
          </Button>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <span className="font-display text-lg font-semibold text-navy">Présentation du cabinet</span>
            <a href="/presentation-cabinet-vitali.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 font-sans text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50 border border-navy bg-transparent text-navy hover:bg-navy hover:text-ivory">
              <Eye className="h-4 w-4" aria-hidden />
              Consulter
            </a>
            <a href="/presentation-cabinet-vitali.pdf" download className="inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 font-sans text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-50 border border-navy bg-transparent text-navy hover:bg-navy hover:text-ivory">
              <Download className="h-4 w-4" aria-hidden />
              Télécharger
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
