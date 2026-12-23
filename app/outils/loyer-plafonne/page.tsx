import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { PageHeader } from "@/components/layout/PageHeader";

const PATH = "/outils/loyer-plafonne";

export const metadata = createMetadata({
  title: "Calcul du loyer plafonné d'un bail commercial renouvelé",
  description:
    "Calculateur du loyer plafonné au renouvellement d'un bail commercial (article L. 145-34 du Code de commerce), d'après les indices ILC et ILAT publiés par l'INSEE.",
  path: PATH,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Calculateur du loyer plafonné d'un bail commercial renouvelé",
  url: `https://www.cabinetvitali.fr${PATH}`,
  inLanguage: "fr",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Tout navigateur",
  isAccessibleForFree: true,
  description:
    "Calcul du plafond du loyer d'un bail commercial renouvelé selon l'article L. 145-34 du Code de commerce, à partir des indices ILC et ILAT de l'INSEE, avec les cas où le plafonnement est écarté.",
  provider: {
    "@type": "ProfessionalService",
    name: "Cabinet Vitali",
    url: "https://www.cabinetvitali.fr",
  },
};

const reperes = [
  {
    titre: "Le plafond n'est pas la valeur locative",
    textes: [
      "Le loyer renouvelé doit d'abord correspondre à la valeur locative. Le plafond limite seulement sa hausse.",
      "Si la valeur locative est inférieure au plafond, c'est elle qui s'applique. Aucun calcul d'indice ne la remplace : elle suppose une visite, l'étude du bail et des loyers du voisinage.",
    ],
  },
  {
    titre: "Comment le plafond est calculé",
    textes: [
      "Le loyer initial est multiplié par le dernier indice publié par l'INSEE au jour du renouvellement, puis divisé par l'indice antérieur de la durée du bail.",
      "Cette durée est de neuf ans pour un bail renouvelé à son terme. Si le bail s'est prolongé, c'est sa durée effective, comptée ici en trimestres entiers. Une clause du bail peut fixer un autre trimestre de référence.",
    ],
  },
  {
    titre: "Quand le plafond ne joue pas",
    textes: [
      "Il est écarté pour un bail de plus de neuf ans, pour un bail qui a dépassé douze ans par tacite prolongation, ou en cas de modification notable.",
      "La hausse est alors en principe étalée, par paliers de 10 % au plus par an. Ce n'est pas le cas du bail de neuf ans prolongé au-delà de douze ans.",
      "Bureaux exclusifs, terrains et locaux monovalents suivent des règles propres. Ces articles n'étant pas d'ordre public, le bail peut aussi en décider autrement : il faut le lire en premier.",
    ],
  },
];

export default function LoyerPlafonnePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Calcul du loyer plafonné" }]}
        eyebrow="Outil – baux commerciaux"
        title="Calcul du loyer plafonné"
        intro="Au renouvellement d'un bail commercial, la hausse du loyer est en principe limitée à la variation de l'indice (article L. 145-34 du Code de commerce). Indiquez le loyer initial et les dates du bail pour connaître ce plafond."
      />

      {/* L'outil est servi tel quel depuis /public/calculateur-loyer : calcul et interface vérifiés, isolés des styles du site. */}
      <section className="bg-white py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <iframe
            src="/calculateur-loyer/outil.html"
            title="Calculateur du loyer plafonné d'un bail commercial renouvelé"
            className="block w-full border-0"
            style={{ height: 1150 }}
          />
        </div>
      </section>

      <SectionWrapper className="border-t border-grey-light bg-ivory">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3 lg:gap-14">
            {reperes.map((r) => (
              <div key={r.titre}>
                <h2 className="font-display text-2xl font-semibold text-navy">{r.titre}</h2>
                <div className="mt-4 space-y-4 font-sans text-sm font-light leading-relaxed text-text md:text-base">
                  {r.textes.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-14 border-t border-grey-light pt-8 font-sans text-sm font-light leading-relaxed text-text md:text-base">
            La détermination de la valeur locative relève d&apos;une expertise :{" "}
            <Link
              href="/expertises/valeurs-locatives"
              className="text-navy underline decoration-gold underline-offset-4 hover:text-gold"
            >
              valeur locative et baux commerciaux
            </Link>
            .
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
