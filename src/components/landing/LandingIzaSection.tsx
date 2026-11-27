import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { KineticReveal, ShineOverlay, Tilt3DCard } from "./MotionPrimitives";

interface ScenarioItem {
  id: string;
  label: string;
  userPrompt: string;
  izaResponse: string;
  actionSummary: string;
  highlightMetric: string;
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: "stats",
    label: "Recette MoMo du jour",
    userPrompt: "Combien on a encaissé aujourd'hui et quel est l'article le plus commandé ?",
    izaResponse:
      "Aujourd'hui : 142 500 FCFA sur 28 commandes (100% direct Mobile Money).\n\nN°1 des ventes : Poulet Braisé & Alloco (14 portions).",
    actionSummary: "Calculé en direct sur tes encaissements",
    highlightMetric: "142 500 FCFA",
  },
  {
    id: "menu",
    label: "Passer en rupture",
    userPrompt: "Passe le Tchigan à 3 500 F et masque le Capitaine Braisé pour ce soir.",
    izaResponse:
      "C'est mis à jour sur ta vitrine !\n\n• Tchigan : 3 500 FCFA affiché\n• Capitaine Braisé : masqué en rupture.",
    actionSummary: "Vitrine actualisée en 2 secondes",
    highlightMetric: "En ligne",
  },
  {
    id: "promo",
    label: "Lancer une remise",
    userPrompt: "Active -15% sur tous les packs du soir à partir de 18h.",
    izaResponse:
      "Offre programmée !\n\nBannière promo activée en tête de boutique et réduction appliquée au panier dès 18h00.",
    actionSummary: "Lien prêt à partager en statut",
    highlightMetric: "-15% actif",
  },
  {
    id: "commandes",
    label: "Suivi des tables",
    userPrompt: "Quelles commandes attendent depuis plus de 15 minutes ?",
    izaResponse:
      "Commande #482 (Table 04) en cuisine depuis 18 min.\n\nJ'ai envoyé un rappel au responsable de salle.",
    actionSummary: "Alertes service actives",
    highlightMetric: "Table 04",
  },
];

export function LandingIzaSection() {
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);
  const current = SCENARIOS[activeTab];

  const handleOpenLiveBot = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("oresto:open-iza"));
    }
  };

  return (
    <section id="iza" className="py-16 sm:py-24 bg-[#F5F7FA] border-y border-zinc-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Colonne Gauche : Explication claire + Pilules scénarios + CTA */}
          <KineticReveal direction="left" className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-sub font-bold text-[#FF6B00] mb-2">
                Copilote IZA intégré 24h/24
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-[#0B1220] tracking-[-0.025em] leading-[1.1] mb-4">
                Demande à IZA, ton copilote connecté à ta caisse en temps réel.
              </h2>
              <p className="text-base text-[#4B5563] font-sub leading-relaxed">
                Un message vocal ou écrit suffit pour connaître ta recette MoMo du jour, modifier un tarif ou masquer un article épuisé sans fouiller dans les menus.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((sc, idx) => {
                const selected = idx === activeTab;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative px-4 py-2 rounded-full text-xs font-sub font-bold transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                      selected
                        ? "text-white border-[#FF6B00]"
                        : "bg-white text-[#4B5563] border-zinc-200 hover:text-[#0B1220]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="iza-bright-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#FF6B00]"
                      />
                    )}
                    <span className="relative z-10">{sc.label}</span>
                  </button>
                );
              })}
            </div>

            <div>
              <motion.button
                type="button"
                whileHover={reduced ? undefined : { scale: 1.02 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                onClick={handleOpenLiveBot}
                className="relative overflow-hidden px-7 py-3.5 rounded-2xl bg-[#FF6B00] hover:bg-[#E05A00] text-white font-sub font-bold text-sm shadow-braised transition-colors inline-flex items-center gap-2.5"
              >
                <ShineOverlay />
                <i className="fa-solid fa-robot relative z-10 text-xs" />
                <span className="relative z-10">Essayer IZA maintenant</span>
              </motion.button>
            </div>
          </KineticReveal>

          {/* Colonne Droite : iPhone Chat IZA dans Tilt3DCard */}
          <KineticReveal direction="right" className="lg:col-span-6 flex justify-center">
            <Tilt3DCard maxTilt={5} glowColor="rgba(255, 107, 0, 0.14)" className="w-full max-w-lg rounded-[30px]">
              <div className="w-full rounded-[30px] bg-white border border-zinc-200/80 shadow-[0_20px_50px_-20px_rgba(11,18,32,0.1)] p-6 sm:p-8 flex justify-center">
                <div className="w-full max-w-[300px] rounded-[42px] bg-[#0B1220] p-3 shadow-[0_24px_50px_-12px_rgba(11,18,32,0.35)]">
                  <div className="rounded-[32px] bg-white overflow-hidden">
                    <div className="flex items-center justify-between px-5 pt-3 pb-2">
                      <span className="text-[11px] font-sub font-bold text-[#0B1220]">09:41</span>
                      <div className="w-20 h-5 rounded-full bg-[#0B1220]" />
                      <div className="flex items-center gap-1 text-[10px] text-[#0B1220]">
                        <i className="fa-solid fa-signal" />
                        <i className="fa-solid fa-battery-full" />
                      </div>
                    </div>

                    <div className="px-4 pb-5 pt-2 min-h-[360px] flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-zinc-100">
                          <div className="flex items-center gap-2">
                            <span className="w-7 h-7 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center text-xs">
                              <i className="fa-solid fa-robot" />
                            </span>
                            <div>
                              <p className="font-display font-bold text-xs text-[#0B1220]">IZA AI</p>
                              <p className="text-[10px] text-[#059669] font-sub font-semibold">
                                Connectée à ta caisse
                              </p>
                            </div>
                          </div>
                          <span className="font-mono-data text-[11px] font-bold text-[#FF6B00] bg-[#FFF3E8] px-2.5 py-1 rounded-full">
                            {current.highlightMetric}
                          </span>
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={current.id}
                            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                            transition={{ duration: 0.22 }}
                            className="space-y-2.5"
                          >
                            <div className="flex justify-end">
                              <div className="bg-[#0B1220] text-white text-[11px] font-sub px-3 py-2 rounded-2xl rounded-br-xs max-w-[88%]">
                                {current.userPrompt}
                              </div>
                            </div>

                            <div className="bg-[#F5F7FA] border border-zinc-200/70 text-[#0B1220] text-[11px] font-sub leading-relaxed px-3 py-2.5 rounded-2xl rounded-tl-xs">
                              <p className="whitespace-pre-line">{current.izaResponse}</p>
                              <div className="pt-2 mt-2 border-t border-zinc-200/80 flex items-center gap-1.5 text-[10px] font-bold text-[#059669]">
                                <i className="fa-solid fa-circle-check" />
                                <span>{current.actionSummary}</span>
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <button
                        type="button"
                        onClick={handleOpenLiveBot}
                        className="mt-3 w-full py-2.5 px-3 rounded-xl bg-[#F5F7FA] hover:bg-zinc-200/70 border border-zinc-200 text-[11px] font-sub font-semibold text-[#4B5563] flex items-center justify-between transition-colors"
                      >
                        <span>Poser une question à IZA...</span>
                        <i className="fa-solid fa-microphone text-[#FF6B00]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </KineticReveal>
        </div>
      </div>
    </section>
  );
}

export default LandingIzaSection;
