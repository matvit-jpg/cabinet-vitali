import { languageAlternates } from "@/lib/i18n";
import { MapPin, Map as MapIcon, Phone, Mail, Clock, UserPlus } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = createMetadata({
  title: "Contact — expert immobilier à Marseille",
  description: "Contacter le cabinet Vitali pour une expertise immobilière judiciaire ou amiable à Marseille, Aix-en-Provence, Aubagne, Toulon et dans toute la région.",
  path: "/contact",
  languages: languageAlternates("/contact", "/en/contact"),
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
        eyebrow="Prendre contact"
        title="Contact"
        intro="Expliquez votre contexte : nous vous répondrons dans les meilleurs délais."
      />

      <SectionWrapper className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[3fr_2fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">
              Formulaire
            </h2>
            <ContactForm />
          </div>
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-navy">
                Coordonnées
              </h2>
              <ul className="mt-6 space-y-4 font-sans text-sm text-text">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                  <span>
                    <span className="block font-medium text-navy">Bureau Marseille</span>
                    <span className="block">46b boulevard Sicard</span>
                    <span className="block">13008 Marseille</span>
                    <span className="mt-3 block font-medium text-navy">Bureau Aubagne</span>
                    <span className="block">22 avenue de Verdun</span>
                    <span className="block">13400 Aubagne</span>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className="hover:text-gold"
                  >
                    {SITE.phoneFr}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                  <a href={`mailto:${SITE.email}`} className="hover:text-gold">
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                  <span>Uniquement sur RDV.</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                  <span>
                    <span className="block font-medium text-navy">Zone d&apos;intervention</span>
                    <span className="block">Région Provence-Alpes-Côte d&apos;Azur ; France entière selon la nature de la mission</span>
                  </span>
                </li>
              </ul>
              <a
                href="/serge-vitali.vcf"
                download
                className="mt-8 inline-flex items-center gap-2 border border-gold-dark px-4 py-2 font-sans text-sm text-navy transition hover:bg-gold-dark hover:text-white"
              >
                <UserPlus className="h-4 w-4" aria-hidden />
                Ajouter à mes contacts
              </a>
            </div>

          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
