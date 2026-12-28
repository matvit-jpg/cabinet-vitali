/**
 * Questions fréquentes des pages d'expertise.
 * Les réponses sont rendues dans le HTML de la page (balises details) : elles restent lisibles sans JavaScript.
 */

export type FaqItem = { question: string; answer: string };

export const faqJudiciaire: FaqItem[] = [
  {
    question: "Quelle est la valeur juridique du rapport d'expertise ?",
    answer:
      "Le rapport est versé au dossier et sert de base technique à la décision du juge. Les avis de l'expert ne s'imposent pas aux magistrats, qui demeurent libres de statuer en fonction de l'ensemble des éléments du dossier.",
  },
  {
    question: "Puis-je choisir mon expert judiciaire ?",
    answer:
      "La désignation relève en principe du juge. Les parties peuvent toutefois formuler des observations sur la mission ou proposer des candidatures dans les formes prévues par la procédure civile.",
  },
  {
    question: "Quelle est la différence entre expert judiciaire et expert amiable ?",
    answer:
      "L'expert judiciaire est désigné par la juridiction dans un cadre procédural strict, avec principe du contradictoire obligatoire. L'expert amiable intervient à la demande des parties, avec davantage de souplesse sur le calendrier et la confidentialité des échanges.",
  },
  {
    question: "Combien de temps dure une expertise judiciaire ?",
    answer:
      "La durée varie selon la complexité de la mission, les investigations nécessaires et le calendrier judiciaire. Un échéancier est communiqué dès l'acceptation de la mission.",
  },
];

