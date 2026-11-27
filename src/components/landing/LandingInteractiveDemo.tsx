import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { BusinessSector } from "./LandingHero";
import {
  AnimatedNumber,
  KineticReveal,
  ScrollPerspectiveStage,
  ShineOverlay,
  Tilt3DCard,
} from "./MotionPrimitives";

interface LandingInteractiveDemoProps {
  activeSector: BusinessSector;
  onSelectSector?: (sector: BusinessSector) => void;
}

type InterfaceTab = BusinessSector | "apporteur";

interface InterfaceConfig {
  id: InterfaceTab;
  label: string;
  icon: string;
  url: string;
  screenshot: string;
  alt: string;
  caption: string;
  baseRevenue: number;
  simLabel: string;
  simAmount: number;
  simChannel: string;
}

const INTERFACES: InterfaceConfig[] = [
  {
    id: "restaurant",
    label: "Restaurant & Maquis",
    icon: "fa-solid fa-utensils",
    url: "oresto.app/resto/tableau-de-bord",
    screenshot: "/screenshots/dashboard-restaurant.png",
    alt: "Véritable tableau de bord Oresto Restaurant avec suivi des commandes, cuisine et encaissements MoMo",
    caption:
      "Menu QR Code par table, envoi instantané des tickets en cuisine et suivi des livreurs en temps réel.",
    baseRevenue: 138000,
    simLabel: "Poulet Braisé & Alloco (Table 04)",
    simAmount: 4500,
    simChannel: "MTN MoMo Direct",
  },
  {
    id: "ecommerce",
    label: "Boutique & Mode",
    icon: "fa-solid fa-bag-shopping",
    url: "oresto.app/boutique/commandes",
    screenshot: "/screenshots/dashboard-boutique.png",
    alt: "Véritable tableau de bord Oresto Boutique avec catalogue, stocks et ventes Mobile Money",
    caption:
      "Catalogue photo avec tailles et couleurs, décompte automatique du stock et paiement validé avant expédition.",
    baseRevenue: 215000,
    simLabel: "Ensemble Wax Moderne (Taille L)",
    simAmount: 22000,
    simChannel: "Moov Money Direct",
  },
  {
    id: "hotel",
    label: "Hôtel & Résidence",
    icon: "fa-solid fa-hotel",
    url: "oresto.app/hotel/reservations",
    screenshot: "/screenshots/dashboard-hotel.png",
    alt: "Véritable tableau de bord Oresto Hôtel & Résidence avec disponibilités chambres et acomptes directs",
    caption:
      "Calendrier de disponibilités en direct, fiches suites & studios et encaissement des acomptes sans frais OTA.",
    baseRevenue: 320000,
    simLabel: "Suite Vue Lagune · Acompte 2 nuits",
    simAmount: 80000,
    simChannel: "Celtiis Cash Direct",
  },
  {
    id: "apporteur",
    label: "Espace Partenaire",
    icon: "fa-solid fa-handshake",
    url: "oresto.app/partenaire/commissions",
    screenshot: "/screenshots/dashboard-apporteur.png",
    alt: "Véritable espace Partenaire Oresto affichant les commerçants parrainés et commissions de 20%",
    caption:
      "Suivi transparent des établissements parrainés, renouvellements mensuels et virements automatiques de 20 %.",
    baseRevenue: 45000,
    simLabel: "Commission mensuelle · Saveurs du Bénin",
    simAmount: 1000,
    simChannel: "Virement Partenaire 20%",
  },
];

