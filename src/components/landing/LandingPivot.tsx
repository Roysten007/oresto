import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { KineticReveal } from "./MotionPrimitives";

export default function LandingPivot() {
  const reduced = useReducedMotion();

  return (
    <section className="py-10 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up">
          <div className="relative rounded-[32px] overflow-hidden min-h-[420px] sm:min-h-[460px] flex items-center shadow-[0_24px_60px_-20px_rgba(11,18,32,0.16)] group">
            <img
              src="/photos/merchant-banner.jpg"
              alt="Commerçante encaissant une vente directe grâce à son lien Oresto"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent lg:from-transparent"
            />

            <div className="relative z-10 p-6 sm:p-10 lg:p-14 w-full">
              <motion.div
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className="bg-white rounded-[24px] p-7 sm:p-9 shadow-xl max-w-md border border-white/80"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-sub font-bold text-[#FF6B00] mb-3">
                  <i className="fa-solid fa-link text-[10px]" />
                  <span>Vitrine prête en 5 minutes</span>
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B1220] tracking-[-0.02em] leading-[1.15] mb-3.5">
                  Un seul lien dans ta bio transforme tes visiteurs en clients payants.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4B5563] font-sub leading-relaxed mb-6">
                  Colle ton lien Oresto sur WhatsApp, Instagram ou TikTok : tes clients consultent tes prix à jour, choisissent leurs options et règlent en Mobile Money sans télécharger d'application.
                </p>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 text-sm font-sub font-bold text-[#FF6B00] hover:text-[#E05A00] transition-colors group/link"
                >
                  <span>Créer ma vitrine en ligne</span>
                  <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover/link:translate-x-1" />
                </Link>
              </motion.div>
            </div>
          </div>
        </KineticReveal>
      </div>
    </section>
  );
}

export { LandingPivot };