export const faqBySlug: Record<string, FaqItem[]> = {
  "valeurs-locatives": [
    {
      question: "Comment est fixé le loyer d'un bail commercial renouvelé ?",
      answer:
        "Il convient d'abord de lire le bail : les articles L. 145-33 et L. 145-34 du code de commerce ne sont pas d'ordre public, et les parties peuvent convenir des modalités de fixation du loyer renouvelé. À défaut de clause contraire, ce loyer doit correspondre à la valeur locative. Sa variation est toutefois plafonnée, en principe, à celle de l'indice des loyers commerciaux (ILC) ou des activités tertiaires (ILAT), dans les conditions de l'article L. 145-34. Si la valeur locative est inférieure au loyer plafonné, elle s'applique.",
    },
    {
      question: "Comment la valeur locative est-elle déterminée ?",
      answer:
        "À défaut d'accord, elle est appréciée au regard de cinq éléments : les caractéristiques du local, la destination des lieux, les obligations respectives des parties, les facteurs locaux de commercialité et les prix couramment pratiqués dans le voisinage. Les articles R. 145-2 et suivants du code de commerce précisent leur consistance. Certains biens, tels que les terrains, les locaux monovalents ou les bureaux à usage exclusif, échappent au plafonnement et obéissent à des règles propres.",
    },
    {
      question: "Dans quels cas le loyer peut-il être déplafonné ?",
      answer:
        "Le plafonnement est écarté en cas de modification notable, intervenue au cours du bail expiré, de l'un des quatre premiers éléments de la valeur locative. Il l'est également lorsque le bail a été conclu pour plus de neuf ans, ou lorsque sa durée excède douze ans par l'effet d'une tacite prolongation. La modification notable doit être démontrée.",
    },
    {
      question: "La hausse résultant d'un déplafonnement est-elle limitée ?",
      answer:
        "Elle est étalée en cas de modification notable des éléments de la valeur locative, ou lorsque le plafonnement est écarté par une clause relative à la durée du bail. La hausse ne peut alors excéder, pour une année, 10 % du loyer acquitté l'année précédente. Cet étalement ne joue notamment pas lorsque le bail a dépassé douze ans par tacite prolongation. Les parties peuvent également l'écarter par une clause du bail.",
    },
    {
      question: "Le loyer peut-il être révisé en cours de bail ?",
      answer:
        "La révision triennale, qui peut être demandée trois ans au moins après la précédente fixation, ne peut en principe excéder la variation de l'indice. Il en va autrement si est prouvée une modification matérielle des facteurs locaux de commercialité ayant entraîné par elle-même une variation de plus de 10 % de la valeur locative (article L. 145-38). Avec une clause d'échelle mobile, l'article L. 145-39 ouvre une révision lorsque le loyer a varié de plus d'un quart par rapport au prix précédemment fixé par contrat ou par décision judiciaire. La loi encadre également l'étalement des hausses à 10 % par an.",
    },
    {
      question: "Pourquoi recourir à un expert avant de saisir le juge ?",
      answer:
        "La procédure devant le juge des loyers commerciaux repose sur des mémoires qui doivent être étayés. Un rapport d'expertise amiable permet d'apprécier le montant en jeu et les motifs de déplafonnement avant d'engager les frais d'une instance. Le juge n'est pas lié par ce rapport et ne peut fonder sa décision exclusivement sur une expertise réalisée à la demande d'une seule partie.",
    },
  ],
  "indemnite-eviction": [
    {
      question: "Dans quels cas l'indemnité d'éviction est-elle due ?",
      answer:
        "Le bailleur peut refuser le renouvellement du bail commercial, mais il doit alors, en principe, indemniser le locataire du préjudice causé par ce refus (article L. 145-14 du code de commerce). Le locataire doit remplir les conditions du droit au renouvellement. La loi prévoit des exceptions, notamment aux articles L. 145-17 et suivants.",
    },
    {
      question: "Que comprend l'indemnité ?",
      answer:
        "Elle comprend notamment la valeur marchande du fonds de commerce, déterminée suivant les usages de la profession. S'y ajoutent éventuellement les frais normaux de déménagement et de réinstallation, ainsi que les frais et droits de mutation pour un fonds de même valeur. Le bailleur peut démontrer que le préjudice est moindre.",
    },
    {
      question: "Quelle différence entre indemnité de remplacement et indemnité de déplacement ?",
      answer:
        "Lorsque l'éviction entraîne la perte du fonds, l'indemnité principale correspond à la valeur marchande de celui-ci, ou à la valeur du droit au bail si elle est supérieure. Lorsque le fonds peut être transféré sans perte significative de clientèle, elle correspond en principe à la valeur du droit au bail. Les frais accessoires s'y ajoutent.",
    },
    {
      question: "Le locataire doit-il quitter les lieux dès la fin du bail ?",
      answer:
        "Le locataire qui peut prétendre à l'indemnité ne peut être obligé de quitter les lieux avant de l'avoir reçue (article L. 145-28). Jusqu'au paiement, il doit une indemnité d'occupation, fixée compte tenu de tous éléments d'appréciation. La loi réserve le cas particulier d'une indemnité provisionnelle.",
    },
    {
      question: "Le bailleur peut-il revenir sur son refus ?",
      answer:
        "Il le peut jusqu'à l'expiration d'un délai de quinze jours à compter de la date à laquelle la décision fixant l'indemnité est passée en force de chose jugée, à charge de supporter les frais de l'instance et de consentir au renouvellement du bail (article L. 145-58). Ce droit de repentir suppose que le locataire soit encore dans les lieux et n'ait pas déjà loué ou acheté un autre immeuble pour se réinstaller.",
    },
    {
      question: "Dans quel délai agir ?",
      answer:
        "Les actions exercées en vertu du statut des baux commerciaux se prescrivent en principe par deux ans (article L. 145-60). Le point de départ dépend de l'acte en cause : il convient de le faire vérifier sans attendre par un avocat.",
    },
  ],
  "evaluation-immobiliere": [
    {
      question: "Qu'est-ce que la valeur vénale d'un bien immobilier ?",
      answer:
        "C'est le prix auquel le bien pourrait raisonnablement être vendu, à une date donnée, entre un vendeur et un acquéreur consentants et informés, agissant sans contrainte, après une commercialisation adaptée. Elle est toujours attachée à une date et à un état du bien.",
    },
    {
      question: "Quelle différence entre un avis de valeur et une expertise ?",
      answer:
        "L'avis de valeur est une indication succincte. Le rapport d'expertise expose la situation juridique et physique du bien, le marché, les références retenues et les méthodes appliquées, de sorte que le résultat puisse être vérifié et discuté.",
    },
    {
      question: "Quelle valeur retenir pour une succession ?",
      answer:
        "Pour le calcul des droits, les immeubles sont estimés à leur valeur vénale réelle à la date de la transmission (article 761 du code général des impôts). La résidence principale du défunt bénéficie d'un abattement de 20 % lorsqu'au décès elle est aussi occupée à ce titre par le conjoint survivant, le partenaire de PACS ou un ou plusieurs enfants mineurs ou majeurs protégés (article 764 bis).",
    },
    {
      question: "Et pour un partage ou une donation antérieure ?",
      answer:
        "Dans le partage, les biens sont estimés à la date de la jouissance divise, la plus proche possible du partage, le juge pouvant toutefois retenir une date plus ancienne (article 829 du code civil). Sauf stipulation contraire, le rapport d'une donation s'apprécie à l'époque du partage, d'après l'état du bien à l'époque de la donation (article 860). Le calcul de la réserve héréditaire retient l'état du bien à la donation et sa valeur à l'ouverture de la succession (article 922). Des règles particulières s'appliquent notamment en cas de vente du bien ou de donation-partage.",
    },
    {
      question: "Comment évaluer les titres d'une société qui détient des immeubles ?",
      answer:
        "La valeur des titres ne se confond pas avec celle de l'immeuble, que la société soit une SCI, une société commerciale ou une holding. Elle tient compte de l'actif réévalué, du passif, des comptes courants d'associés et, lorsqu'ils sont représentatifs, des revenus de la société. Toute décote doit être motivée.",
    },
    {
      question: "Où le cabinet intervient-il ?",
      answer:
        "Le cabinet Vitali, établi à Marseille et Aubagne, intervient en Provence-Alpes-Côte d'Azur, notamment à Aix-en-Provence, et, selon la nature de la mission, sur l'ensemble du territoire national : baux commerciaux et indemnités d'éviction, sociétés à prépondérance immobilière, actifs d'investisseurs institutionnels, arbitrage. Les missions portant sur des biens résidentiels restent régionales. Serge Vitali est expert près la Cour d'appel d'Aix-en-Provence et inscrit au tableau des experts de la Cour administrative d'appel de Marseille.",
    },
  ],
  "parts-de-societes": [
    {
      question: "Qu'est-ce qu'une société à prépondérance immobilière ?",
      answer:
        "C'est une société dont l'actif est principalement composé d'immeubles ou de droits immobiliers, détenus directement ou par l'intermédiaire d'autres sociétés. La notion ne se limite pas à la SCI : une SARL, une SAS, une société anonyme ou une holding peuvent en relever. Il n'existe pas de définition fiscale unique. Les droits d'enregistrement, les plus-values ou la taxe de 3 % ont chacun leurs critères, le plus souvent autour d'un seuil de 50 %.",
    },
    {
      question: "Pourquoi l'expertise est-elle déterminante pour la qualification ?",
      answer:
        "La prépondérance résulte d'un rapport entre la valeur vénale des actifs immobiliers et celle de l'actif total. Lorsque ce rapport est proche du seuil, quelques points d'écart peuvent changer le régime applicable. L'expert établit la valeur et signale cette proximité. La qualification fiscale relève du conseil de la société.",
    },
    {
      question: "Comment les titres de ces sociétés sont-ils évalués ?",
      answer:
        "La société est d'abord qualifiée : société sans revenus, société de rendement, holding immobilière ou société d'exploitation propriétaire de ses murs. Les immeubles sont ensuite estimés à leur valeur vénale, puis l'actif net est réévalué après déduction des dettes et des comptes courants d'associés. Lorsque les revenus sont représentatifs, une valeur de rentabilité est calculée et combinée à cette valeur patrimoniale. La pondération tient compte de la fraction du capital évaluée et doit être motivée.",
    },
    {
      question: "Une holding immobilière s'évalue-t-elle comme une SCI ?",
      answer:
        "La holding ajoute un niveau entre l'associé et l'immeuble, ce qui peut justifier une décote. Celle-ci n'est pas automatique. Elle dépend notamment du nombre de participations, de l'importance de la trésorerie et de la méthode retenue, qui peut déjà traduire cette contrainte.",
    },
    {
      question: "Quelles décotes peuvent être appliquées ?",
      answer:
        "Aucune décote n'est de droit : celui qui l'invoque doit en démontrer le principe et le montant. Le défaut de liquidité des titres, une clause d'agrément ou l'absence de contrôle peuvent en justifier une. Un même facteur ne doit pas être compté deux fois, sur l'immeuble puis sur les titres.",
    },
    {
      question: "La fiscalité latente peut-elle être déduite ?",
      answer:
        "La question est discutée. Le guide de l'évaluation publié par la DGFiP en juin 2026 l'écarte pour les sociétés détenant des immeubles de rendement. Le Conseil d'État l'admet dans son principe lorsqu'une pratique de marché est justifiée (CE, 26 février 2016, n° 382364, Klépierre). Le rapport doit donc la présenter distinctement, la chiffrer et la motiver.",
    },
    {
      question: "Comment est fixée la valeur des titres en cas de désaccord entre associés ?",
      answer:
        "Lorsque la loi ou les statuts prévoient la cession ou le rachat des titres, l'article 1843-4 du code civil permet de recourir à un expert, désigné par les parties ou, à défaut d'accord, en justice. Il applique les règles de valorisation prévues par les statuts ou par une convention entre les parties. Dans les sociétés civiles, l'associé qui se retire a droit au remboursement de ses droits (article 1869). Sauf clause contraire, leur valeur est appréciée à la date la plus proche de ce remboursement (Cass. com., 9 novembre 2022, n° 20-20.830).",
    },
    {
      question: "Quelle forme doit prendre la cession des titres depuis 2026 ?",
      answer:
        "La cession de titres d'une société à prépondérance immobilière, au sens de l'article 726 du code général des impôts, doit être constatée par acte authentique, par acte contresigné par avocat ou, dans certains cas, par acte rédigé par un expert-comptable. Cette règle est prévue à peine de nullité par l'article 1865-1 du code civil et s'applique aux cessions conclues à compter du 27 juin 2026.",
    },
  ],
};
