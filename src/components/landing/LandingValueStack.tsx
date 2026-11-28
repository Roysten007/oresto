import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import type { BusinessSector } from "./LandingHero";
import { KineticReveal, Tilt3DCard, AnimatedNumber } from "./MotionPrimitives";
import { Check, Zap } from "lucide-react";

const PRICING_TIERS = [
  {
    id: "mensuel",
    name: "Mensuel",
    badge: null,
    desc: "Pour tester sans engagement et digitaliser ton activité rapidement.",
    price: 5000,
    periodText: "FCFA / mois / établissement",
    perStoreText: "Sans engagement · Résiliable à tout moment",
    features: [
      "Vitrine web & QR Codes HD personnalisés",
      "Catalogue produits / Menu / Réservations en ligne",
      "Commandes directes reçues sur WhatsApp",
      "Encaissements Mobile Money 100% directs (0% commission Oresto)",
      "Paiements MTN, Moov et Celtiis Cash",
      "Tableau de bord gérant & assistant IA IZA 24h/24",
    ],
  },
  {
    id: "annuel",
    name: "Annuel",
    badge: "ÉCONOMISEZ 10 000 FCFA",
    desc: "Le choix des commerces installés qui veulent sécuriser leur tarif toute l'année.",
    price: 50000,
    periodText: "FCFA / an / établissement",
    perStoreText: "Soit ~4 167 FCFA / mois · 2 mois offerts",
    features: [
      "Tous les avantages de la formule mensuelle",
      "2 mois d'abonnement offerts (10 000 FCFA économisés)",
      "Vitrines web multi-établissements sur 1 seul compte",
      "Badge vérifié & indexation Google prioritaire",
      "Accompagnement & support prioritaire WhatsApp 7j/7",
    ],
  },
];

export function LandingValueStack({ activeSector }: { activeSector: BusinessSector }) {
  const reduced = useReducedMotion();

  return (
    <section id="tarifs" className="py-20 sm:py-28 bg-white border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up" className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold text-[#FF6B00] mb-2 uppercase tracking-wider">
            Tarification simple
          </p>
          <h2 className="font-extrabold text-3xl sm:text-4xl text-[#0B1220] tracking-tight leading-tight">
            Un abonnement fixe. 0% sur ton chiffre d&apos;affaires.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563]">
            Démarre avec <strong className="text-[#0B1220]">14 jours d&apos;essai complet offerts</strong>, sans carte bancaire ni avancement.
          </p>
        </KineticReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const featured = tier.id === "annuel";
            return (
              <KineticReveal key={tier.id} direction="up" delay={idx * 0.08}>
                <Tilt3DCard maxTilt={4} glowColor={featured ? "rgba(255, 107, 0, 0.18)" : "rgba(11, 18, 32, 0.06)"} className="h-full rounded-[28px]">
                  <div
                    className={`h-full rounded-[28px] p-7 sm:p-8 flex flex-col justify-between relative ${
                      featured
                        ? "bg-[#F5F7FA] border-2 border-[#FF6B00]"
                        : "bg-white border border-zinc-200/90"
                    }`}
                  >
                    {tier.badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF6B00] text-white text-[10px] font-mono font-bold px-3.5 py-1 rounded-full whitespace-nowrap">
                        {tier.badge}
                      </div>
                    )}

                    <div>
                      <div className="mb-5">
                        <h3 className="font-extrabold text-xl text-[#0B1220] mb-1">{tier.name}</h3>
                        <p className="text-xs text-[#4B5563] leading-relaxed">{tier.desc}</p>
                      </div>

                      <div className={`p-5 rounded-2xl border mb-6 text-center ${featured ? "bg-white border-[#FF6B00]/30" : "bg-white border-zinc-200/70"}`}>
                        <span className="text-[11px] font-bold text-[#059669] block mb-1">
                          14 jours gratuits (0 FCFA)
                        </span>
                        <div className="flex items-baseline justify-center gap-1.5 my-1">
                          <span className="font-mono text-4xl font-bold text-[#0B1220]">
                            {tier.price.toLocaleString("fr-FR")}
                          </span>
                          <span className="text-xs font-semibold text-[#4B5563]">{tier.periodText}</span>
                        </div>
                        <p className="text-xs font-bold text-[#FF6B00] mt-1">{tier.perStoreText}</p>
                      </div>

                      <ul className="space-y-2.5 mb-8 text-xs font-medium text-[#0B1220]">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check size={14} className="text-[#FF6B00] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <Link
                        to={`/register?sector=${activeSector}`}
                        className={`relative overflow-hidden w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-colors flex items-center justify-center gap-2 ${
                          featured
                            ? "bg-[#FF6B00] hover:bg-[#E05A00] text-white shadow-[0_10px_25px_-5px_rgba(255,107,0,0.35)]"
                            : "bg-[#0B1220] hover:bg-zinc-800 text-white"
                        }`}
                      >
                        <span>Démarrer 14 jours gratuits</span>
                        <Zap size={14} />
                      </Link>
                      <p className="text-center text-[11px] text-[#4B5563] mt-2.5">
                        Sans carte bancaire · Résiliable en 1 clic
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </KineticReveal>
            );
          })}
        </div>

        <div className="mt-10 max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs text-[#4B5563] bg-[#F5F7FA] border border-zinc-200/70 rounded-2xl p-4">
            <strong className="text-[#0B1220]">Multi-établissements :</strong> 9 000 F/mois pour 2 établissements, 12 000 F/mois pour 3 — gérés sous un seul compte.
          </p>
          <p className="text-xs text-[#4B5563]">
            Une question ?{" "}
            <a
              href="https://wa.me/2290143405361?text=Bonjour%20Oresto%2C%20je%20souhaite%20des%20informations%20sur%20les%20tarifs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6B00] font-bold hover:underline"
            >
              Écris-nous sur WhatsApp (+229 01 43 40 53 61)
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default LandingValueStack;
