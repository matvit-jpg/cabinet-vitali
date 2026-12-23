export type PublicationEntry = {
  kind: "publication" | "intervention";
  date: string;
  source: string;
  title: string;
  reference?: string;
  /** Coauteurs (données structurées). */
  coAuthors?: string[];
  /** Visuel cliquable (photo, affiche). */
  image?: string;
  /** Pastille sobre à la place d'un visuel (ex. couverture de revue). */
  badge?: string;
  /** Date ISO pour le tri. */
  iso: string;
  /** Résumé (deux lignes). */
  summary?: string;
  /** Version anglaise. */
  en: { date: string; source: string; title: string; summary?: string };
};

const AJDI_EN = "Actualité juridique Droit immobilier (Dalloz), French property law review";

/** Publications (plus récentes d'abord) */
export const publications: PublicationEntry[] = [
  {
    kind: "publication",
    iso: "2026-12-02",
    date: "Décembre 2026",
    source: "Actualité juridique Droit immobilier, spécial baux commerciaux (Lefebvre Dalloz)",
    title: "Immobilier sociétaire : ce que les réformes fiscales de 2026 changent à l'évaluation",
    summary:
      "Première de deux études coécrites avec Laurent Roustouil, avocat fiscaliste. Elle présente les réformes de 2026 touchant l'immobilier détenu en société (taxe sur les biens somptuaires, cessions de titres, taxe de 3 %, pacte Dutreil), puis confronte la jurisprudence sur la valeur des titres de sociétés à prépondérance immobilière au guide de l'évaluation de la DGFiP de juin 2026.",
    reference: "AJDI 2026, n° 12, cahier 2, p. 938",
    coAuthors: ["Laurent Roustouil"],
    image: "/images/ajdi-2026-12.jpg",
    en: {
      date: "December 2026",
      source: `${AJDI_EN}, commercial leases issue`,
      title: "Real estate held through companies: what the 2026 tax reforms change in valuation",
      summary:
        "First of two studies co-written with Laurent Roustouil, tax lawyer. It presents the 2026 reforms affecting property held through companies (tax on luxury assets, share transfers, 3% tax, Dutreil pact), then compares case law on the value of shares in predominantly real estate companies with the French tax authority's valuation guide of June 2026.",
    },
  },
  {
    kind: "publication",
    iso: "2025-12-01",
    date: "Décembre 2025",
    source: "Le Cahier, revue des Experts fonciers (Confédération des experts fonciers)",
    title: "Valeur locative et indemnité d'éviction des résidences de tourisme",
    summary:
      "Étude de la valeur locative de renouvellement et de l'indemnité d'éviction des résidences de tourisme : qualification des locaux, adaptation de la méthode hôtelière, recette théorique et taux d'effort, puis calcul de l'indemnité à partir du chiffre d'affaires, à la lumière de la jurisprudence. Un article de synthèse sur le même sujet a paru dans Le Mag Experts Fonciers n° 26 (mars 2026, p. 20-22).",
    reference: "Cahier n° 24",
    badge: "Experts fonciers",
    // Visuel provisoire : couverture du Mag n° 26, en attendant celle du Cahier n° 24.
    image: "/images/experts-fonciers-mag-26.jpg",
    en: {
      date: "December 2025",
      source: "Le Cahier, journal of the French confederation of land valuers (Confédération des experts fonciers)",
      title: "Rental value and eviction compensation for tourist residences",
      summary:
        "Study of rental value on lease renewal and eviction compensation for tourist residences: classification of the premises, adaptation of the hotel method, theoretical revenue and rent-to-revenue ratio, then calculation of compensation from turnover, in the light of case law. A shorter article on the same subject appeared in Le Mag Experts Fonciers no. 26 (March 2026, pp. 20-22).",
    },
  },
  {
    kind: "publication",
    iso: "2025-11-30",
    date: "Novembre 2025",
    source: "Actualité juridique Droit immobilier (Lefebvre Dalloz)",
    title: "Réflexions d'experts",
    summary:
      "Contribution, coécrite avec Philippe Favre-Réguillon, au dossier « Les nouveaux visages de l'expert judiciaire après le décret du 18 juillet 2025 ». Elle analyse la place de l'expert dans l'instruction conventionnelle (C. pr. civ., art. 131 s.) : désignation par les parties, obligations déontologiques, intervention du juge en cas de blocage, et faculté nouvelle de concilier les parties ouverte par l'abrogation de l'article 240.",
    reference: "AJDI 2025, n° 11, p. 745",
    coAuthors: ["Philippe Favre-Réguillon"],
    image: "/images/pub-1.png",
    en: {
      date: "November 2025",
      source: AJDI_EN,
      title: "Experts' reflections",
      summary:
        "Contribution, co-written with Philippe Favre-Réguillon, to the special report “The new faces of the court expert after the decree of 18 July 2025”. It examines the expert's role in party-led case preparation (Code of Civil Procedure, art. 131 ff.): appointment by the parties, ethical duties, the court's role in case of deadlock, and the new power to conciliate the parties following the repeal of article 240.",
    },
  },
  {
    kind: "publication",
    iso: "2025-11-01",
    date: "Novembre 2025",
    source: "L'Argus de l'enseigne — tribune libre",
    title: "L'expert, nouvelle clé de voûte du procès civil",
    summary: "Tribune consacrée à l'évolution du rôle de l'expert judiciaire immobilier : d'auxiliaire technique, il devient un acteur central du règlement des litiges, dont les conclusions structurent de plus en plus la décision du juge.",
    image: "/images/article-photo.jpg",
    en: {
      date: "November 2025",
      source: "L'Argus de l'enseigne, retail property magazine — opinion piece",
      title: "The expert, new cornerstone of civil proceedings",
      summary: "How the court-appointed property expert is moving from technical assistant to a central player in dispute resolution, whose findings increasingly shape the court's decision.",
    },
  },
  {
    kind: "publication",
    iso: "2025-07-01",
    date: "Juillet-août 2025",
    source: "Actualité juridique Droit immobilier (Lefebvre Dalloz)",
    title:
      "Accès à la fonction d'expert judiciaire : pour une exigence d'expérience au service de la qualité de la justice",
    summary:
      "Point de vue sur l'inscription, par certaines cours d'appel, de candidats dépourvus de toute pratique préalable de l'expertise immobilière. L'article plaide pour une sélection fondée sur l'expérience effective (rapports réalisés, missions accomplies) et pour une association des compagnies d'experts à l'examen des candidatures, sans atteinte à l'autonomie de la commission.",
    reference: "AJDI 2025, n° 7-8, p. 497",
    image: "/images/pub-3.jpg",
    en: {
      date: "July-August 2025",
      source: AJDI_EN,
      title: "Becoming a court expert: requiring experience in the interest of the quality of justice",
      summary:
        "Opinion piece on the listing, by some courts of appeal, of candidates with no prior experience of property valuation. It argues for selection based on actual experience (reports written, missions completed) and for involving expert associations in the review of applications, without encroaching on the committee's independence.",
    },
  },
  {
    kind: "publication",
    iso: "2021-09-01",
    date: "Septembre 2021",
    source: "Actualité juridique Droit immobilier (Dalloz)",
    title: "L'évaluation de l'indemnité d'occupation due à l'indivision postcommunautaire",
    summary: "À partir d'une centaine de décisions de tous degrés, l'article rappelle le régime de l'indemnité due par l'indivisaire qui jouit privativement du bien (C. civ., art. 815-9), puis en étudie la méthode d'évaluation : valeur locative de référence, point de départ et abattement pour précarité.",
    reference: "AJDI 2021, n° 9, p. 581",
    image: "/images/pub-8.jpg",
    en: {
      date: "September 2021",
      source: AJDI_EN,
      title: "Valuing the occupancy compensation owed to the joint ownership (indivision) following a divorce",
      summary: "Drawing on some hundred court decisions, the article sets out the rules governing the compensation owed by a co-owner in sole occupation (Civil Code, art. 815-9), then its valuation method: reference rental value, starting date and discount for precarious occupation.",
    },
  },
  {
    kind: "publication",
    iso: "2019-12-01",
    date: "Décembre 2019",
    source: "Actualité juridique Droit immobilier, spécial baux commerciaux (Dalloz)",
    title: "Observatoire des loyers judiciaires — Aix-en-Provence – Marseille, 2e édition",
    summary: "Deuxième édition, élargie à l'ensemble des valeurs locatives judiciaires, qu'elles procèdent ou non d'un déplafonnement. Elle relève une contraction probable du contentieux sur le secteur Aix-Marseille et en expose les causes propres à chaque ville.",
    reference: "AJDI 2019, n° 12, cahier 2, p. 952",
    image: "/images/pub-9.png",
    en: {
      date: "December 2019",
      source: `${AJDI_EN}, commercial leases issue`,
      title: "Observatory of court-set commercial rents — Aix-en-Provence – Marseille, 2nd edition",
      summary: "Second edition, extended to all court-set rental values, whether or not the rent cap was lifted. It notes a likely decline in litigation in the Aix-Marseille area and sets out the causes specific to each city.",
    },
  },
  {
    kind: "publication",
    iso: "2018-12-01",
    date: "Décembre 2018",
    source: "Actualité juridique Droit immobilier, spécial baux commerciaux (Dalloz)",
    title: "Observatoire des loyers judiciaires — Aix-en-Provence – Marseille, 1re édition",
    summary: "Première édition, consacrée aux loyers de renouvellement fixés à la valeur locative après modification notable des facteurs locaux de commercialité (C. com., art. R. 145-6). L'étude, fondée sur une centaine de décisions, analyse les effets des mutations urbaines de Marseille et d'Aix-en-Provence sur le déplafonnement.",
    reference: "AJDI 2018, n° 12, cahier 2, p. 922",
    image: "/images/pub-2.jpg",
    en: {
      date: "December 2018",
      source: `${AJDI_EN}, commercial leases issue`,
      title: "Observatory of court-set commercial rents — Aix-en-Provence – Marseille, 1st edition",
      summary: "First edition, devoted to renewal rents set at rental value following a material change in local trading factors (Commercial Code, art. R. 145-6). Based on some hundred decisions, it analyses how urban change in Marseille and Aix-en-Provence has affected the lifting of the rent cap.",
    },
  },
];

