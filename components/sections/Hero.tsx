"use client";

import Image from "next/image";
import { ChevronDown, UserPlus } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { AnimatedLine, AnimatedText } from "@/components/ui/AnimatedText";

const heroImage = "/images/hero.jpg";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // L'image grossit légèrement au scroll : 1.0 → 1.12
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  // Elle monte légèrement pour accentuer l'effet
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section ref={sectionRef} className="relative min-h-[70vh] overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ scale, y }}
      >
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          quality={70}
          className="object-cover object-center saturate-[0.75]"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-navy/50 mix-blend-multiply" aria-hidden />
      <div className="absolute inset-0 bg-navy/20" aria-hidden />
      {/* Logo sur hero — mobile uniquement, hors du stacking context z-10 pour que le blend fonctionne */}
      <div className="md:hidden absolute top-16 left-1/2 -translate-x-1/2 z-20">
        <Image
          src="/images/logo-ivory.png"
          alt="Cabinet Vitali Expertises"
          width={190}
          height={85}
          priority
        />
      </div>

      <div className="relative z-10 flex min-h-[70vh] flex-col items-center justify-center px-4 pb-20 pt-40 text-center md:pt-12">
        <AnimatedText>
          <AnimatedLine>
            <Image
              src="/images/logo-ivory.png"
              alt="Cabinet Vitali Expertises"
              width={340}
              height={152}
              priority
              className="mx-auto mb-8 hidden md:block"
            />
            <p className="mb-4 text-center font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light md:text-base md:tracking-[0.22em]">
              Serge Vitali
            </p>
            <h1 className="mx-auto max-w-6xl font-sans text-sm font-normal uppercase leading-relaxed tracking-[0.1em] text-ivory text-balance !text-center md:text-lg md:tracking-[0.12em] xl:text-xl">
              Expert près la Cour d&apos;appel <span className="whitespace-nowrap">d&apos;Aix-en-Provence</span> et la Cour administrative d&apos;appel de Marseille
            </h1>
          </AnimatedLine>
          <AnimatedLine>
            <div className="mt-8 flex flex-row items-center justify-center gap-3 sm:gap-4">
              <Button href="/cabinet" variant="ghost" className="w-auto whitespace-nowrap px-4 text-center !text-[13px] sm:w-64 sm:!text-sm border border-white/60 text-white hover:bg-white/10 hover:border-white">
                Découvrir le cabinet
              </Button>
              <Button href="/contact" variant="primary" className="w-auto whitespace-nowrap px-4 text-center !text-[13px] sm:w-64 sm:!text-sm border border-gold">
                Prendre contact
              </Button>
            </div>
            <a
              href="/serge-vitali.vcf"
              download
              className="mt-6 inline-flex items-center gap-2 font-sans text-sm text-ivory/80 underline-offset-4 transition hover:text-gold hover:underline"
            >
              <UserPlus className="h-4 w-4" aria-hidden />
              Ajouter à mes contacts
            </a>
          </AnimatedLine>
        </AnimatedText>
        <motion.a
          href="#intro"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ivory"
          aria-label="Faire défiler vers le contenu"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <ChevronDown className="h-8 w-8 opacity-80" />
        </motion.a>
      </div>
    </section>
  );
}
