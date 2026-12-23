import { faqJudiciaire } from "@/lib/faq";
import { FaqList } from "@/components/ui/FaqList";

export function ExpertiseChat() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 flex items-center gap-3">
        <div className="h-px flex-1 bg-grey-light" />
        <h2 className="font-sans text-xs font-semibold uppercase tracking-widest text-gold-dark">
          Questions fréquentes
        </h2>
        <div className="h-px flex-1 bg-grey-light" />
      </div>
      <FaqList items={faqJudiciaire} />
    </div>
  );
}