export default function LandingInteractiveDemo({
  activeSector,
  onSelectSector,
}: LandingInteractiveDemoProps) {
  const reduced = useReducedMotion();
  const [selectedTab, setSelectedTab] = useState<InterfaceTab>(activeSector);
  const [simCount, setSimCount] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedTab(activeSector);
    setSimCount(0);
    setShowToast(false);
  }, [activeSector]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const current = INTERFACES.find((item) => item.id === selectedTab) ?? INTERFACES[0];
  const currentRevenue = current.baseRevenue + simCount * current.simAmount;

  const handleSelectTab = (tab: InterfaceTab) => {
    setSelectedTab(tab);
    setSimCount(0);
    setShowToast(false);
    if (tab !== "apporteur" && onSelectSector) {
      onSelectSector(tab);
    }
  };

  const handleSimulateOrder = () => {
    setSimCount((prev) => prev + 1);
    setShowToast(true);
  };

  return (
    <section id="simulation" className="py-16 sm:py-24 bg-[#F5F7FA] border-y border-zinc-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up" className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-sub font-bold text-[#FF6B00] mb-2">
            Les vraies interfaces de la plateforme
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] text-[#0B1220] tracking-[-0.025em] leading-[1.08] mb-4">
            Découvre les vrais tableaux de bord Oresto en direct.
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563] font-sub leading-relaxed">
            Pas d'illustration approximative : inspecte les véritables écrans utilisés chaque jour par les restaurants, boutiques, résidences et apporteurs d'affaires sur Oresto.
          </p>
        </KineticReveal>

        {/* Sélecteur 4 onglets */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {INTERFACES.map((item) => {
            const isActive = item.id === selectedTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`relative px-4 py-2.5 rounded-full text-xs sm:text-sm font-sub font-bold transition-colors border flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                  isActive
                    ? "text-white border-[#FF6B00]"
                    : "bg-white text-[#4B5563] border-zinc-200 hover:text-[#0B1220] hover:border-zinc-300"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="real-screen-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#FF6B00] shadow-braised"
                  />
                )}
                <i className={`${item.icon} relative z-10 text-xs`} />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scène de démonstration avec vraie capture non rognée (720/411) */}
        <ScrollPerspectiveStage className="max-w-5xl mx-auto">
          <Tilt3DCard maxTilt={4} glowColor="rgba(255, 107, 0, 0.14)" className="rounded-[28px]">
            <div className="rounded-[28px] bg-white border border-zinc-200/90 shadow-[0_28px_70px_-24px_rgba(11,18,32,0.18)] overflow-hidden">
              {/* Barre navigateur claire + bouton Agrandir */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#F9FAFB] border-b border-zinc-200/80">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>

                <div className="flex-1 max-w-md mx-auto bg-white border border-zinc-200/90 rounded-lg px-3 py-1 flex items-center justify-center gap-2 min-w-0">
                  <i className="fa-solid fa-lock text-[10px] text-[#059669] shrink-0" />
                  <span className="font-mono-data text-[11px] text-[#4B5563] truncate">
                    {current.url}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#0B1220] text-[#0B1220] hover:text-white border border-zinc-200 text-xs font-sub font-bold transition-colors flex items-center gap-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
                >
                  <i className="fa-solid fa-expand text-[11px]" />
                  <span>Agrandir</span>
                </button>
              </div>

              {/* Capture réelle complète aspect-[720/411] */}
              <div className="relative bg-white aspect-[720/411] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.screenshot}
                    alt={current.alt}
                    loading="lazy"
                    decoding="async"
                    initial={reduced ? { opacity: 1 } : { opacity: 0.25, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0.25 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    onClick={() => setLightboxOpen(true)}
                    className="w-full h-full object-contain bg-white cursor-zoom-in"
                  />
                </AnimatePresence>

                {/* Toast dynamique d'encaissement simulé */}
                <AnimatePresence>
                  {showToast && (
                    <motion.div
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="absolute bottom-4 right-4 bg-[#0B1220] text-white rounded-2xl px-4 py-3 shadow-2xl border border-white/10 flex items-center gap-3 max-w-xs sm:max-w-sm"
                    >
                      <span className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-bolt text-xs" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono-data font-bold text-xs sm:text-sm text-white">
                          +{current.simAmount.toLocaleString("fr-FR")} FCFA reçus
                        </p>
                        <p className="text-[11px] font-sub text-zinc-300 truncate">
                          {current.simLabel} · {current.simChannel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowToast(false)}
                        aria-label="Fermer la notification"
                        className="text-zinc-400 hover:text-white ml-1"
                      >
                        <i className="fa-solid fa-xmark text-xs" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Barre interactive en bas du lecteur : Simulation + Recette live */}
              <div className="px-5 sm:px-7 py-4 bg-[#F9FAFB] border-t border-zinc-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm font-sub text-[#4B5563] max-w-xl">
                  {current.caption}
                </p>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200/90 flex items-center gap-2">
                    <span className="text-[11px] font-sub text-[#4B5563]">Caisse du jour :</span>
                    <AnimatedNumber
                      value={currentRevenue}
                      suffix=" F"
                      className="font-mono-data font-bold text-sm text-[#059669]"
                    />
                  </div>

                  <motion.button
                    type="button"
                    whileHover={reduced ? undefined : { scale: 1.02 }}
                    whileTap={reduced ? undefined : { scale: 0.97 }}
                    onClick={handleSimulateOrder}
                    className="relative overflow-hidden px-4 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#E05A00] text-white text-xs font-sub font-bold shadow-braised transition-colors flex items-center gap-2"
                  >
                    <ShineOverlay />
                    <i className="fa-solid fa-plus relative z-10 text-[11px]" />
                    <span className="relative z-10">
                      Simuler un encaissement (+{current.simAmount.toLocaleString("fr-FR")} F)
                    </span>
                  </motion.button>

                  {selectedTab !== "apporteur" && (
                    <Link
                      to={`/register?sector=${selectedTab}`}
                      className="text-xs font-sub font-bold text-[#0B1220] hover:text-[#FF6B00] underline underline-offset-4 px-1"
                    >
                      Ouvrir cet espace
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </ScrollPerspectiveStage>
      </div>

      {/* Modale Lightbox plein écran */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-[#0B1220]/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label={`Aperçu agrandi : ${current.label}`}
          >
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20"
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#F9FAFB] border-b border-zinc-200">
                <div className="flex items-center gap-2.5 min-w-0">
                  <i className={`${current.icon} text-[#FF6B00] text-sm`} />
                  <span className="font-display font-bold text-sm text-[#0B1220] truncate">
                    {current.label} — {current.url}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Fermer l'aperçu agrandi"
                  className="w-8 h-8 rounded-full bg-white hover:bg-zinc-100 border border-zinc-200 text-[#0B1220] flex items-center justify-center transition-colors"
                >
                  <i className="fa-solid fa-xmark text-sm" />
                </button>
              </div>
              <div className="bg-white aspect-[720/411] w-full">
                <img
                  src={current.screenshot}
                  alt={current.alt}
                  className="w-full h-full object-contain bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export { LandingInteractiveDemo };
