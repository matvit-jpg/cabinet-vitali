import type { FaqItem } from "@/lib/faq";

/**
 * Liste de questions-réponses repliables (balises details natives).
 * Les réponses figurent dans le HTML servi : elles sont lisibles par les moteurs et les assistants d'IA.
 */
export function FaqList({ items }: { items: FaqItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <div className="divide-y divide-grey-light border-y border-grey-light">
        {items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-base font-medium text-navy md:text-lg">
                {item.question}
              </h3>
              <span
                aria-hidden
                className="shrink-0 text-gold transition-transform duration-200 group-open:rotate-45"
                style={{ fontSize: "1.25rem", lineHeight: 1 }}
              >
                +
              </span>
            </summary>
            <p className="pb-5 pr-10 font-sans text-sm font-light leading-relaxed text-text">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
