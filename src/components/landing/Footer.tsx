import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white text-[#4B5563] font-sub border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Colonne Marque */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center font-display font-extrabold text-sm shadow-braised">
                O
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-[#0B1220]">
                Oresto
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#4B5563] leading-relaxed max-w-sm">
              La plateforme tout-en-un pour créer ta vitrine professionnelle, digitaliser tes commandes et encaisser par Mobile Money sans commission.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#E05A00] bg-[#FFF3E8] px-3.5 py-1.5 rounded-full">
              <i className="fa-solid fa-shield-halved text-[#FF6B00]" />
              <span>14 jours d'essai gratuit · 0% de commission Oresto</span>
            </div>
          </div>

          {/* Colonne Solutions */}
          <div>
            <h4 className="font-display font-bold text-[#0B1220] mb-4 text-xs uppercase tracking-wider">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/register?sector=restaurant" className="hover:text-[#FF6B00] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-utensils text-[#FF6B00] text-xs" />
                  <span>Restaurants &amp; Maquis</span>
                </Link>
              </li>
              <li>
                <Link to="/register?sector=ecommerce" className="hover:text-[#FF6B00] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-bag-shopping text-[#FF6B00] text-xs" />
                  <span>Boutiques &amp; E-Commerce</span>
                </Link>
              </li>
              <li>
                <Link to="/register?sector=hotel" className="hover:text-[#FF6B00] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-hotel text-[#FF6B00] text-xs" />
                  <span>Hôtels &amp; Résidences</span>
                </Link>
              </li>
              <li>
                <a href="#tarifs" className="hover:text-[#FF6B00] transition-colors">
                  Tarifs &amp; Formules
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne Espace Pro */}
          <div>
            <h4 className="font-display font-bold text-[#0B1220] mb-4 text-xs uppercase tracking-wider">
              Espace Pro
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/register" className="hover:text-[#FF6B00] transition-colors font-medium">
                  Créer un compte (14j gratuits)
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#FF6B00] transition-colors font-medium">
                  Connexion Espace Vendeur
                </Link>
              </li>
              <li>
                <Link to="/devenir-prestataire" className="text-[#E05A00] hover:text-[#FF6B00] transition-colors font-bold flex items-center gap-1.5">
                  <i className="fa-solid fa-handshake text-xs" />
                  <span>Devenir Affilié (20% récurrents)</span>
                </Link>
              </li>
              <li>
                <Link to="/prestataire/login" className="hover:text-[#FF6B00] transition-colors font-medium">
                  Connexion Espace Affilié
                </Link>
              </li>
              <li>
                <Link to="/oresto-admin/login" className="hover:text-[#FF6B00] transition-colors font-medium">
                  Back-office Admin
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-pwa-install"))}
                  className="text-[#E05A00] hover:underline font-bold flex items-center gap-1.5 text-left text-xs bg-[#FFF3E8] px-2.5 py-1.5 rounded-lg"
                >
                  <i className="fa-solid fa-mobile-screen-button text-xs" />
                  <span>Installer l'app mobile</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Colonne Assistance Locale */}
          <div>
            <h4 className="font-display font-bold text-[#0B1220] mb-4 text-xs uppercase tracking-wider">
              Assistance Locale
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <i className="fa-solid fa-phone text-[#FF6B00] text-xs" />
                <a
                  href="https://wa.me/2290143405361"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF6B00] transition-colors font-bold text-[#0B1220]"
                >
                  +229 01 43 40 53 61
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <i className="fa-solid fa-envelope text-[#FF6B00] text-xs" />
                <a href="mailto:contact@oresto.bj" className="hover:text-[#FF6B00] transition-colors font-medium">
                  contact@oresto.bj
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <i className="fa-solid fa-location-dot text-[#4B5563] text-xs mt-1" />
                <span>Cotonou, Bénin</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-zinc-200/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4B5563]">
          <p>© {new Date().getFullYear()} Oresto. Tous droits réservés.</p>
          <p>Conçu au Bénin pour les entrepreneurs d'Afrique de l'Ouest</p>
        </div>
      </div>
    </footer>
  );
}
