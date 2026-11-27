import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { KineticReveal } from "./MotionPrimitives";

const FAQS = [
  {
    q: "Comment je reçois l'argent de mes clients ?",
    a: "L'argent de vos ventes arrive directement sur votre compte Mobile Money ou bancaire, sans jamais passer par Oresto. Les 0% de commission concernent uniquement Oresto : nous ne prélevons aucun pourcentage sur vos ventes, contrairement aux applications de livraison classiques. Comme pour tout encaissement digital, votre opérateur de paiement applique ses propres frais de transaction (dès 2,2% en Mobile Money, 5% par carte bancaire) — ces frais ne reviennent jamais à Oresto, c'est la norme du secteur pour tout paiement Mobile Money ou carte.",
  },
  {
    q: "Mes clients doivent-ils télécharger une application pour commander ?",
    a: "Non, absolument aucune application à installer ! Vos clients scannent simplement votre QR code sur table/comptoir ou cliquent sur votre lien dans votre bio Instagram, TikTok ou statut WhatsApp. Votre vitrine s'ouvre en 1 seconde chrono sur n'importe quel smartphone.",
  },
  {
    q: "Je n'ai pas d'ordinateur, puis-je tout gérer depuis mon smartphone ?",
    a: "Oui, à 100%. Tout le tableau de bord Oresto est conçu pour être géré depuis votre smartphone Android ou iPhone. Vous ajoutez des photos de plats ou produits, modifiez vos prix, activez ou désactivez un article en rupture de stock en quelques secondes.",
  },
  {
    q: "Comment fonctionne l'essai gratuit de 14 jours ?",
    a: "Vous créez votre compte sans renseigner aucune carte bancaire ni avancer d'argent. Pendant 14 jours entiers, vous profitez de toutes les fonctionnalités pro (site en ligne, QR codes, alertes temps réel, assistant IA). Si après 14 jours vous souhaitez continuer, l'abonnement est de 5 000 FCFA / mois par établissement, résiliable quand vous voulez.",
  },
  {
    q: "J'ai plusieurs activités (un restaurant et une boutique), comment ça marche ?",
    a: "Oresto gère des profils totalement étanches et indépendants. Votre restaurant a son menu et ses options de table, tandis que votre boutique a sa gestion de stock et tailles. Vous pouvez gérer vos établissements avec un tarif dégressif dès le 2ème profil (9 000 F/mois pour 2, 12 000 F/mois pour 3).",
  },
  {
    q: "Que se passe-t-il si j'ai besoin d'aide pour configurer mon menu ou ma boutique ?",
    a: "Notre équipe locale basée au Bénin vous accompagne pas à pas. En plus de l'assistant IA intégré à votre compte, vous pouvez contacter directement notre équipe support sur WhatsApp au +229 01 43 40 53 61 pour qu'on vous aide à démarrer rapidement.",
  },
];

export function LandingFAQ() {
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#F5F7FA] border-t border-zinc-200/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up" className="text-center mb-10">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B1220] tracking-[-0.025em]">
            Questions fréquentes
          </h2>
        </KineticReveal>

        <div className="space-y-3 mb-10">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl overflow-hidden bg-white border transition-colors ${
                  isOpen ? "border-[#FF6B00]/60 shadow-xs" : "border-zinc-200/80 hover:border-zinc-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-[#0B1220]">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      isOpen ? "bg-[#FF6B00] text-white" : "bg-[#F5F7FA] text-[#4B5563]"
                    }`}
                  >
                    <i className="fa-solid fa-chevron-down text-xs" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-[#4B5563] font-sub text-sm leading-relaxed border-t border-zinc-100">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="p-6 rounded-3xl bg-white border border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="font-display font-bold text-[#0B1220] text-base">
              Une question sur ton établissement ?
            </h3>
            <p className="text-xs sm:text-sm text-[#4B5563] font-sub">
              Notre équipe basée à Cotonou te répond directement sur WhatsApp.
            </p>
          </div>
          <a
            href="https://wa.me/2290143405361?text=Bonjour%20Oresto%2C%20j'ai%20une%20question%20sur%20la%20plateforme"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-[#FF6B00] hover:bg-[#E05A00] text-white font-sub font-bold text-sm flex items-center gap-2 shadow-braised transition-colors shrink-0"
          >
            <i className="fa-brands fa-whatsapp text-base" />
            <span>+229 01 43 40 53 61</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default LandingFAQ;
