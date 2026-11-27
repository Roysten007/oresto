import React from "react";
import { KineticReveal, Tilt3DCard } from "./MotionPrimitives";

export function LandingChoiceComparison() {
  return (
    <section className="py-20 bg-[#FBF9F6] border-t border-[#E8E4DE]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <KineticReveal direction="up" className="text-center mb-12">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#141210] tracking-tight">
            Deux façons de gérer votre commerce dès demain
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C5751] font-sub">
            Comparez le quotidien sans outil face au fonctionnement automatisé avec Oresto.
          </p>
        </KineticReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <KineticReveal direction="left">
            <div className="h-full p-7 rounded-3xl bg-white border border-[#E8E4DE] flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-data uppercase text-[#5C5751] mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-circle-xmark text-red-500" />
                  <span>Continuer au bricolage WhatsApp</span>
                </p>
                <ul className="space-y-3.5 text-sm text-[#5C5751] font-sub">
                  <li className="flex items-start gap-2.5">
                    <span className="text-zinc-400">•</span>
                    <span>Recopier les mêmes prix et renvoyer les photos des dizaines de fois par jour</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-zinc-400">•</span>
                    <span>Perdre des clients le soir ou pendant le rush quand personne ne peut répondre</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-zinc-400">•</span>
                    <span>Vérifier manuellement les captures MoMo et subir les erreurs de commande</span>
                  </li>
                </ul>
              </div>
              <p className="mt-7 pt-4 border-t border-[#E8E4DE] text-xs font-sub text-[#5C5751]">
                Résultat : heures perdues et ventes plafonnées.
              </p>
            </div>
          </KineticReveal>

          <KineticReveal direction="right" delay={0.08}>
            <Tilt3DCard maxTilt={5}>
              <div className="h-full p-7 rounded-3xl bg-white border-2 border-[#FF6B00] flex flex-col justify-between shadow-sm">
                <div>
                  <p className="text-xs font-mono-data uppercase text-[#E05A00] mb-4 flex items-center gap-2 font-bold">
                    <i className="fa-solid fa-circle-check text-[#059669]" />
                    <span>Automatiser avec Oresto</span>
                  </p>
                  <ul className="space-y-3.5 text-sm text-[#141210] font-sub font-medium">
                    <li className="flex items-start gap-2.5">
                      <i className="fa-solid fa-check text-[#FF6B00] mt-1 text-xs shrink-0" />
                      <span>Vitrine web pro et QR codes opérationnels en 12 minutes chrono</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fa-solid fa-check text-[#FF6B00] mt-1 text-xs shrink-0" />
                      <span>Commandes reçues avec détails précis et paiements MoMo déjà validés</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fa-solid fa-check text-[#FF6B00] mt-1 text-xs shrink-0" />
                      <span>Copilote IZA AI 24h/24 et support local basé au Bénin sur WhatsApp</span>
                    </li>
                  </ul>
                </div>
                <p className="mt-7 pt-4 border-t border-[#E8E4DE] text-xs font-sub font-bold text-[#059669]">
                  Résultat : marge préservée à 100% et sérénité au quotidien.
                </p>
              </div>
            </Tilt3DCard>
          </KineticReveal>
        </div>
      </div>
    </section>
  );
}

export default LandingChoiceComparison;
