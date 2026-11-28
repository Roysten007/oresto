import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Star,
  Shield,
  Users,
  TrendingUp,
  Clock,
  Smartphone,
  Zap,
} from "lucide-react";
import { Tilt3DCard } from "./MotionPrimitives";

export type BusinessSector = "restaurant" | "ecommerce" | "hotel";

interface LandingHeroProps {
  activeSector: BusinessSector;
  onSelectSector: (sector: BusinessSector) => void;
}

const HERO_SECTORS: {
  id: BusinessSector;
  step: string;
  label: string;
  headlineLines: string[];
  subtitle: string;
  photo: string;
  alt: string;
  receiptAmount: string;
  receiptChannel: string;
  activityBadge: string;
  trustLine: string;
  scrollFraction: number;
}[] = [
  {
    id: "restaurant",
    step: "01",
    label: "Restaurants",
    headlineLines: ["Vends tes plats", "sans appel,", "ni commission."],
    subtitle:
      "Tes clients scannent à table ou commandent via ton lien, paient par MTN MoMo, Moov ou Celtiis et envoient le ticket droit en cuisine.",
    photo: "/photos/merchant-restaurant.jpg",
    alt: "Restauratrice béninoise souriante gérant ses commandes Oresto derrière son comptoir",
    receiptAmount: "+4 500 FCFA encaissés",
    receiptChannel: "Table 04 · MTN MoMo Direct · 0% retenu",
    activityBadge: "Restauration & Maquis",
    trustLine: "+850 restaurants actifs au Bénin",
    scrollFraction: 0.04,
  },
  {
    id: "ecommerce",
    step: "02",
    label: "Boutiques",
    headlineLines: ["Ta boutique", "ouverte et encaissée", "24h/24."],
    subtitle:
      "Fini les 50 messages WhatsApp pour donner le prix et vérifier le stock. Partage un seul lien : tes clientes choisissent et paient en 3 clics.",
    photo: "/photos/merchant-boutique.jpg",
    alt: "Gérante de boutique de mode souriante dans son atelier ensoleillé",
    receiptAmount: "+22 000 FCFA encaissés",
    receiptChannel: "Ensemble Wax (L) · Moov Money · Stock à jour",
    activityBadge: "Boutiques & Prêt-à-porter",
    trustLine: "+320 boutiques en ligne",
    scrollFraction: 0.5,
  },
  {
    id: "hotel",
    step: "03",
    label: "Hôtels",
    headlineLines: ["Remplis tes chambres", "sans céder 20%", "aux plateformes."],
    subtitle:
      "Affiche tes disponibilités en temps réel, encaisse tes acomptes par Mobile Money ou carte bancaire et confirme chaque séjour automatiquement.",
    photo: "/photos/merchant-hotel.jpg",
    alt: "Directrice d'hôtel et résidence accueillant ses clients dans une réception lumineuse",
    receiptAmount: "+80 000 FCFA d'acompte",
    receiptChannel: "Suite Lagune · Celtiis Cash · 0% frais OTA",
    activityBadge: "Hôtels & Résidences meublées",
    trustLine: "+120 résidences partenaires",
    scrollFraction: 0.92,
  },
];

const SECTOR_TRUST = {
  restaurant: [
    { icon: Users, label: "+850 restaurants" },
    { icon: Star, label: "4.9/5 satisfaction" },
    { icon: Clock, label: "Mise en ligne 12min" },
  ],
  ecommerce: [
    { icon: Users, label: "+320 boutiques" },
    { icon: TrendingUp, label: "+35% CA en 1er mois" },
    { icon: Smartphone, label: "100% mobile-first" },
  ],
  hotel: [
    { icon: Users, label: "+120 résidences" },
    { icon: Shield, label: "0% commission OTA" },
    { icon: Clock, label: "Réservation en 30s" },
  ],
};

const CARD_FLIP_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    rotateY: dir > 0 ? 68 : -68,
    scale: 0.92,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: (dir: number) => ({
    opacity: 0,
    rotateY: dir > 0 ? -68 : 68,
    scale: 0.92,
    transition: { duration: 0.32, ease: [0.4, 0, 0.2, 1] as const },
  }),
};

