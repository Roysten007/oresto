import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { KineticReveal } from "./MotionPrimitives";

interface CountryNetworkConfig {
  id: string;
  flag: string;
  name: string;
  networks: string[];
}

const COUNTRIES: CountryNetworkConfig[] = [
  {
    id: "bj",
    flag: "🇧🇯",
    name: "Bénin",
    networks: ["Celtiis Cash", "MTN MoMo", "Moov Money", "Visa & Mastercard"],
  },
  {
    id: "tg",
    flag: "🇹🇬",
    name: "Togo",
    networks: ["T-Money", "Flooz (Moov)", "Visa & Mastercard"],
  },
  {
    id: "ci",
    flag: "🇨🇮",
    name: "Côte d'Ivoire",
    networks: ["Wave", "Orange Money", "MTN MoMo", "Moov Money", "Visa & Mastercard"],
  },
  {
    id: "sn",
    flag: "🇸🇳",
    name: "Sénégal",
    networks: ["Wave", "Orange Money", "Free Money", "Visa & Mastercard"],
  },
  {
    id: "bf",
    flag: "🇧🇫",
    name: "Burkina Faso",
    networks: ["Orange Money", "Moov Money", "Wave", "Visa & Mastercard"],
  },
];

export function LandingPaymentMarquee() {
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>("bj");
  const current = COUNTRIES.find((c) => c.id === selectedId) ?? COUNTRIES[0];

  return (
    <section id="paiements" className="py-16 sm:py-24 bg-white border-t border-zinc-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up" className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-sub font-bold text-[#FF6B00] mb-2">
            Couverture Mobile Money UEMOA
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B1220] tracking-[-0.025em] leading-tight">
            Encaisse sur les réseaux Mobile Money que tes clients utilisent déjà.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] font-sub leading-relaxed">
            Ton client règle dans sa devise locale ou par carte bancaire depuis l'étranger : l'argent arrive sur ton compte marchand sans aucune retenue Oresto.
          </p>
        </KineticReveal>

        <KineticReveal direction="up" delay={0.08}>
          <div className="rounded-3xl bg-[#F5F7FA] border border-zinc-200/70 p-6 sm:p-8 max-w-4xl mx-auto shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Sélecteur de pays */}
              <div className="md:col-span-6 space-y-3">
                <p className="text-xs font-sub font-bold text-[#0B1220]">
                  Sélectionne ton pays pour afficher ses réseaux :
                </p>
                <div className="flex flex-wrap gap-2">
                  {COUNTRIES.map((country) => {
                    const selected = country.id === selectedId;
                    return (
                      <button
                        key={country.id}
                        type="button"
                        onClick={() => setSelectedId(country.id)}
                        className={`relative px-3.5 py-2.5 rounded-xl text-xs font-sub font-bold transition-colors flex items-center gap-2 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                          selected
                            ? "text-white border-[#0B1220]"
                            : "bg-white text-[#0B1220] border-zinc-200 hover:border-zinc-300"
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="country-pill"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-xl bg-[#0B1220]"
                          />
                        )}
                        <span className="relative z-10 text-sm">{country.flag}</span>
                        <span className="relative z-10">{country.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Réseaux disponibles avec transition fluide */}
              <div className="md:col-span-6 md:pl-6 md:border-l border-zinc-200/80 space-y-3">
                <p className="text-xs font-sub font-medium text-[#4B5563]">
                  Canaux actifs au <strong className="text-[#0B1220]">{current.name}</strong> :
                </p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-wrap gap-2"
                  >
                    {current.networks.map((net, i) => (
                      <motion.span
                        key={net}
                        initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: i * 0.04 }}
                        className="px-3.5 py-2 rounded-xl bg-white border border-zinc-200/80 text-xs font-sub font-bold text-[#0B1220] shadow-2xs hover:border-[#FF6B00]/50 transition-colors"
                      >
                        {net}
                      </motion.span>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </KineticReveal>
      </div>
    </section>
  );
}

export default LandingPaymentMarquee;
