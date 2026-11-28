import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { BusinessSector } from "./LandingHero";
import { KineticReveal, Tilt3DCard } from "./MotionPrimitives";
import { ArrowRight, Maximize2 } from "lucide-react";

interface LandingSolutionProps {
  activeSector: BusinessSector;
}

type SolutionTab = "apercu" | "stocks";

const MOBILE_SHOTS: Record<
  BusinessSector,
  { src: string; alt: string; title: string; summary: string }
> = {
  restaurant: {
    src: "/screenshots/dashboard-restaurant-mobile.jpg",
    alt: "Aperçu réel de l'interface Oresto Restaurant",
    title: "Commandes cuisine & tables",
    summary: "Tickets classés en temps réel, paiements MoMo confirmés",
  },
  ecommerce: {
    src: "/screenshots/dashboard-boutique-mobile.jpg",
    alt: "Aperçu réel de l'interface Oresto Boutique",
    title: "Ventes & colis boutique",
    summary: "Catalogue synchronisé, alertes de stock automatique",
  },
  hotel: {
    src: "/screenshots/dashboard-hotel-mobile.jpg",
    alt: "Aperçu réel de l'interface Oresto Hôtel & Résidence",
    title: "Chambres & check-in direct",
    summary: "Acomptes sécurisés, planning de disponibilité instantané",
  },
};

const STOCK_ITEMS: Record<
  BusinessSector,
  { id: string; name: string; price: string; available: boolean }[]
> = {
  restaurant: [
    { id: "r1", name: "Poulet Braisé & Alloco", price: "4 500 F", available: true },
    { id: "r2", name: "Capitaine Grillé", price: "6 500 F", available: false },
    { id: "r3", name: "Tchigan Royal", price: "3 500 F", available: true },
  ],
  ecommerce: [
    { id: "e1", name: "Ensemble Wax Moderne (L)", price: "22 000 F", available: true },
    { id: "e2", name: "Sac Cabas Raphia", price: "16 500 F", available: true },
    { id: "e3", name: "Chemise Lin Cotonou", price: "14 000 F", available: false },
  ],
  hotel: [
    { id: "h1", name: "Suite Vue Lagune", price: "40 000 F / nuit", available: true },
    { id: "h2", name: "Studio Fidjrossè #03", price: "35 000 F / nuit", available: false },
    { id: "h3", name: "Chambre Standard Clim", price: "22 000 F / nuit", available: true },
  ],
};

