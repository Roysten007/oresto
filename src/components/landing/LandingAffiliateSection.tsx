import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  AnimatedNumber,
  KineticReveal,
  ShineOverlay,
  Tilt3DCard,
} from "./MotionPrimitives";

export function LandingAffiliateSection() {
  const reduced = useReducedMotion();
  const [referrals, setReferrals] = useState<number>(15);
  const monthlyIncome = referrals * 1000;
  const annualIncome = monthlyIncome * 12;

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Colonne Gauche : Photo dédiée Apporteur d'affaires + Tilt3DCard */}
          <KineticReveal direction="left" className="lg:col-span-6">
            <Tilt3DCard maxTilt={5} glowColor="rgba(5, 150, 105, 0.14)" className="rounded-[28px]">
              <div className="relative rounded-[28px] overflow-hidden bg-[#F5F7FA] aspect-[4/3] shadow-[0_20px_50px_-20px_rgba(11,18,32,0.14)] group">
                <img
                  src="/photos/partner-affiliate.jpg"
                  alt="Apporteur d'affaires Oresto consultant ses commissions sur smartphone"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center shrink-0">
                    <i className="fa-solid fa-check text-[11px]" />
                  </span>
                  <span className="text-xs font-sub font-bold text-[#0B1220]">
                    20% de commission récurrente · Versés par MoMo
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </KineticReveal>

          {/* Colonne Droite : Copywriting original + Simulateur Partenaire */}
          <KineticReveal direction="right" className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-sub font-bold text-[#059669] mb-2">
                Programme Apporteurs d'Affaires
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0B1220] tracking-[-0.025em] leading-[1.1] mb-4">
                Recommande Oresto autour de toi et construis un revenu mensuel récurrent.
              </h2>
              <p className="text-base text-[#4B5563] font-sub leading-relaxed">
                Tu connais des restaurants, boutiques ou résidences ? Présente-leur Oresto avec ton lien partenaire et encaisse <strong className="text-[#0B1220]">1 000 FCFA chaque mois</strong> tant que leur abonnement reste actif.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F7FA] border border-zinc-200/70 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-sub font-bold text-[#0B1220]">
                  Estime tes revenus mensuels (20% à vie)
                </span>
                <span className="font-mono-data text-xs font-bold text-[#FF6B00]">
                  {referrals} établissements
                </span>
              </div>

              <input
                type="range"
                min={5}
                max={100}
                step={5}
                value={referrals}
                onChange={(e) => setReferrals(Number(e.target.value))}
                aria-label="Nombre d'établissements actifs parrainés"
                className="w-full accent-[#FF6B00] cursor-pointer mb-4"
              />

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white border border-zinc-200/70 p-3.5">
                  <span className="text-[11px] font-sub text-[#4B5563] block">Par mois</span>
                  <AnimatedNumber
                    value={monthlyIncome}
                    suffix=" F"
                    className="font-mono-data font-bold text-lg text-[#059669]"
                  />
                </div>
                <div className="rounded-xl bg-white border border-zinc-200/70 p-3.5">
                  <span className="text-[11px] font-sub text-[#4B5563] block">Sur 12 mois</span>
                  <AnimatedNumber
                    value={annualIncome}
                    suffix=" F"
                    className="font-mono-data font-bold text-lg text-[#0B1220]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <motion.div
                whileHover={reduced ? undefined : { scale: 1.02 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
              >
                <Link
                  to="/devenir-prestataire"
                  className="relative overflow-hidden px-7 py-3.5 rounded-2xl bg-[#FF6B00] hover:bg-[#E05A00] text-white font-sub font-bold text-sm shadow-braised transition-colors inline-flex items-center gap-2"
                >
                  <ShineOverlay />
                  <span className="relative z-10">Rejoindre le programme partenaire</span>
                  <i className="fa-solid fa-arrow-right relative z-10 text-xs" />
                </Link>
              </motion.div>
              <Link
                to="/prestataire/login"
                className="text-xs font-sub font-bold text-[#0B1220] hover:text-[#FF6B00] underline underline-offset-4"
              >
                Connexion espace partenaire
              </Link>
            </div>
          </KineticReveal>
        </div>
      </div>
    </section>
  );
}

export default LandingAffiliateSection;
