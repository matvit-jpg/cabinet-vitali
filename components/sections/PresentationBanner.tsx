import { Download, Eye } from "lucide-react";

const PDF = "/presentation-cabinet-vitali.pdf";

export function PresentationBanner() {
  return (
    <section aria-labelledby="presentation-cabinet" className="bg-navy py-3">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-4 text-center md:flex-row md:justify-between md:text-left lg:px-8">
        <div className="flex items-center gap-3">
          <div>
            <h2
              id="presentation-cabinet"
              className="font-display text-base font-semibold text-ivory md:text-lg"
            >
              Présentation du cabinet
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-3 py-1 font-sans text-xs font-medium text-navy transition-colors hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden />
            Consulter
          </a>
          <a
            href={PDF}
            download
            className="inline-flex items-center gap-2 rounded-sm border border-ivory/40 px-3 py-1 font-sans text-xs font-medium text-ivory transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Download className="h-3.5 w-3.5" aria-hidden />
            Télécharger
          </a>
        </div>
      </div>
    </section>
  );
}