export default function LandingSolution({ activeSector }: LandingSolutionProps) {
  const reduced = useReducedMotion();
  const [tab, setTab] = useState<SolutionTab>("apercu");
  const [items, setItems] = useState(STOCK_ITEMS[activeSector]);
  const [syncedName, setSyncedName] = useState<string | null>(null);
  const [zoomOpen, setZoomOpen] = useState(false);

  const mobileShot = MOBILE_SHOTS[activeSector];

  useEffect(() => {
    setItems(STOCK_ITEMS[activeSector]);
    setSyncedName(null);
  }, [activeSector]);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id === id) {
          setSyncedName(it.name);
          return { ...it, available: !it.available };
        }
        return it;
      })
    );
  };

  return (
    <section id="fonctionnalites" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Colonne Gauche */}
          <KineticReveal direction="left" className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-center">
            <div className="inline-flex items-center p-1.5 rounded-2xl bg-[#F5F7FA] border border-zinc-200/80 mb-5">
              {(
                [
                  { id: "apercu", label: "Aperçu mobile réel" },
                  { id: "stocks", label: "Contrôle stocks & QR" },
                ] as const
              ).map((t) => {
                const selected = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                      selected ? "text-white" : "text-[#4B5563] hover:text-[#0B1220]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="solution-iphone-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#FF6B00]"
                      />
                    )}
                    <span className="relative z-10">{t.label}</span>
                  </button>
                );
              })}
            </div>

            <Tilt3DCard maxTilt={5} glowColor="rgba(255, 107, 0, 0.12)" className="w-full max-w-lg rounded-[30px]">
              <div className="w-full rounded-[30px] bg-[#F5F7FA] border border-zinc-200/70 p-6 sm:p-8 flex justify-center">
                <div className="w-full max-w-[310px] rounded-[42px] bg-[#0B1220] p-3 shadow-[0_24px_50px_-12px_rgba(11,18,32,0.32)]">
                  <div className="rounded-[32px] bg-white overflow-hidden">
                    <div className="flex items-center justify-between px-5 pt-3 pb-2">
                      <span className="text-[11px] font-bold text-[#0B1220]">09:41</span>
                      <div className="w-20 h-5 rounded-full bg-[#0B1220]" />
                      <div className="flex items-center gap-1 text-[10px] text-[#0B1220]">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/></svg>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="10" x="5" y="7" rx="1"/><path d="M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>
                      </div>
                    </div>

                    <div className="px-4 pb-5 pt-2 min-h-[340px] flex flex-col justify-between">
                      <AnimatePresence mode="wait">
                        {tab === "apercu" ? (
                          <motion.div
                            key={`tab-apercu-${activeSector}`}
                            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-3"
                          >
                            <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                              <span className="text-xs font-extrabold text-[#0B1220]">{mobileShot.title}</span>
                              <button
                                type="button"
                                onClick={() => setZoomOpen(true)}
                                className="text-[10px] font-bold text-[#FF6B00] hover:underline flex items-center gap-1"
                              >
                                <Maximize2 size={10} />
                                <span>Agrandir</span>
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => setZoomOpen(true)}
                              className="w-full rounded-xl border border-zinc-200 bg-white overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
                            >
                              <img
                                src={mobileShot.src}
                                alt={mobileShot.alt}
                                loading="lazy"
                                decoding="async"
                                className="w-full aspect-[400/228] object-contain bg-white"
                              />
                            </button>

                            <div className="rounded-xl bg-[#F5F7FA] border border-zinc-200/70 p-3 flex items-start gap-2.5">
                              <span className="w-6 h-6 rounded-full bg-emerald-50 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                              </span>
                              <p className="text-[11px] text-[#4B5563] leading-snug">
                                {mobileShot.summary}
                              </p>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="tab-stocks"
                            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-3"
                          >
                            <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
                              <span className="text-xs font-extrabold text-[#0B1220]">Stocks & QR en direct</span>
                              <span className="text-[10px] font-mono font-bold text-[#059669]">
                                {syncedName ? "Synchronisé" : "1 tap"}
                              </span>
                            </div>

                            <div className="space-y-2">
                              {items.map((it) => (
                                <div
                                  key={it.id}
                                  className="flex items-center justify-between gap-2 p-2 rounded-xl bg-[#F5F7FA] border border-zinc-200/70"
                                >
                                  <div className="min-w-0">
                                    <p
                                      className={`text-[11px] font-bold truncate ${
                                        it.available ? "text-[#0B1220]" : "text-zinc-400 line-through"
                                      }`}
                                    >
                                      {it.name}
                                    </p>
                                    <p className="font-mono text-[10px] text-[#4B5563]">{it.price}</p>
                                  </div>
                                  <button
                                    type="button"
                                    role="switch"
                                    aria-checked={it.available}
                                    onClick={() => toggleItem(it.id)}
                                    className={`w-9 h-5 rounded-full p-0.5 flex items-center transition-colors shrink-0 ${
                                      it.available ? "bg-[#059669] justify-end" : "bg-zinc-300 justify-start"
                                    }`}
                                  >
                                    <motion.span
                                      layout
                                      transition={{ type: "spring", stiffness: 500, damping: 32 }}
                                      className="w-4 h-4 rounded-full bg-white block"
                                    />
                                  </button>
                                </div>
                              ))}
                            </div>

                            <div className="rounded-xl bg-[#0B1220] p-2.5 flex items-center gap-3 text-white">
                              <div className="relative w-12 h-12 rounded-lg bg-white/10 p-1.5 flex items-center justify-center shrink-0">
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
                                      className={`rounded-[1px] ${cell ? "bg-white" : "bg-transparent"}`}
                                    />
                                  ))}
                                </div>
                                {!reduced && (
                                  <div className="absolute left-1 right-1 top-0 h-[2px] bg-[#FF6B00] shadow-[0_0_8px_#FF6B00] animate-scan-line" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <p className="font-mono text-[11px] font-bold">QR Table & Comptoir</p>
                                <p className="text-[10px] text-zinc-300">Carte toujours à jour au scan</p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="pt-3 flex justify-center">
                        <div className="w-24 h-1 rounded-full bg-zinc-200" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </KineticReveal>

          {/* Colonne Droite */}
          <KineticReveal direction="right" className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div>
              <p className="text-xs font-bold text-[#FF6B00] mb-2 uppercase tracking-wider">
                Ton back-office en poche
              </p>
              <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0B1220] tracking-tight leading-[1.08] mb-4">
                Pilote tes commandes, tes stocks et tes QR Codes depuis ton smartphone.
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Pas besoin d&apos;ordinateur ni de compétence technique : passe un plat ou une taille en rupture en 1 seconde, génère tes QR Codes à imprimer et supervise tous tes points de vente.
              </p>
            </div>

            <ul className="space-y-3 text-sm font-medium text-[#0B1220]">
              {[
                "Vitrine web & QR Codes HD générés dès l'ouverture de ton espace",
                "Stocks, variantes et tarifs modifiables en direct entre deux clients",
                "Gestion multi-établissements (Restaurant, Boutique, Hôtel) sur un seul compte",
              ].map((line, idx) => (
                <motion.li
                  key={line}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-[#FFF3E8] text-[#FF6B00] flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </span>
                  <span>{line}</span>
                </motion.li>
              ))}
            </ul>

            <Link
              to={`/register?sector=${activeSector}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6B00] hover:text-[#E05A00] transition-colors group"
            >
              <span>Démarrer mes 14 jours gratuits</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </KineticReveal>
        </div>
      </div>

      {/* Lightbox agrandissement */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 bg-[#0B1220]/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3 bg-[#F9FAFB] border-b border-zinc-200">
                <span className="font-extrabold text-sm text-[#0B1220]">{mobileShot.title}</span>
                <button
                  type="button"
                  onClick={() => setZoomOpen(false)}
                  aria-label="Fermer l'aperçu"
                  className="w-8 h-8 rounded-full bg-white hover:bg-zinc-100 border border-zinc-200 flex items-center justify-center"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>
              <img
                src={mobileShot.src}
                alt={mobileShot.alt}
                className="w-full aspect-[400/228] object-contain bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
