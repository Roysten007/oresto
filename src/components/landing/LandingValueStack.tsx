import React from "react";
import { Link } from "react-router-dom";
import type { BusinessSector } from "./LandingHero";
import { KineticReveal, ShineOverlay, Tilt3DCard } from "./MotionPrimitives";

interface LandingValueStackProps {
  activeSector: BusinessSector;
}

const PRICING_TIERS = [
  {
    id: "mensuel",
    name: "Formule Mensuelle",
    isPopular: false,
    desc: "Pour digitaliser ton point de vente rapidement sans aucun engagement sur la durée.",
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
    name: "Formule Annuelle",
    badge: "2 MOIS OFFERTS · ÉCONOMIE DE 10 000 F",
    isPopular: true,
    desc: "Le choix des commerces installés qui veulent sécuriser leur tarif toute l'année.",
    price: 50000,
    periodText: "FCFA / an / établissement",
    perStoreText: "Soit ~4 167 FCFA / mois au lieu de 60 000 FCFA",
    features: [
      "Tous les avantages de la formule mensuelle",
      "2 mois d'abonnement offerts (10 000 FCFA économisés)",
      "Vitrines web multi-établissements depuis un seul compte",
      "Encaissements MoMo 100% directs (0% de commission Oresto)",
      "Badge vérifié & indexation Google prioritaire",
      "Accompagnement & support prioritaire WhatsApp 7j/7",
    ],
  },
];

export function LandingValueStack({ activeSector }: LandingValueStackProps) {
  return (
    <section id="tarifs" className="py-16 sm:py-24 bg-white border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up" className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-sub font-bold text-[#FF6B00] mb-2">
            Tarification transparente
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B1220] tracking-[-0.025em] leading-tight">
            Un abonnement fixe et transparent, 0% sur ton chiffre d'affaires.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] font-sub">
            Démarre avec <strong>14 jours d'essai complet offerts</strong>, sans renseigner de carte bancaire ni avancer 1 franc.
          </p>
        </KineticReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            const featured = tier.isPopular;
            return (
              <KineticReveal key={tier.id} direction="up" delay={idx * 0.08}>
                <Tilt3DCard
                  maxTilt={4}
                  glowColor={featured ? "rgba(255, 107, 0, 0.16)" : "rgba(11, 18, 32, 0.08)"}
                  className="h-full rounded-[28px]"
                >
                  <div
                    className={`h-full rounded-[28px] p-7 sm:p-8 flex flex-col justify-between relative ${
                      featured
                        ? "bg-[#F5F7FA] border-2 border-[#FF6B00] shadow-[0_20px_50px_-20px_rgba(255,107,0,0.18)]"
                        : "bg-white border border-zinc-200/90"
                    }`}
                  >
                    {tier.badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF6B00] text-white text-[10px] font-mono-data font-bold px-3.5 py-1 rounded-full whitespace-nowrap shadow-sm">
                        {tier.badge}
                      </div>
                    )}

                    <div>
                      <div className="mb-5">
                        <h3 className="font-display font-extrabold text-xl text-[#0B1220] mb-1.5">
                          {tier.name}
                        </h3>
                        <p className="text-xs text-[#4B5563] font-sub leading-relaxed">
                          {tier.desc}
                        </p>
                      </div>

                      <div className="p-5 rounded-2xl bg-white border border-zinc-200/70 mb-6 text-center">
                        <span className="text-[11px] font-sub font-bold text-[#059669] block mb-1">
                          14 jours gratuits (0 FCFA)
                        </span>
                        <div className="flex items-baseline justify-center gap-1.5 my-1">
                          <span className="font-mono-data text-4xl font-bold text-[#0B1220]">
                            {tier.price.toLocaleString("fr-FR")}
                          </span>
                          <span className="text-xs font-sub font-semibold text-[#4B5563]">
                            {tier.periodText}
                          </span>
                        </div>
                        <p className="text-xs font-sub font-bold text-[#FF6B00] mt-1">
                          {tier.perStoreText}
                        </p>
                      </div>

                      <ul className="space-y-2.5 mb-8 text-xs font-sub font-medium text-[#0B1220]">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <i className="fa-solid fa-check text-[#FF6B00] text-xs shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <Link
                        to={`/register?sector=${activeSector}`}
                        className={`relative overflow-hidden w-full py-3.5 px-6 rounded-2xl font-sub font-bold text-sm transition-colors flex items-center justify-center gap-2 ${
                          featured
                            ? "bg-[#FF6B00] hover:bg-[#E05A00] text-white shadow-braised"
                            : "bg-[#0B1220] hover:bg-zinc-800 text-white"
                        }`}
                      >
                        {featured && <ShineOverlay />}
                        <span className="relative z-10">Démarrer 14 jours gratuits</span>
                        <i className="fa-solid fa-arrow-right relative z-10 text-xs" />
                      </Link>
                      <p className="text-center text-[11px] text-[#4B5563] mt-2.5 font-sub">
                        Sans carte bancaire · Résiliable en 1 clic
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </KineticReveal>
            );
          })}
        </div>

        <div className="mt-8 max-w-2xl mx-auto text-center space-y-3">
          <p className="text-xs text-[#4B5563] font-sub bg-[#F5F7FA] border border-zinc-200/70 rounded-2xl p-4">
            <strong className="text-[#0B1220]">Multi-établissements :</strong> 9 000 FCFA/mois pour 2 établissements, 12 000 FCFA/mois pour 3 — gérés sous un seul compte.
          </p>
          <p className="text-xs text-[#4B5563] font-sub">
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
