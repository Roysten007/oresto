import React from "react";
import { KineticReveal } from "./MotionPrimitives";

interface ReviewItem {
  id: string;
  name: string;
  role: string;
  business: string;
  location: string;
  sector: string;
  initials: string;
  badgeStyle: string;
  quote: string;
  highlightMetric: string;
  metricLabel: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "resto",
    name: "Aminata Sawadogo",
    role: "Gérante",
    business: "Saveurs du Bénin (Restaurant & Grillades)",
    location: "Cotonou · Haie Vive",
    sector: "Restaurant",
    initials: "AS",
    badgeStyle: "bg-[#FFF3E8] text-[#E05A00]",
    quote:
      "Avant, mon équipe passait le coup de feu de midi à épeler les prix au téléphone. Avec Oresto, les clients scannent le QR code ou cliquent sur notre bio Instagram, commandent et paient par MTN MoMo. On ne verse plus un seul franc de commission aux intermédiaires.",
    highlightMetric: "+180 000 F",
    metricLabel: "économisés le 1er mois",
  },
  {
    id: "boutique",
    name: "Koffi Mensah",
    role: "Fondateur",
    business: "KiffStyle Store (Mode & Prêt-à-porter)",
    location: "Cotonou · Cadjehoun",
    sector: "Boutique",
    initials: "KM",
    badgeStyle: "bg-purple-50 text-purple-700",
    quote:
      "Je perdais un temps fou à répondre à 50 messages WhatsApp par jour et à vérifier des captures MoMo. Aujourd'hui, mon catalogue est à jour avec les stocks restants. Le client valide en 3 clics et je m'occupe juste d'expédier les colis.",
    highlightMetric: "3h gagnées",
    metricLabel: "chaque jour",
  },
  {
    id: "hotel",
    name: "Clarisse Agbo",
    role: "Propriétaire",
    business: "Résidence Palmier Royal (Meublés & Suites)",
    location: "Fidjrossè · Plage",
    sector: "Hôtel & Résidence",
    initials: "CA",
    badgeStyle: "bg-sky-50 text-sky-700",
    quote:
      "Payer 20% de commission sur chaque nuitée aux plateformes internationales diminuait fortement notre rentabilité. Avec Oresto, les clients de la diaspora et les voyageurs locaux réservent en direct avec un acompte par Mobile Money.",
    highlightMetric: "0% retenu",
    metricLabel: "sur les nuitées",
  },
  {
    id: "partenaire",
    name: "Marc Dossou",
    role: "Apporteur d'Affaires",
    business: "Partenaire Indépendant Oresto",
    location: "Calavi · Arconville",
    sector: "Partenaire",
    initials: "MD",
    badgeStyle: "bg-emerald-50 text-[#059669]",
    quote:
      "J'ai recommandé Oresto à quelques restaurateurs et commerçants de mon entourage. Ils sont tous passés sur l'abonnement après leurs 14 jours d'essai. Chaque mois, je reçois mes 20% de commissions par virement MoMo.",
    highlightMetric: "20% récurrents",
    metricLabel: "chaque mois à vie",
  },
];

export default function LandingReviews() {
  return (
    <section id="avis" className="py-16 sm:py-24 bg-[#F5F7FA] border-t border-zinc-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up" className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-sub font-bold text-[#FF6B00] mb-2">
            Retours de terrain
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B1220] tracking-[-0.025em] leading-tight">
            Ce que disent les commerçants qui encaissent avec Oresto.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] font-sub">
            Restaurateurs, gérants de boutiques, résidences meublées et apporteurs d'affaires racontent leur passage à l'encaissement direct.
          </p>
        </KineticReveal>
      </div>

      {/* Marquee défilant infini avec pause au survol */}
      <div className="relative w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#F5F7FA] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#F5F7FA] to-transparent z-10"
        />

        <div className="flex w-max items-stretch animate-scroll-left">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-stretch gap-6 pr-6"
            >
              {REVIEWS.map((review) => (
                <article
                  key={`${dup}-${review.id}`}
                  className="w-[310px] sm:w-[390px] shrink-0 bg-white rounded-[24px] p-6 sm:p-7 border border-zinc-200/80 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-16px_rgba(11,18,32,0.16)] hover:border-[#FF6B00]/40 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-sub font-bold ${review.badgeStyle}`}
                      >
                        {review.sector}
                      </span>
                      <div
                        className="flex items-center gap-1 text-amber-400 text-xs"
                        aria-label="5 étoiles sur 5"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <i key={i} className="fa-solid fa-star" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#0B1220] font-sub leading-relaxed">
                      « {review.quote} »
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-xs shrink-0 ${review.badgeStyle}`}
                      >
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-display font-bold text-sm text-[#0B1220] truncate">
                            {review.name}
                          </h3>
                          <i className="fa-solid fa-circle-check text-[#059669] text-xs shrink-0" />
                        </div>
                        <p className="text-xs text-[#4B5563] font-sub truncate">
                          {review.business} · {review.location}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono-data font-bold text-sm text-[#FF6B00] block">
                        {review.highlightMetric}
                      </span>
                      <span className="text-[11px] font-sub text-[#4B5563]">
                        {review.metricLabel}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
