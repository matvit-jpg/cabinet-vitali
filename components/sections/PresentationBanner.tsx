import { Download, Eye } from "lucide-react";

const PDF = "/presentation-cabinet-vitali.pdf";

export function PresentationBanner() {
  return (
    <section aria-labelledby="presentation-cabinet" className="bg-navy py-16 md:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 md:grid-cols-[auto_1fr] md:gap-14 lg:px-8">
        <a
          href={PDF}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consulter la présentation du cabinet (PDF)"
          className="mx-auto block w-44 shrink-0 border border-gold/40 shadow-elevated transition-transform duration-300 hover:scale-[1.02] md:w-52"
        >
          <img
            src="/images/presentation-apercu.jpg"
            alt="Aperçu de la présentation du cabinet : expert de justice immobilier"
            width={636}
            height={900}
            loading="lazy"
            className="h-auto w-full"
          />
        </a>
        <div className="text-center md:text-left">
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-gold">
            Présentation du cabinet
          </p>
          <h2
            id="presentation-cabinet"
            className="mt-3 font-display text-2xl font-semibold tracking-tight text-ivory md:text-4xl"
          >
            Baux commerciaux, fiscalité patrimoniale et évaluation immobilière
          </h2>
          <p className="mt-4 font-sans text-sm font-light text-ivory/85 md:text-base">
            Le cabinet en deux pages : domaines d’intervention, références et coordonnées.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <a
              href={PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3 font-sans text-sm font-medium text-navy shadow-sm transition-colors hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Eye className="h-4 w-4" aria-hidden />
              Consulter
            </a>
            <a
              href={PDF}
              download
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-ivory/40 px-6 py-3 font-sans text-sm font-medium text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Download className="h-4 w-4" aria-hidden />
              Télécharger le PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
