import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ShineOverlay, Tilt3DCard } from "./MotionPrimitives";

export type BusinessSector = "restaurant" | "ecommerce" | "hotel";

interface LandingHeroProps {
  activeSector: BusinessSector;
  onSelectSector: (sector: BusinessSector) => void;
}

const HERO_SECTORS: {
  id: BusinessSector;
  label: string;
  headlineLines: string[];
  subtitle: string;
  photo: string;
  alt: string;
  receiptAmount: string;
  receiptChannel: string;
  activityBadge: string;
}[] = [
  {
    id: "restaurant",
    label: "Restaurants",
    headlineLines: ["Vends tes plats", "sans appel", "ni commission."],
    subtitle:
      "Tes clients scannent à table ou commandent via ton lien, paient par MTN MoMo, Moov ou Celtiis et envoient le ticket droit en cuisine.",
    photo: "/photos/merchant-restaurant.jpg",
    alt: "Restauratrice béninoise souriante gérant ses commandes Oresto derrière son comptoir",
    receiptAmount: "+4 500 FCFA encaissés",
    receiptChannel: "Table 04 · MTN MoMo Direct · 0% retenu",
    activityBadge: "Restauration & Maquis",
  },
  {
    id: "ecommerce",
    label: "Boutiques",
    headlineLines: ["Ta boutique", "ouverte et encaissée", "24h/24."],
    subtitle:
      "Fini les 50 messages WhatsApp pour donner le prix et vérifier le stock. Partage un seul lien : tes clientes choisissent et paient en 3 clics.",
    photo: "/photos/merchant-boutique.jpg",
    alt: "Gérante de boutique de mode souriante dans son atelier ensoleillé",
    receiptAmount: "+22 000 FCFA encaissés",
    receiptChannel: "Ensemble Wax (L) · Moov Money · Stock à jour",
    activityBadge: "Boutiques & Prêt-à-porter",
  },
  {
    id: "hotel",
    label: "Hôtels",
    headlineLines: ["Remplis tes chambres", "sans céder 20%", "aux plateformes."],
    subtitle:
      "Affiche tes disponibilités en temps réel, encaisse tes acomptes par Mobile Money ou carte bancaire et confirme chaque séjour automatiquement.",
    photo: "/photos/merchant-hotel.jpg",
    alt: "Directrice d'hôtel et résidence accueillant ses clients dans une réception lumineuse",
    receiptAmount: "+80 000 FCFA d'acompte",
    receiptChannel: "Suite Lagune · Celtiis Cash · 0% frais OTA",
    activityBadge: "Hôtels & Résidences meublées",
  },
];

