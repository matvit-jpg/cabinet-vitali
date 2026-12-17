import { Download, Eye, FileText } from "lucide-react";

const PDF = "/presentation-cabinet-vitali.pdf";

export function PresentationBanner() {
  return (
    <section aria-labelledby="presentation-cabinet" className="bg-navy py-5">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-center md:flex-row md:justify-between md:text-left lg:px-8">
        <div className="flex items-center gap-3">
          <FileText className="hidden h-6 w-6 shrink-0 text-gold md:block" aria-hidden />
          <div>
            <h2
              id="presentation-cabinet"
              className="font-display text-lg font-semibold text-ivory md:text-xl"
            >
              Présentation du cabinet
            </h2>
            <p className="font-sans text-xs font-light text-ivory/80 md:text-sm">
              Baux commerciaux, fiscalité patrimoniale, évaluation immobilière — 2 pages
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-1.5 font-sans text-sm font-medium text-navy transition-colors hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Eye className="h-4 w-4" aria-hidden />
            Consulter
          </a>
          <a
            href={PDF}
            download
            className="inline-flex items-center gap-2 rounded-sm border border-ivory/40 px-4 py-1.5 font-sans text-sm font-medium text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Download className="h-4 w-4" aria-hidden />
            Télécharger
          </a>
        </div>
      </div>
    </section>
  );
}