export default function LandingHero({ activeSector, onSelectSector }: LandingHeroProps) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const activeSectorRef = useRef<BusinessSector>(activeSector);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  useEffect(() => {
    activeSectorRef.current = activeSector;
  }, [activeSector]);

  // Preload all 3 sector photos for flicker-free scroll rotation
  useEffect(() => {
    if (typeof window === "undefined") return;
    HERO_SECTORS.forEach((sec) => {
      const img = new Image();
      img.src = sec.photo;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  const cardRotateY = useTransform(smoothProgress, [0, 0.16, 0.34, 0.5, 0.68, 0.84, 1], [0, -7, 8, 0, -7, 8, 0]);
  const cardRotateX = useTransform(smoothProgress, [0, 0.34, 0.68, 1], [2, -2, 2, 0]);
  const cardScale = useTransform(
    smoothProgress,
    [0, 0.3, 0.34, 0.38, 0.64, 0.68, 0.72, 1],
    [1, 0.99, 0.95, 1, 0.99, 0.95, 1, 1]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduced || isProgrammaticScrollRef.current) return;
    const nextSector: BusinessSector =
      latest < 0.34 ? "restaurant" : latest < 0.68 ? "ecommerce" : "hotel";

    if (nextSector !== activeSectorRef.current) {
      const prevIdx = HERO_SECTORS.findIndex((s) => s.id === activeSectorRef.current);
      const nextIdx = HERO_SECTORS.findIndex((s) => s.id === nextSector);
      setDirection(nextIdx >= prevIdx ? 1 : -1);
      activeSectorRef.current = nextSector;
      onSelectSector(nextSector);
    }
  });

  const handlePillClick = (sectorId: BusinessSector) => {
    const prevIdx = HERO_SECTORS.findIndex((s) => s.id === activeSectorRef.current);
    const target = HERO_SECTORS.find((s) => s.id === sectorId) ?? HERO_SECTORS[0];
    const nextIdx = HERO_SECTORS.findIndex((s) => s.id === sectorId);

    setDirection(nextIdx >= prevIdx ? 1 : -1);
    activeSectorRef.current = sectorId;
    onSelectSector(sectorId);

    if (!reduced && sectionRef.current && typeof window !== "undefined") {
      isProgrammaticScrollRef.current = true;
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, sectionRef.current.offsetHeight - window.innerHeight);
      window.scrollTo({
        top: sectionTop + scrollable * target.scrollFraction,
        behavior: "smooth",
      });
      scrollTimeoutRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 650);
    }
  };

  const current = HERO_SECTORS.find((s) => s.id === activeSector) ?? HERO_SECTORS[0];

  return (
    <section
      ref={sectionRef}
      className={
        reduced
          ? "relative bg-white min-h-[calc(100dvh-16px)] flex items-center pt-20 pb-12 sm:pb-16 overflow-hidden"
          : "relative bg-white h-[260vh] sm:h-[280vh]"
      }
    >
      <div
        className={
          reduced
            ? "w-full relative"
            : "sticky top-0 min-h-[100dvh] flex flex-col justify-center pt-20 pb-6 sm:pb-10 overflow-hidden"
        }
      >
        {/* Subtle brand glow */}
        {!reduced && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(55% 45% at 15% 20%, rgba(255,107,0,0.06) 0%, transparent 60%), radial-gradient(45% 40% at 85% 30%, rgba(234,88,12,0.04) 0%, transparent 55%)",
            }}
          />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Colonne Gauche */}
            <div className="lg:col-span-6 text-center lg:text-left">
              {/* Sector selector */}
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F5F7FA] border border-zinc-200/80 mb-6">
                {HERO_SECTORS.map((sec) => {
                  const isSelected = sec.id === activeSector;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handlePillClick(sec.id)}
                      className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
                        isSelected ? "text-white" : "text-[#4B5563] hover:text-[#0B1220]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="hero-sector"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#FF6B00]"
                        />
                      )}
                      <span className="relative z-10">{sec.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Trust line */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`trust-${current.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="text-xs font-semibold text-[#FF6B00] mb-3 flex items-center justify-center lg:justify-start gap-2"
                >
                  <Zap size={14} />
                  <span>{current.trustLine}</span>
                </motion.p>
              </AnimatePresence>

              {/* H1 */}
              <AnimatePresence mode="wait">
                <motion.h1
                  key={`h1-${current.id}`}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="font-extrabold text-[36px] sm:text-[52px] lg:text-[56px] text-[#0B1220] tracking-[-0.03em] leading-[1.05] mb-5"
                >
                  {current.headlineLines.map((line, idx) => (
                    <span key={line} className="block overflow-hidden">
                      <motion.span
                        className="block"
                        variants={{
                          hidden: reduced ? { opacity: 1 } : { y: "105%", opacity: 0 },
                          visible: reduced
                            ? { opacity: 1 }
                            : {
                                y: "0%",
                                opacity: 1,
                                transition: { duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] },
                              },
                          exit: reduced ? { opacity: 0 } : { y: "-40%", opacity: 0, transition: { duration: 0.18 } },
                        }}
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </motion.h1>
              </AnimatePresence>

              {/* Subtitle */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`sub-${current.id}`}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, delay: 0.05 }}
                  className="text-base sm:text-[17px] text-[#4B5563] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7"
                >
                  {current.subtitle}
                </motion.p>
              </AnimatePresence>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-7">
                {SECTOR_TRUST[activeSector].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#F5F7FA] border border-zinc-200/80 text-xs font-semibold text-[#0B1220]"
                    >
                      <Icon size={13} className="text-[#FF6B00]" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-5">
                <motion.div
                  className="w-full sm:w-auto"
                  whileHover={reduced ? undefined : { scale: 1.02 }}
                  whileTap={reduced ? undefined : { scale: 0.98 }}
                >
                  <Link
                    to={`/register?sector=${activeSector}`}
                    className="relative overflow-hidden w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#FF6B00] hover:bg-[#E05A00] text-white font-bold text-sm sm:text-[15px] transition-colors flex items-center justify-center gap-2 shadow-[0_10px_25px_-5px_rgba(255,107,0,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF6B00]"
                  >
                    <span>Démarrer 14 jours gratuits</span>
                    <ArrowRight size={16} />
                  </Link>
                </motion.div>

                <a
                  href="#simulation"
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-[#F5F7FA] text-[#0B1220] font-bold text-sm sm:text-[15px] border border-zinc-200 transition-colors flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
                >
                  <span>Voir les vrais écrans</span>
                  <ArrowDown size={14} className="text-[#FF6B00]" />
                </a>
              </div>

              {/* Partner link */}
              <div className="text-center lg:text-left">
                <Link
                  to="/devenir-prestataire"
                  className="text-xs font-semibold text-[#4B5563] hover:text-[#FF6B00] underline underline-offset-4 transition-colors"
                >
                  Devenir apporteur d'affaires (20% de commission récurrente)
                </Link>
              </div>
            </div>

            {/* Colonne Droite : Rotation 3D au scroll des 3 profils */}
            <div className="lg:col-span-6" style={{ perspective: 1200 }}>
              <motion.div
                style={
                  reduced
                    ? undefined
                    : {
                        rotateY: cardRotateY,
                        rotateX: cardRotateX,
                        scale: cardScale,
                        transformStyle: "preserve-3d",
                      }
                }
              >
                <Tilt3DCard maxTilt={5} glowColor="rgba(255, 107, 0, 0.12)" className="rounded-[30px]">
                  <div className="relative rounded-[30px] overflow-hidden bg-[#F5F7FA] shadow-[0_24px_60px_-20px_rgba(11,18,32,0.16)] aspect-[4/4.2] max-h-[360px] sm:max-h-[460px] lg:max-h-[520px] w-full group">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={current.id}
                        custom={direction}
                        variants={reduced ? undefined : CARD_FLIP_VARIANTS}
                        initial={reduced ? { opacity: 1 } : "enter"}
                        animate={reduced ? { opacity: 1 } : "center"}
                        exit={reduced ? { opacity: 0 } : "exit"}
                        style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                        className="relative w-full h-full"
                      >
                        <img
                          src={current.photo}
                          alt={current.alt}
                          loading="eager"
                          decoding="async"
                          fetchPriority="high"
                          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                        />

                        {/* Badge activité */}
                        <motion.div
                          animate={reduced ? undefined : { y: [0, -3, 0] }}
                          transition={
                            reduced
                              ? undefined
                              : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
                          }
                          className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-full px-3.5 py-1.5 shadow-md border border-white flex items-center gap-2"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-pulse" />
                          <span className="text-[11px] font-bold text-[#0B1220]">
                            {current.activityBadge}
                          </span>
                        </motion.div>

                        {/* Pillule de paiement */}
                        <motion.div
                          animate={reduced ? undefined : { y: [0, -5, 0] }}
                          transition={
                            reduced
                              ? undefined
                              : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
                          }
                          className="absolute bottom-5 left-5 right-5 sm:right-auto bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-[0_12px_32px_rgba(11,18,32,0.14)] border border-white flex items-center gap-3"
                        >
                          <span className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center shrink-0">
                            <Check size={14} />
                          </span>
                          <div className="min-w-0">
                            <p className="font-mono font-bold text-sm text-[#0B1220] leading-tight">
                              {current.receiptAmount}
                            </p>
                            <p className="text-xs text-[#4B5563] truncate">
                              {current.receiptChannel}
                            </p>
                          </div>
                        </motion.div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </Tilt3DCard>
              </motion.div>
            </div>
          </div>

          {/* Barre de progression des 3 profils au scroll */}
          {!reduced && (
            <div className="mt-6 lg:mt-8 pt-4 border-t border-zinc-100 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 sm:gap-6">
                  {HERO_SECTORS.map((sec) => {
                    const isSelected = sec.id === activeSector;
                    return (
                      <button
                        key={`chapter-${sec.id}`}
                        type="button"
                        onClick={() => handlePillClick(sec.id)}
                        className={`text-xs font-semibold transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] rounded-md px-1 py-0.5 ${
                          isSelected
                            ? "text-[#FF6B00]"
                            : "text-[#4B5563] hover:text-[#0B1220]"
                        }`}
                      >
                        <span className="font-mono text-[11px]">{sec.step}</span>
                        <span>{sec.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4B5563]">
                  <ArrowDown size={12} className="text-[#FF6B00]" />
                  <span>Scrollez pour faire tourner les 3 profils</span>
                </span>
              </div>

              <div className="h-1 w-full rounded-full bg-[#F5F7FA] overflow-hidden">
                <motion.div
                  style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
                  className="h-full w-full bg-[#FF6B00] rounded-full"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export { LandingHero };
