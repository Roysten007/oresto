import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X, Zap } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-zinc-200/80 shadow-[0_4px_24px_-12px_rgba(11,18,32,0.08)]"
          : "bg-white/90 backdrop-blur-md border-b border-zinc-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center font-extrabold text-lg shadow-[0_6px_16px_-4px_rgba(255,107,0,0.35)] group-hover:scale-105 transition-transform">
              O
            </div>
            <span className="font-extrabold text-xl tracking-tight text-[#0B1220]">
              oresto
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#F5F7FA]/80 border border-zinc-200/70 text-[13px] font-semibold text-[#4B5563]"
          >
            <a
              href="#fonctionnalites"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#0B1220] transition-colors"
            >
              Solutions
            </a>
            <a
              href="#simulation"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#0B1220] transition-colors"
            >
              Simulation
            </a>
            <a
              href="#paiements"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#0B1220] transition-colors"
            >
              Paiements
            </a>
            <a
              href="#iza"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#FF6B00] transition-colors flex items-center gap-1.5 text-[#0B1220] font-bold"
            >
              <Zap size={13} className="text-[#FF6B00]" />
              <span>IZA AI</span>
            </a>
            <a
              href="#tarifs"
              className="px-3.5 py-1.5 rounded-full hover:bg-white hover:text-[#0B1220] transition-colors"
            >
              Tarifs
            </a>
            <Link
              to="/devenir-prestataire"
              className="px-3.5 py-1.5 rounded-full text-[#E05A00] hover:bg-white hover:text-[#FF6B00] transition-colors font-bold"
            >
              Affiliation
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link
              to="/login"
              className="text-[13px] font-semibold text-[#0B1220] hover:text-[#FF6B00] hover:bg-[#F5F7FA] rounded-full transition-colors px-4 py-2"
            >
              Connexion
            </Link>
            <motion.div
              whileHover={reduced ? undefined : { scale: 1.03 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
            >
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#E05A00] text-white text-[13px] font-bold shadow-[0_6px_16px_-4px_rgba(255,107,0,0.35)] transition-colors"
              >
                <span>Essai gratuit 14j</span>
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl text-[#0B1220] hover:text-[#FF6B00] hover:bg-zinc-100 transition-colors"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden overflow-hidden bg-white border-b border-zinc-200 px-5 py-5 shadow-xl"
          >
            <nav className="flex flex-col space-y-1 text-sm font-semibold text-[#0B1220]">
              {[
                { href: "#fonctionnalites", label: "Solutions" },
                { href: "#simulation", label: "Simulation en direct" },
                { href: "#paiements", label: "Paiements & Pays" },
                { href: "#iza", label: "IZA AI" },
                { href: "#tarifs", label: "Tarifs" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 hover:text-[#FF6B00] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/devenir-prestataire"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-[#E05A00] font-bold flex items-center gap-2"
              >
                Affiliation (20% récurrents)
              </Link>
            </nav>

            <div className="pt-4 mt-4 border-t border-zinc-200 flex flex-col gap-2.5">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-2.5 rounded-full border border-zinc-200 bg-zinc-50 font-bold text-sm"
              >
                Connexion
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-3 rounded-full bg-[#FF6B00] text-white font-bold text-sm shadow-[0_6px_16px_-4px_rgba(255,107,0,0.35)]"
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
