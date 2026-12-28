// Outils proposés sur la page de chaque domaine d'expertise.
export type OutilLien = { label: string; description: string; href: string };

export const outilsParDomaine: Record<string, OutilLien[]> = {
  "valeurs-locatives": [
    { label: "Calcul du loyer plafonné", description: "Plafond du loyer renouvelé, d'après les indices de l'INSEE.", href: "/outils/loyer-plafonne" },
    { label: "Calcul du loyer indexé", description: "Application de la clause d'indexation du bail.", href: "/outils#indexation" },
    { label: "Plafond de révision triennale", description: "Loyer maximal lors d'une révision en cours de bail.", href: "/outils#revision-triennale" },
    { label: "Variation de plus d'un quart", description: "Vérifier si l'indexation a fait varier le loyer de plus d'un quart.", href: "/outils#variation-quart" },
  ],
  "indemnite-eviction": [
    { label: "Éviction et occupation", description: "Postes de l'indemnité, règles et pièces à réunir.", href: "/outils#eviction" },
  ],
  "evaluation-immobiliere": [
    { label: "Capitalisation du loyer", description: "Simuler une valeur à partir du loyer et d'un taux.", href: "/outils#capitalisation" },
    { label: "Baux à construction et emphytéotiques", description: "Droits du bailleur et du preneur, pièces à réunir.", href: "/outils#construction" },
  ],
  "parts-de-societes": [
    { label: "Parts de sociétés à prépondérance immobilière", description: "De l'immeuble aux titres : méthode et pièces à réunir.", href: "/outils#parts-de-spi" },
  ],
  "successions-donations-partages": [
    { label: "Usufruit et nue-propriété", description: "Répartition selon le barème fiscal.", href: "/outils#usufruit" },
    { label: "Viager", description: "Valeur occupée et rente.", href: "/outils#viager" },
  ],
  "prejudices-immobiliers": [
    { label: "Pertes de valeur", description: "Preuves à réunir et points d'attention selon le trouble.", href: "/outils#perte-de-valeur" },
  ],
};
