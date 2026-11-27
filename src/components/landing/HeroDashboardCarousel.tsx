import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { BusinessSector } from "./LandingHero";
import { ScrollPerspectiveStage } from "./MotionPrimitives";

export interface DashboardScreenshot {
  id: string;
  sectorKey?: BusinessSector;
  tabLabel: string;
  title: string;
  sectorBadge: string;
  sectorIcon: string;
  urlPill: string;
  statusBadge: string;
  src: string;
  mobileSrc: string;
  alt: string;
  chips: string[];
}

const DASHBOARDS: DashboardScreenshot[] = [
  {
    id: "restaurant",
    sectorKey: "restaurant",
    tabLabel: "Restaurant & Maquis",
    title: "Tableau de bord restaurant & fast-food",
    sectorBadge: "Restaurant",
    sectorIcon: "fa-utensils",
    urlPill: "oresto.app/resto/commandes-live",
    statusBadge: "Cuisine ouverte • MoMo direct",
    src: "/screenshots/dashboard-restaurant.jpg",
    mobileSrc: "/screenshots/dashboard-restaurant-mobile.jpg",
    alt: "Tableau de bord Restaurant Oresto - Commandes en direct, suivi cuisine et encaissements Mobile Money",
    chips: ["Tickets cuisine en direct", "QR Codes par table", "0% commission Oresto"],
  },
  {
    id: "boutique",
    sectorKey: "ecommerce",
    tabLabel: "Boutique & Mode",
    title: "Tableau de bord e-commerce & vente en ligne",
    sectorBadge: "Boutique",
    sectorIcon: "fa-bag-shopping",
    urlPill: "oresto.app/boutique/expeditions",
    statusBadge: "Boutique ouverte • Stocks synchronisés",
    src: "/screenshots/dashboard-boutique.jpg",
    mobileSrc: "/screenshots/dashboard-boutique-mobile.jpg",
    alt: "Tableau de bord E-commerce Oresto - Ventes boutique, suivi des colis, alertes stock critique",
    chips: ["Alertes stock critique", "Variantes tailles & couleurs", "Suivi des colis"],
  },
  {
    id: "hotel",
    sectorKey: "hotel",
    tabLabel: "Hôtel & Résidence",
    title: "Tableau de bord hôtel & résidences meublées",
    sectorBadge: "Hôtel & résidence",
    sectorIcon: "fa-hotel",
    urlPill: "oresto.app/hotel/reservations",
    statusBadge: "Réception ouverte • Calendrier temps réel",
    src: "/screenshots/dashboard-hotel.jpg",
    mobileSrc: "/screenshots/dashboard-hotel-mobile.jpg",
    alt: "Tableau de bord Hôtel Oresto - Gestion des nuitées, arrivées check-in et état des chambres en direct",
    chips: ["Calendrier des nuitées", "Acomptes Mobile Money", "Zéro double réservation"],
  },
  {
    id: "partenaire",
    tabLabel: "Espace Partenaire",
    title: "Espace apporteur d'affaires & affiliation",
    sectorBadge: "Partenaire",
    sectorIcon: "fa-handshake",
    urlPill: "oresto.app/partenaire/commissions",
    statusBadge: "Commission permanente 20%",
    src: "/screenshots/dashboard-apporteur.jpg",
    mobileSrc: "/screenshots/dashboard-apporteur-mobile.jpg",
    alt: "Espace Apporteur d'Affaires Oresto - Lien de parrainage personnel et commissions récurrentes MoMo",
    chips: ["Lien de parrainage WhatsApp", "1 000 F / mois par client", "Versement MoMo direct"],
  },
];

interface HeroDashboardCarouselProps {
  activeSector?: BusinessSector;
}

export default function HeroDashboardCarousel({ activeSector = "restaurant" }: HeroDashboardCarouselProps) {
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(
    activeSector === "ecommerce" ? "boutique" : activeSector
  );

  useEffect(() => {
    const mapped = activeSector === "ecommerce" ? "boutique" : activeSector;
    setSelectedId(mapped);
  }, [activeSector]);

  const current = DASHBOARDS.find((d) => d.id === selectedId) ?? DASHBOARDS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-16">
      {/* Barre d'exploration cliquable des 4 interfaces */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-sub font-bold text-[#5C5751]">
            Explorez chaque interface réelle depuis votre navigateur
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-white border border-[#E8E4DE] shadow-xs">
          {DASHBOARDS.map((item) => {
            const isSelected = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`relative px-3.5 py-1.5 rounded-xl text-xs font-sub font-bold transition-colors flex items-center gap-1.5 ${
                  isSelected ? "text-white" : "text-[#5C5751] hover:text-[#141210]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="explorer-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#FF6B00]"
                  />
                )}
                <i className={`fa-solid ${item.sectorIcon} relative z-10 text-[10px]`} />
                <span className="relative z-10">{item.tabLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fenêtre Navigateur Explorer enveloppée dans ScrollPerspectiveStage */}
      <ScrollPerspectiveStage>
        <div className="rounded-3xl bg-white border border-[#E8E4DE] shadow-[0_24px_60px_-15px_rgba(20,18,16,0.12)] overflow-hidden">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#FBF9F6] border-b border-[#E8E4DE]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E8E4DE] max-w-[230px] sm:max-w-sm">
              <i className="fa-solid fa-lock text-[10px] text-[#059669]" />
              <span className="text-[11px] font-mono-data text-[#5C5751] truncate">
                {current.urlPill}
              </span>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-sub font-bold bg-[#FFF3E8] text-[#E05A00]">
              <i className={`fa-solid ${current.sectorIcon} text-[10px]`} />
              {current.sectorBadge}
            </span>
          </div>

          <div className="relative aspect-[16/8.6] bg-zinc-100 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.src}
                srcSet={`${current.mobileSrc} 400w, ${current.src} 720w`}
                sizes="(max-width: 640px) 360px, 1100px"
                alt={current.alt}
                width={720}
                height={410}
                loading="lazy"
                decoding="async"
                initial={reduced ? { opacity: 1 } : { opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, x: -24, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>

          <div className="px-4 sm:px-6 py-3.5 bg-white border-t border-[#E8E4DE] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
              <span className="font-display font-bold text-sm text-[#141210]">{current.title}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                className="flex flex-wrap items-center gap-2"
              >
                {current.chips.map((chip, idx) => (
                  <motion.span
                    key={chip}
                    initial={reduced ? undefined : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="px-2.5 py-1 rounded-full bg-[#FBF9F6] border border-[#E8E4DE] text-[11px] font-sub font-semibold text-[#5C5751]"
                  >
                    {chip}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </ScrollPerspectiveStage>
    </div>
  );
}
