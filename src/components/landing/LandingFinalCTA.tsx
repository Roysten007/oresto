import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { KineticReveal } from "./MotionPrimitives";
import { CheckCircle2, ArrowRight, QrCode } from "lucide-react";

export function LandingFinalCTA() {
  const reduced = useReducedMotion();

  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up">
          <div className="rounded-[32px] bg-[#FF6B00] text-white overflow-hidden px-6 pt-10 sm:px-12 sm:pt-14 lg:px-16 shadow-[0_24px_60px_-20px_rgba(255,107,0,0.45)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              {/* Colonne Gauche */}
              <div className="lg:col-span-7 pb-10 sm:pb-14">
                <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 mb-5 border border-white/20">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-xs font-bold text-white/95 uppercase tracking-wider">Essai gratuit 14 jours</span>
                </div>
                <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[44px] text-white tracking-tight leading-[1.08] mb-4">
                  Ouvre ta vitrine Oresto aujourd&apos;hui, teste 14 jours sans rien payer.
                </h2>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl mb-7">
                  Mets ton menu, ta boutique ou tes chambres en ligne en quelques minutes. Tes clients paient par Mobile Money ou carte et tu gardes 100 % de chaque vente.
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-5">
                  {/* QR blanc compact */}
                  <div className="w-16 h-16 rounded-2xl bg-white p-2 shrink-0 shadow-lg flex items-center justify-center">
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

                  <motion.div whileHover={reduced ? undefined : { scale: 1.02 }} whileTap={reduced ? undefined : { scale: 0.98 }}>
                    <Link
                      to="/register"
                      className="relative overflow-hidden px-7 py-4 rounded-2xl bg-[#0B1220] hover:bg-zinc-900 text-white font-bold text-sm shadow-lg transition-colors inline-flex items-center gap-2"
                    >
                      <span>Créer mon espace gratuit</span>
                      <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-white/90">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-white" /> Sans carte bancaire
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-white" /> 0% commission Oresto
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-white" /> Résiliable en 1 clic
                  </span>
                </div>

                <Link
                  to="/devenir-prestataire"
                  className="inline-block mt-5 text-xs font-semibold text-white/95 hover:text-white underline underline-offset-4"
                >
                  Devenir Apporteur d&apos;Affaires (20% récurrents à vie)
                </Link>
              </div>

              {/* Colonne Droite : Phone mockup */}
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
                      <span className="text-[11px] font-bold">09:41</span>
                      <div className="w-16 h-4 rounded-full bg-[#0B1220]" />
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/></svg>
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
                      <span className="font-semibold text-[#4B5563]">Commission Oresto</span>
                      <span className="font-mono font-bold text-[#059669]">0 FCFA</span>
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
