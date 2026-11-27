import React, { useEffect, useId, useRef, useState } from "react";
import {
  motion,
  animate,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
}

/**
 * Interactive 3D perspective tilt card with pointer-following radial glow.
 */
export function Tilt3DCard({
  children,
  className = "",
  glowColor = "rgba(255, 107, 0, 0.14)",
  maxTilt = 7,
}: Tilt3DCardProps) {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set(-(py - 0.5) * maxTilt * 2);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {/* Subtle pointer-following radial glow */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(280px circle at ${glowX.get()}% ${glowY.get()}%, ${glowColor}, transparent 70%)`,
            }}
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollPerspectiveStageProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Scroll-driven 3D perspective stage that straightens smoothly as it enters center view.
 */
export function ScrollPerspectiveStage({ children, className = "" }: ScrollPerspectiveStageProps) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const rotateX = useTransform(smoothProgress, [0, 1], [11, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const y = useTransform(smoothProgress, [0, 1], [36, 0]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={stageRef} style={{ perspective: 1200 }} className={className}>
      <motion.div style={{ rotateX, scale, y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface RotatingStampBadgeProps {
  text: string;
  centerIcon?: string;
  size?: number;
  dark?: boolean;
  className?: string;
}

/**
 * Circular kinetic SVG stamp rotating 360° smoothly around a crisp center icon.
 */
export function RotatingStampBadge({
  text,
  centerIcon = "fa-solid fa-bolt",
  size = 96,
  dark = false,
  className = "",
}: RotatingStampBadgeProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center rounded-full select-none ${
        dark
          ? "bg-[#141210] text-white border border-white/15 shadow-xl"
          : "bg-white text-[#141210] border border-[#E8E4DE] shadow-lg"
      } ${className}`}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path
            id={`${uid}-circle`}
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          fill={dark ? "#F4F4F5" : "#141210"}
          fontSize="8.2"
          fontWeight="700"
          letterSpacing="1.8"
          className="font-mono-data uppercase"
        >
          <textPath href={`#${uid}-circle`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </motion.svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-9 h-9 rounded-full bg-[#FF6B00] text-white flex items-center justify-center text-sm shadow-braised">
          <i className={centerIcon} />
        </div>
      </div>
    </div>
  );
}

interface KineticRevealProps {
  children: React.ReactNode;
  direction?: "up" | "left" | "right" | "scale" | "rotate";
  delay?: number;
  className?: string;
}

/**
 * Scroll-triggered spring entrance with directional and rotational presets.
 */
export function KineticReveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: KineticRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const initialMap = {
    up: { opacity: 0, y: 28 },
    left: { opacity: 0, x: -32 },
    right: { opacity: 0, x: 32 },
    scale: { opacity: 0, scale: 0.88 },
    rotate: { opacity: 0, scale: 0.9, rotate: -6, y: 20 },
  };

  return (
    <motion.div
      initial={initialMap[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * Smooth rolling numeric ticker for live FCFA calculations and counters.
 */
export function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: AnimatedNumberProps) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    if (reduced) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    const controls = animate(currentRef.current, value, {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        currentRef.current = rounded;
        setDisplay(rounded);
      },
    });

    return () => controls.stop();
  }, [value, reduced]);

  return (
    <span className={className}>
      {prefix}
      {display.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

/**
 * Reusable diagonal light-sheen sweep overlay for primary CTAs.
 */
export function ShineOverlay() {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      <span className="animate-shine-sweep absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12" />
    </span>
  );
}
