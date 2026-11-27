import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-zinc-200/80 shadow-[0_6px_28px_-12px_rgba(11,18,32,0.08)] py-3"
          : "bg-white/90 backdrop-blur-md border-b border-zinc-200/50 py-3.5"
      }`}
    >
      {/* 2px Scroll Progress Hairline */}
      {!reduced && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF6B00] origin-left z-50 pointer-events-none"
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-braised group-hover:scale-105 transition-transform">
              O
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-[#0B1220]">
              Oresto
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-sub font-semibold text-[#4B5563]">
            <a href="#fonctionnalites" className="hover:text-[#0B1220] transition-colors">
              Solutions
            </a>
            <a href="#simulation" className="hover:text-[#0B1220] transition-colors">
              Simulation
            </a>
            <a href="#paiements" className="hover:text-[#0B1220] transition-colors">
              Paiements
            </a>
            <a href="#iza" className="hover:text-[#FF6B00] transition-colors flex items-center gap-1.5 text-[#0B1220] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
              <span>IZA AI</span>
            </a>
            <a href="#tarifs" className="hover:text-[#0B1220] transition-colors">
              Tarifs
            </a>
            <Link
              to="/devenir-prestataire"
              className="text-[#E05A00] hover:text-[#FF6B00] transition-colors font-bold"
            >
              Affiliation
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              to="/login"
              className="text-[13px] font-sub font-semibold text-[#0B1220] hover:text-[#FF6B00] transition-colors px-3 py-2"
            >
              Connexion
            </Link>
            <motion.div whileHover={reduced ? undefined : { scale: 1.03 }} whileTap={reduced ? undefined : { scale: 0.97 }}>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#E05A00] text-white text-[13px] font-sub font-bold shadow-braised transition-colors"
              >
                <span>Essai gratuit 14j</span>
                <i className="fa-solid fa-arrow-right text-[10px]" />
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl text-[#0B1220] hover:text-[#FF6B00] hover:bg-zinc-100 transition-colors text-lg"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
          >
            <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"}`} />
          </button>
        </div>
      </div>

      {/* Crisp White Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden overflow-hidden bg-white border-b border-zinc-200 px-6 py-5 shadow-xl"
          >
            <nav className="flex flex-col space-y-2.5 text-sm font-sub font-semibold text-[#0B1220]">
              <a href="#fonctionnalites" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#FF6B00]">
                Solutions
              </a>
              <a href="#simulation" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#FF6B00]">
                Simulation en direct
              </a>
              <a href="#paiements" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#FF6B00]">
                Paiements &amp; Pays
              </a>
              <a href="#iza" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#FF6B00] font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
                <span>IZA AI (Copilote 24h/24)</span>
              </a>
              <a href="#tarifs" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#FF6B00]">
                Tarifs (5 000 FCFA / mois)
              </a>
              <Link
                to="/devenir-prestataire"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#E05A00] flex items-center gap-2 font-bold"
              >
                <i className="fa-solid fa-handshake" />
                <span>Affiliation (20% récurrents)</span>
              </Link>
            </nav>

            <div className="pt-4 mt-4 border-t border-zinc-200 flex flex-col gap-2.5">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-2.5 rounded-full border border-zinc-200 bg-zinc-50 text-[#0B1220] font-sub font-bold text-sm"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-3 rounded-full bg-[#FF6B00] text-white font-sub font-bold text-sm shadow-braised"
              >
                Démarrer 14 jours gratuits
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
