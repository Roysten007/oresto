import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { BusinessSector } from "./LandingHero";
import { AnimatedNumber, KineticReveal, Tilt3DCard } from "./MotionPrimitives";

interface LandingProblemProps {
  activeSector: BusinessSector;
  onSelectSector?: (sector: BusinessSector) => void;
}

const SECTOR_RATES: Record<
  BusinessSector,
  {
    ticket: number;
    rate: number;
    unit: string;
    photo: string;
    alt: string;
    badgeText: string;
    situationTitle: string;
    copy: string;
  }
> = {
  restaurant: {
    ticket: 4000,
    rate: 0.25,
    unit: "commandes / semaine",
    photo: "/photos/merchant-restaurant.jpg",
    alt: "Restauratrice gérant ses tickets cuisine Oresto sur smartphone",
    badgeText: "0% de commission sur chaque plat · Direct MoMo",
    situationTitle: "Plus d'appels manqués ni de livreurs hors de prix.",
    copy: "En plein coup de feu, personne n'a le temps d'épeler le menu au téléphone. Avec Oresto, tes clients scannent à table ou commandent sur ton lien, paient en direct et tu gardes 100 % de ta recette.",
  },
  ecommerce: {
    ticket: 15000,
    rate: 0.2,
    unit: "ventes / semaine",
    photo: "/photos/merchant-boutique.jpg",
    alt: "Commerçante de mode préparant une commande validée sur Oresto",
    badgeText: "Stocks synchronisés · Paiement avant livraison",
    situationTitle: "Arrête de perdre des ventes dans tes DM WhatsApp.",
    copy: "Répondre 50 fois « c'est combien » sans que la cliente confirme te fait perdre des heures. Ton catalogue Oresto montre tailles, couleurs et dispo en direct jusqu'à l'encaissement MoMo.",
  },
  hotel: {
    ticket: 50000,
    rate: 0.2,
    unit: "nuitées / semaine",
    photo: "/photos/merchant-hotel.jpg",
    alt: "Directrice de résidence hôtelière confirmant une réservation en direct",
    badgeText: "Réservations directes · 0% de commission OTA",
    situationTitle: "Garde les 20 % que les centrales te prélèvent.",
    copy: "Tes voyageurs et clients de la diaspora réservent directement sur ta vitrine, consultent tes chambres libres et paient leur acompte par Mobile Money ou carte bancaire.",
  },
};

export function LandingProblem({ activeSector }: LandingProblemProps) {
  const reduced = useReducedMotion();
  const [weeklyVolume, setWeeklyVolume] = useState<number>(35);
  const current = SECTOR_RATES[activeSector];
  const monthlyLoss = Math.round(weeklyVolume * 4 * current.ticket * current.rate);
  const netSaved = Math.max(0, monthlyLoss - 5000);

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Colonne Gauche : Photo dynamique selon l'activité + Tilt3DCard */}
          <KineticReveal direction="left" className="lg:col-span-6">
            <Tilt3DCard maxTilt={5} glowColor="rgba(255, 107, 0, 0.12)" className="rounded-[28px]">
              <div className="relative rounded-[28px] overflow-hidden bg-[#F5F7FA] aspect-[4/3] shadow-[0_20px_50px_-20px_rgba(11,18,32,0.14)] group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeSector}
                    src={current.photo}
                    alt={current.alt}
                    loading="lazy"
                    decoding="async"
                    initial={reduced ? { opacity: 1 } : { opacity: 0.35, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0.35 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`badge-${activeSector}`}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.25 }}
                    className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2.5"
                  >
                    <span className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center shrink-0">
                      <i className="fa-solid fa-check text-[11px]" />
                    </span>
                    <span className="text-xs font-sub font-bold text-[#0B1220]">
                      {current.badgeText}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Tilt3DCard>
          </KineticReveal>

          {/* Colonne Droite : Copywriting original Oresto + Calculateur d'économie */}
          <KineticReveal direction="right" className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-sub font-bold text-[#FF6B00] mb-2">
                {current.situationTitle}
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0B1220] tracking-[-0.025em] leading-[1.1] mb-4">
                Ce que les intermédiaires et les appels te coûtent chaque mois.
              </h2>
              <p className="text-base text-[#4B5563] font-sub leading-relaxed">
                {current.copy}
              </p>
            </div>

            {/* Calculateur clair sur fond doux */}
            <div className="rounded-2xl bg-[#F5F7FA] border border-zinc-200/70 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <span className="text-xs font-sub font-bold text-[#0B1220]">
                  Marge récupérée face aux intermédiaires ({Math.round(current.rate * 100)}%)
                </span>
                <span className="font-mono-data text-xs font-bold text-[#FF6B00]">
                  {weeklyVolume} {current.unit}
                </span>
              </div>

              <input
                type="range"
                min={10}
                max={150}
                step={5}
                value={weeklyVolume}
                onChange={(e) => setWeeklyVolume(Number(e.target.value))}
                aria-label="Volume hebdomadaire estimé"
                className="w-full accent-[#FF6B00] cursor-pointer mb-4"
              />

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white border border-zinc-200/70 p-3.5">
                  <span className="text-[11px] font-sub text-[#4B5563] block">
                    Abonnement Oresto fixe
                  </span>
                  <span className="font-mono-data font-bold text-base sm:text-lg text-[#0B1220]">
                    5 000 F / mois
                  </span>
                </div>
                <div className="rounded-xl bg-white border border-emerald-200 p-3.5">
                  <span className="text-[11px] font-sub text-[#059669] block font-semibold">
                    Net sauvé chaque mois
                  </span>
                  <AnimatedNumber
                    value={netSaved}
                    prefix="+"
                    suffix=" F"
                    className="font-mono-data font-bold text-base sm:text-lg text-[#059669]"
                  />
                </div>
              </div>
            </div>

            <div>
              <Link
                to={`/register?sector=${activeSector}`}
                className="inline-flex items-center gap-2 text-sm font-sub font-bold text-[#FF6B00] hover:text-[#E05A00] transition-colors group"
              >
                <span>Lancer mon essai gratuit de 14 jours</span>
                <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </KineticReveal>
        </div>
      </div>
    </section>
  );
}

export default LandingProblem;
