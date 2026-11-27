import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { KineticReveal, ShineOverlay } from "./MotionPrimitives";

export function LandingFinalCTA() {
  const reduced = useReducedMotion();

  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up">
          <div className="rounded-[32px] bg-[#FF6B00] text-white overflow-hidden px-6 pt-10 sm:px-12 sm:pt-14 lg:px-16 shadow-[0_24px_60px_-20px_rgba(255,107,0,0.45)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              {/* Colonne Gauche (7 cols) : Titre blanc + QR + CTA */}
              <div className="lg:col-span-7 pb-10 sm:pb-14">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] text-white tracking-[-0.03em] leading-[1.08] mb-4">
                  Ouvre ta vitrine Oresto aujourd'hui, teste 14 jours sans rien payer.
                </h2>
                <p className="text-sm sm:text-base text-white/90 font-sub leading-relaxed max-w-xl mb-7">
                  Mets ton menu, ta boutique ou tes chambres en ligne en quelques minutes. Tes clients paient par Mobile Money ou carte et tu gardes 100 % de chaque vente.
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-5">
                  {/* Bloc QR blanc compact */}
                  <div className="w-16 h-16 rounded-2xl bg-white p-2 shrink-0 shadow-md flex items-center justify-center">
                    <div className="grid grid-cols-5 gap-0.5 w-full h-full">
                      {[
                        1, 1, 0, 1, 1,
                        1, 0, 1, 0, 1,
                        0, 1, 1, 1, 0,
                        1, 0, 0, 1, 0,
                        1, 1, 0, 1, 1,
                      ].map((cell, i) => (
                        <span
                          key={i}
                          className={`rounded-[1px] ${cell ? "bg-[#0B1220]" : "bg-transparent"}`}
                        />
                      ))}
                    </div>
                  </div>

                  <motion.div
                    whileHover={reduced ? undefined : { scale: 1.02 }}
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                  >
                    <Link
                      to="/register"
                      className="relative overflow-hidden px-7 py-4 rounded-2xl bg-[#0B1220] hover:bg-zinc-900 text-white font-sub font-bold text-sm shadow-lg transition-colors inline-flex items-center gap-2"
                    >
                      <ShineOverlay />
                      <span className="relative z-10">Créer mon espace gratuit</span>
                      <i className="fa-solid fa-arrow-right relative z-10 text-xs" />
                    </Link>
                  </motion.div>
                </div>

                <Link
                  to="/devenir-prestataire"
                  className="text-xs font-sub font-semibold text-white/95 hover:text-white underline underline-offset-4"
                >
                  Devenir Apporteur d'Affaires (20% récurrents à vie)
                </Link>
              </div>

              {/* Colonne Droite (5 cols) : Véritable capture Oresto mobile dans le châssis qui s'élève */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <motion.div
                  initial={reduced ? undefined : { y: 36 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                  className="w-full max-w-[320px] rounded-t-[36px] bg-[#0B1220] p-3 pb-0 shadow-2xl"
                >
                  <div className="rounded-t-[26px] bg-white px-3.5 pt-3 pb-5 text-[#0B1220]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-sub font-bold">09:41</span>
                      <div className="w-16 h-4 rounded-full bg-[#0B1220]" />
                      <i className="fa-solid fa-signal text-[10px]" />
                    </div>

                    <div className="rounded-xl overflow-hidden border border-zinc-200 bg-white mb-3">
                      <img
                        src="/screenshots/dashboard-restaurant-mobile.jpg"
                        alt="Tableau de bord réel Oresto encaissant directement par Mobile Money"
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[400/228] object-contain bg-white"
                      />
                    </div>

                    <div className="rounded-2xl bg-[#F5F7FA] border border-zinc-200/70 p-3 flex items-center justify-between text-xs">
                      <span className="font-sub font-semibold text-[#4B5563]">Commission Oresto</span>
                      <span className="font-mono-data font-bold text-[#059669]">0 FCFA</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </KineticReveal>
      </div>
    </section>
  );
}

export default LandingFinalCTA;