export default function LandingHero({ activeSector, onSelectSector }: LandingHeroProps) {
  const reduced = useReducedMotion();
  const current = HERO_SECTORS.find((s) => s.id === activeSector) ?? HERO_SECTORS[0];

  return (
    <section className="relative bg-white min-h-[calc(100dvh-16px)] flex items-center pt-24 pb-12 sm:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Colonne Gauche (6 cols) : Typographie sculpturale claire */}
          <div className="lg:col-span-6 text-center lg:text-left">
            {/* Sélecteur léger de secteur */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F5F7FA] border border-zinc-200/80 mb-7">
              {HERO_SECTORS.map((sec) => {
                const isSelected = sec.id === activeSector;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => onSelectSector(sec.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-sub font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                      isSelected ? "text-white" : "text-[#4B5563] hover:text-[#0B1220]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-sector"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#FF6B00] shadow-braised"
                      />
                    )}
                    <span className="relative z-10">{sec.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Grand H1 net Navy-Ink avec révélation masquée ligne par ligne */}
            <AnimatePresence mode="wait">
              <motion.h1
                key={`h1-${current.id}`}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="font-display font-extrabold text-[36px] sm:text-[50px] lg:text-[56px] text-[#0B1220] tracking-[-0.03em] leading-[1.06] mb-5 [perspective:900px]"
              >
                {current.headlineLines.map((line, idx) => (
                  <span key={line} className="block overflow-hidden">
                    <motion.span
                      className="block origin-bottom"
                      variants={{
                        hidden: reduced ? { opacity: 1 } : { y: "105%", rotateX: -20, opacity: 0 },
                        visible: reduced
                          ? { opacity: 1 }
                          : {
                              y: "0%",
                              rotateX: 0,
                              opacity: 1,
                              transition: {
                                duration: 0.5,
                                delay: idx * 0.08,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            },
                        exit: reduced
                          ? { opacity: 0 }
                          : {
                              y: "-40%",
                              opacity: 0,
                              transition: { duration: 0.18, ease: "easeIn" },
                            },
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={`sub-${current.id}`}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, delay: 0.1 }}
                className="text-base sm:text-[17px] text-[#4B5563] font-sub leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
              >
                {current.subtitle}
              </motion.p>
            </AnimatePresence>

            {/* Boutons principaux */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-5">
              <motion.div
                className="w-full sm:w-auto"
                whileHover={reduced ? undefined : { scale: 1.02 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
              >
                <Link
                  to={`/register?sector=${activeSector}`}
                  className="relative overflow-hidden w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#FF6B00] hover:bg-[#E05A00] text-white font-sub font-bold text-sm sm:text-[15px] shadow-braised transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF6B00]"
                >
                  <ShineOverlay />
                  <span className="relative z-10">Démarrer 14 jours gratuits</span>
                </Link>
              </motion.div>

              <a
                href="#simulation"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-[#F5F7FA] text-[#0B1220] font-sub font-bold text-sm sm:text-[15px] border border-zinc-200 transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
              >
                <span>Voir les vrais écrans</span>
                <i className="fa-solid fa-arrow-down text-xs text-[#FF6B00]" />
              </a>
            </div>

            {/* Lien partenaire sobre */}
            <div className="text-center lg:text-left">
              <Link
                to="/devenir-prestataire"
                className="text-xs font-sub font-semibold text-[#4B5563] hover:text-[#FF6B00] underline underline-offset-4 transition-colors"
              >
                Devenir apporteur d'affaires (20% de commission récurrente)
              </Link>
            </div>
          </div>

          {/* Colonne Droite (6 cols) : Photo lifestyle ensoleillée dans Tilt3DCard + pilule flottante */}
          <div className="lg:col-span-6">
            <Tilt3DCard
              maxTilt={5}
              glowColor="rgba(255, 107, 0, 0.14)"
              className="rounded-[30px] max-w-xl mx-auto"
            >
              <div className="relative rounded-[30px] overflow-hidden bg-[#F5F7FA] shadow-[0_24px_60px_-20px_rgba(11,18,32,0.16)] aspect-[4/4.2] max-h-[540px] w-full group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.photo}
                    alt={current.alt}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    initial={reduced ? { opacity: 1 } : { opacity: 0.35, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0.35 }}
                    transition={{ duration: 0.38, ease: "easeOut" }}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </AnimatePresence>

                {/* Badge activité en haut à droite */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`badge-${current.id}`}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    animate={
                      reduced
                        ? { opacity: 1 }
                        : { opacity: 1, y: [0, -4, 0] }
                    }
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={
                      reduced
                        ? { duration: 0.2 }
                        : {
                            opacity: { duration: 0.25 },
                            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                          }
                    }
                    className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-full px-3.5 py-1.5 shadow-md border border-white flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
                    <span className="text-[11px] font-sub font-bold text-[#0B1220]">
                      {current.activityBadge}
                    </span>
                  </motion.div>
                </AnimatePresence>

                {/* Unique pilule blanche de confirmation paiement en bas à gauche */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`pill-${current.id}`}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                    animate={
                      reduced
                        ? { opacity: 1 }
                        : { opacity: 1, y: [0, -6, 0] }
                    }
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    transition={
                      reduced
                        ? { duration: 0.2 }
                        : {
                            opacity: { duration: 0.28 },
                            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                          }
                    }
                    className="absolute bottom-5 left-5 right-5 sm:right-auto bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-[0_12px_32px_rgba(11,18,32,0.14)] border border-white flex items-center gap-3"
                  >
                    <span className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center shrink-0">
                      <i className="fa-solid fa-check text-xs" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono-data font-bold text-sm text-[#0B1220] leading-tight">
                        {current.receiptAmount}
                      </p>
                      <p className="text-xs font-sub text-[#4B5563] truncate">
                        {current.receiptChannel}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}

export { LandingHero };