/** Conférences et interventions (plus récentes d'abord) */
export const interventions: PublicationEntry[] = [
  {
    kind: "intervention",
    iso: "2026-10-30",
    date: "30 octobre 2026",
    source: "Compagnie des experts près la cour administrative d'appel de Marseille (CECAAM) — colloque « Les usages de l'IA pour les experts de justice », en visioconférence",
    title: "Les risques de l'IA dans l'évaluation immobilière",
    summary:
      "Intervention sur ce que l'intelligence artificielle change dans l'évaluation immobilière. Elle distingue l'outil d'assistance du modèle qui produit une valeur, rappelle les exigences de la Charte de l'expertise (visite, confidentialité, information du client, traçabilité, formation) et conclut qu'une valeur d'expertise suppose une démonstration, dont l'expert signataire répond seul.",
    image: "/images/cecaam.png",
    en: {
      date: "30 October 2026",
      source: "Association of experts at the Marseille administrative court of appeal (CECAAM) — conference “Uses of AI for court experts”, online",
      title: "The risks of AI in real estate valuation",
      summary:
        "Talk on what artificial intelligence changes in property valuation. It distinguishes tools that assist from models that produce a value, recalls the requirements of the French valuation charter (site visit, confidentiality, client information, traceability, training) and concludes that an expert valuation requires reasoning for which the signing expert alone is accountable.",
    },
  },
  {
    kind: "intervention",
    iso: "2025-09-17",
    date: "17 septembre 2025",
    source: "Barreau de Paris — sous-commission des baux commerciaux",
    title:
      "Le rôle renforcé de l'expert selon le décret n° 2025-660 du 18 juillet 2025 relatif à l'instruction conventionnelle et aux modes amiables de résolution des différends",
    summary:
      "Présentation de la place de l'expert après le décret du 18 juillet 2025 : désignation par les parties, définition conventionnelle de la mission, indépendance, recours au juge en cas de blocage et valeur probante du rapport. L'intervention aborde aussi la conciliation, ainsi que les limites et les conditions de réussite de la réforme.",
    image: "/images/pub-5.jpg",
    en: {
      date: "17 September 2025",
      source: "Paris Bar — commercial leases sub-committee",
      title:
        "The expert's enhanced role under decree no. 2025-660 of 18 July 2025 on party-led case preparation (instruction conventionnelle) and amicable dispute resolution",
      summary:
        "Presentation of the expert's position after the decree of 18 July 2025: appointment by the parties, contractual definition of the assignment, independence, recourse to the judge in case of deadlock, and evidential value of the report. It also covers conciliation, along with the limits of the reform and the conditions for its success.",
    },
  },
  {
    kind: "intervention",
    iso: "2022-06-02",
    date: "2 juin 2022",
    source: "Rencontres nationales des baux commerciaux (RNBC), 2e édition — Aix-en-Provence",
    title: "Le contentieux Covid, la révision et les valeurs locatives",
    summary:
      "Atelier animé avec Alain Confino, avocat au barreau de Paris. Il traite de l'exigibilité des loyers pendant la crise sanitaire, puis de la révision du loyer (C. com., art. L. 145-38 et L. 145-39) et de la révision pour imprévision, et enfin de l'évolution des valeurs locatives, avec l'exemple de Marseille et les difficultés de preuve rencontrées par l'expert.",
    image: "/images/rnbc-2022.jpeg",
    en: {
      date: "2 June 2022",
      source: "French national commercial leases conference (RNBC), 2nd edition — Aix-en-Provence",
      title: "Covid-related litigation, rent revision and rental values",
      summary:
        "Workshop led with Alain Confino, member of the Paris Bar. It covers whether rent remained payable during the health crisis, then rent revision (Commercial Code, art. L. 145-38 and L. 145-39) and revision for unforeseen circumstances, and finally trends in rental values, using the example of Marseille and the evidential difficulties faced by the expert.",
    },
  },
  {
    kind: "intervention",
    iso: "2021-12-03",
    date: "3 décembre 2021",
    source: "RNEI, 7e édition (Edilaix)",
    title: "Atelier « Les commerces »",
    summary:
      "Atelier consacré aux effets de la crise sanitaire et du commerce en ligne sur l'évaluation des commerces. Il examine la valeur locative en cours de bail et au renouvellement, l'incidence des clauses du bail, puis les conséquences sur la valeur des fonds de commerce, du droit au bail et des murs commerciaux.",
    image: "/images/pub-6.jpg",
    en: {
      date: "3 December 2021",
      source: "RNEI, 7th edition (Edilaix)",
      title: "Workshop on retail premises",
      summary:
        "Workshop on how the health crisis and online retail affect the valuation of retail premises. It examines rental value during the lease and on renewal, the effect of lease clauses, and the consequences for the value of businesses, leasehold rights and freehold retail property.",
    },
  },
  {
    kind: "intervention",
    iso: "2021-06-03",
    date: "3 juin 2021",
    source: "Rencontres nationales des baux commerciaux (RNBC), 1re édition — Aix-en-Provence",
    title: "Le loyer révisé : la révision du loyer en cours de bail après le Covid",
    summary:
      "Atelier animé avec Julien Prigent, avocat au barreau de Paris. Il compare l'indexation contractuelle et la révision légale du loyer (C. com., art. L. 145-38 et L. 145-39), détaille les conditions du déplafonnement en cours de bail et s'interroge sur la prise en compte de la crise sanitaire, faute de références de loyers suffisantes.",
    image: "/images/pub-7.png",
    en: {
      date: "3 June 2021",
      source: "French national commercial leases conference (RNBC), 1st edition — Aix-en-Provence",
      title: "Rent revision during the lease after Covid",
      summary:
        "Workshop led with Julien Prigent, member of the Paris Bar. It compares contractual indexation with statutory rent revision (Commercial Code, art. L. 145-38 and L. 145-39), sets out the conditions for lifting the rent cap during the lease, and considers how to take the health crisis into account when rental evidence is scarce.",
    },
  },
];

export const galleryEntries: PublicationEntry[] = [...publications, ...interventions].filter((p) => p.image);
export const galleryImages: string[] = galleryEntries.map((p) => p.image as string);
