import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { BusinessSector } from "../LandingHero";

export type CharacterMood = "zen" | "chaos";
export type CustomerState = "browsing" | "paid";

interface CharacterProps {
  mood?: CharacterMood;
  className?: string;
}

interface CustomerProps {
  state?: CustomerState;
  className?: string;
}

interface IzaProps {
  active?: boolean;
  className?: string;
}

/**
 * Shared blinking eye group with optional subtle side-to-side glance.
 */
function AnimatedEyes({
  y = 82,
  leftX = 88,
  rightX = 112,
  reduced,
  chaos = false,
}: {
  y?: number;
  leftX?: number;
  rightX?: number;
  reduced: boolean | null;
  chaos?: boolean;
}) {
  return (
    <motion.g
      animate={
        reduced
          ? undefined
          : {
              scaleY: [1, 1, 0.1, 1, 1],
              x: chaos ? [-1.5, 1.5, -1.5] : [0, 1, 0, -1, 0],
            }
      }
      transition={{
        scaleY: {
          duration: 3.8,
          repeat: Infinity,
          times: [0, 0.92, 0.95, 0.98, 1],
          ease: "easeInOut",
        },
        x: {
          duration: chaos ? 0.9 : 4.6,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      style={{ transformOrigin: `100px ${y}px` }}
    >
      <circle cx={leftX} cy={y} r={chaos ? 3.5 : 3.2} fill="#141210" />
      <circle cx={rightX} cy={y} r={chaos ? 3.5 : 3.2} fill="#141210" />
      <circle cx={leftX - 0.9} cy={y - 1} r={1} fill="#FFFFFF" opacity={0.85} />
      <circle cx={rightX - 0.9} cy={y - 1} r={1} fill="#FFFFFF" opacity={0.85} />
    </motion.g>
  );
}

/**
 * Rotating dashed orbital halo for zen/active characters.
 */
function RotatingHalo({
  cx = 100,
  cy = 106,
  r = 78,
  color = "#FF6B00",
  reduced,
}: {
  cx?: number;
  cy?: number;
  r?: number;
  color?: string;
  reduced: boolean | null;
}) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      stroke={color}
      strokeOpacity="0.28"
      strokeWidth="1.8"
      strokeDasharray="6 9"
      fill="none"
      animate={reduced ? undefined : { rotate: 360 }}
      transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    />
  );
}

/**
 * Spinning 4-point sparkle accent.
 */
function SpinningSparkle({
  x,
  y,
  size = 10,
  color = "#FF6B00",
  reduced,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  reduced: boolean | null;
}) {
  const half = size / 2;
  return (
    <motion.g
      animate={
        reduced
          ? undefined
          : {
              rotate: [0, 180, 360],
              scale: [0.85, 1.15, 0.85],
            }
      }
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      <path
        d={`M ${x} ${y - half} Q ${x} ${y} ${x + half} ${y} Q ${x} ${y} ${x} ${y + half} Q ${x} ${y} ${x - half} ${y} Q ${x} ${y} ${x} ${y - half} Z`}
        fill={color}
      />
    </motion.g>
  );
}

/**
 * 1. Chef Aminata — Restauratrice béninoise avec foulard chaud & tablier d'atelier.
 */
export function ChefAminataCharacter({ mood = "zen", className = "w-44 h-44" }: CharacterProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const isChaos = mood === "chaos";

  return (
    <motion.svg
      viewBox="0 0 200 210"
      fill="none"
      aria-hidden="true"
      className={className}
      initial={false}
      animate={
        reduced
          ? undefined
          : isChaos
          ? { x: [0, -2, 2, -1.5, 0], y: [0, -2, 0] }
          : { y: [0, -7, 0], rotate: [-2, 2, -2] }
      }
      transition={
        isChaos
          ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
          : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
      }
      style={{ transformOrigin: "100px 120px" }}
    >
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={isChaos ? "#EF4444" : "#10B981"} stopOpacity="0.24" />
          <stop offset="100%" stopColor={isChaos ? "#FF6B00" : "#FF6B00"} stopOpacity="0.02" />
        </radialGradient>
        <linearGradient id={`${uid}-wrap`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7E1D" />
          <stop offset="100%" stopColor="#D94E00" />
        </linearGradient>
      </defs>

      {/* Ambient halo & rotating ring */}
      <circle cx="100" cy="108" r="82" fill={`url(#${uid}-bg)`} />
      <RotatingHalo cx={100} cy={108} r={78} color={isChaos ? "#EF4444" : "#10B981"} reduced={reduced} />

      {/* Shoulders & Chef Tunic */}
      <path d="M42 194 C44 150, 68 134, 100 134 C132 134, 156 150, 158 194 Z" fill="#1E1B18" />
      <path d="M66 138 L134 138 L140 194 L60 194 Z" fill="#FFFBF7" stroke="#E8E4DE" strokeWidth="2" />
      <rect x="82" y="162" width="36" height="22" rx="6" fill="#FFF3E8" stroke="#FF6B00" strokeWidth="1.5" />
      <path d="M90 173 H110" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" />

      {/* Neck & Face */}
      <rect x="89" y="114" width="22" height="24" rx="10" fill="#6E412A" />
      <ellipse cx="100" cy="88" rx="28" ry="32" fill="#7D4B32" />
      <ellipse cx="79" cy="95" rx="5" ry="3" fill="#B85C45" opacity="0.45" />
      <ellipse cx="121" cy="95" rx="5" ry="3" fill="#B85C45" opacity="0.45" />
      <circle cx="71" cy="96" r="5" stroke="#FBBF24" strokeWidth="2.5" />
      <circle cx="129" cy="96" r="5" stroke="#FBBF24" strokeWidth="2.5" />

      {/* Sculpted Gele */}
      <path
        d="M68 74 C66 46, 86 32, 104 34 C126 36, 134 52, 132 74 C122 66, 80 66, 68 74 Z"
        fill={`url(#${uid}-wrap)`}
      />
      <path d="M72 64 C88 53, 114 53, 128 64" stroke="#FFD0AD" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <circle cx="117" cy="48" r="10" fill="#EA580C" />
      <path d="M111 45 C115 41, 121 43, 123 49" stroke="#FFD0AD" strokeWidth="2" strokeLinecap="round" />

      {isChaos ? (
        <>
          <path d="M81 74 L93 78" stroke="#141210" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M119 74 L107 78" stroke="#141210" strokeWidth="2.6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M81 76 Q88 72 94 75" stroke="#141210" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M106 75 Q112 72 119 76" stroke="#141210" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      <AnimatedEyes y={84} leftX={88} rightX={112} reduced={reduced} chaos={isChaos} />
      <path d="M100 86 L98 94 Q100 96 103 94" stroke="#542F1E" strokeWidth="2" strokeLinecap="round" />

      {isChaos ? (
        <path d="M90 105 Q100 99 110 105" stroke="#141210" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="M89 102 Q100 112 111 102" stroke="#141210" strokeWidth="2.6" strokeLinecap="round" />
      )}

      {isChaos ? (
        <g>
          <motion.path
            d="M132 68 C132 68, 138 76, 138 80 C138 83.5, 135.5 86, 132 86 C128.5 86, 126 83.5, 126 80 C126 76, 132 68, 132 68 Z"
            fill="#38BDF8"
            animate={reduced ? undefined : { y: [0, 7, 0], opacity: [1, 0.9, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          {/* Vibrating phone + radiating alert arcs */}
          <motion.g
            animate={reduced ? undefined : { rotate: [-12, 12, -12] }}
            transition={{ duration: 0.28, repeat: Infinity }}
            style={{ transformOrigin: "46px 158px" }}
          >
            <rect x="34" y="138" width="24" height="40" rx="5" fill="#18181B" stroke="#EF4444" strokeWidth="2" />
            <rect x="38" y="144" width="16" height="24" rx="2" fill="#27272A" />
            <circle cx="46" cy="156" r="4" fill="#EF4444" />
          </motion.g>
          <motion.path
            d="M27 146 Q21 156 27 166"
            stroke="#EF4444"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={reduced ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 0.9, repeat: Infinity }}
            style={{ transformOrigin: "26px 156px" }}
          />
        </g>
      ) : (
        <g>
          <SpinningSparkle x={42} y={54} size={13} color="#FF6B00" reduced={reduced} />
          <motion.g
            animate={reduced ? undefined : { y: [0, -7, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "156px 145px" }}
          >
            <rect x="136" y="122" width="40" height="50" rx="8" fill="#141210" stroke="#FF6B00" strokeWidth="2" />
            <rect x="141" y="128" width="30" height="34" rx="4" fill="#1F1D1A" />
            <path d="M147 141 H165 M147 148 H159" stroke="#FF6B00" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="168" cy="120" r="11" fill="#059669" />
            <path d="M163 120 L166.5 123.5 L173.5 116.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
          {/* Active wooden stirring ladle */}
          <motion.g
            animate={reduced ? undefined : { rotate: [-14, 12, -14] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "46px 175px" }}
          >
            <rect x="42" y="138" width="6" height="44" rx="3" fill="#D97706" />
            <ellipse cx="45" cy="132" rx="10" ry="14" fill="#F59E0B" />
          </motion.g>
        </g>
      )}
    </motion.svg>
  );
}

/**
 * 2. Merchant Koffi — Fondateur boutique e-commerce moderne avec lunettes & colis.
 */
export function MerchantKoffiCharacter({ mood = "zen", className = "w-44 h-44" }: CharacterProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const isChaos = mood === "chaos";

  return (
    <motion.svg
      viewBox="0 0 200 210"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={
        reduced
          ? undefined
          : isChaos
          ? { x: [0, -2, 2, 0], rotate: [-1.5, 1.5, -1.5] }
          : { y: [0, -7, 0], rotate: [-2.5, 2.5, -2.5] }
      }
      transition={{ duration: isChaos ? 1.15 : 3.4, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "100px 120px" }}
    >
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={isChaos ? "#EF4444" : "#FF6B00"} stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.02" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="108" r="82" fill={`url(#${uid}-bg)`} />
      <RotatingHalo cx={100} cy={108} r={78} color={isChaos ? "#EF4444" : "#FF6B00"} reduced={reduced} />

      <path d="M42 194 C45 150, 68 134, 100 134 C132 134, 155 150, 158 194 Z" fill="#27272A" />
      <path d="M84 135 L100 158 L116 135" fill="#FFFBF7" />
      <path d="M88 136 L100 162 L112 136" stroke="#FF6B00" strokeWidth="2.5" fill="none" />
      <rect x="89" y="114" width="22" height="24" rx="10" fill="#5D3522" />
      <path d="M72 78 C70 50, 84 40, 100 40 C116 40, 130 50, 128 78 Z" fill="#141210" />
      <ellipse cx="100" cy="88" rx="27" ry="31" fill="#6E412A" />
      <path
        d="M75 94 C76 112, 88 120, 100 120 C112 120, 124 112, 125 94 C120 105, 111 110, 100 110 C89 110, 80 105, 75 94 Z"
        fill="#141210"
        opacity="0.85"
      />

      <rect x="78" y="77" width="19" height="14" rx="4" stroke="#F4F4F5" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.1" />
      <rect x="103" y="77" width="19" height="14" rx="4" stroke="#F4F4F5" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.1" />
      <path d="M97 83 H103" stroke="#F4F4F5" strokeWidth="2.2" />

      <AnimatedEyes y={84} leftX={87.5} rightX={112.5} reduced={reduced} chaos={isChaos} />

      {isChaos ? (
        <path d="M92 104 Q100 99 108 104" stroke="#FFFBF7" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <path d="M90 101 Q100 110 110 101" stroke="#FFFBF7" strokeWidth="2.4" strokeLinecap="round" />
      )}

      {isChaos ? (
        <g>
          <motion.g
            animate={reduced ? undefined : { y: [0, -6, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ transformOrigin: "154px 66px" }}
          >
            <rect x="132" y="54" width="44" height="24" rx="8" fill="#EF4444" />
            <text x="154" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="monospace">
              47 DM
            </text>
          </motion.g>
          <motion.g
            animate={reduced ? undefined : { y: [0, 5, 0], rotate: [5, -5, 5] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{ transformOrigin: "45px 140px" }}
          >
            <rect x="24" y="128" width="42" height="24" rx="8" fill="#18181B" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="45" y="144" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">
              Prix ??
            </text>
          </motion.g>
        </g>
      ) : (
        <g>
          <SpinningSparkle x={44} y={60} size={12} color="#F59E0B" reduced={reduced} />
          <motion.g
            animate={reduced ? undefined : { y: [0, -7, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "156px 150px" }}
          >
            <rect x="134" y="132" width="44" height="38" rx="8" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <path d="M134 146 H178 M156 132 V170" stroke="#FFFBEB" strokeWidth="2.5" opacity="0.8" />
            <circle cx="172" cy="130" r="10" fill="#059669" />
            <path d="M167.5 130 L170.5 133 L176.5 127" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </g>
      )}
    </motion.svg>
  );
}

/**
 * 3. Host Clarisse — Propriétaire de résidence / hôtel avec badge clé & tablette.
 */
export function HostClarisseCharacter({ mood = "zen", className = "w-44 h-44" }: CharacterProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const isChaos = mood === "chaos";

  return (
    <motion.svg
      viewBox="0 0 200 210"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={reduced ? undefined : { y: [0, -7, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: isChaos ? 1.5 : 3.3, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "100px 120px" }}
    >
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={isChaos ? "#EF4444" : "#3B82F6"} stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.02" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="108" r="82" fill={`url(#${uid}-bg)`} />
      <RotatingHalo cx={100} cy={108} r={78} color={isChaos ? "#EF4444" : "#3B82F6"} reduced={reduced} />

      <path d="M42 194 C45 150, 68 134, 100 134 C132 134, 155 150, 158 194 Z" fill="#1E293B" />
      <path d="M84 134 L100 164 L116 134 Z" fill="#FFFBF7" />
      <rect x="116" y="152" width="22" height="10" rx="3" fill="#FF6B00" />
      <rect x="89" y="114" width="22" height="24" rx="10" fill="#7D4B32" />
      <circle cx="100" cy="44" r="17" fill="#141210" />
      <path d="M70 84 C68 54, 82 44, 100 44 C118 44, 132 54, 130 84 Z" fill="#141210" />
      <ellipse cx="100" cy="88" rx="27" ry="31" fill="#8C563C" />
      <circle cx="72" cy="94" r="4" fill="#FBBF24" />
      <circle cx="128" cy="94" r="4" fill="#FBBF24" />

      {isChaos ? (
        <>
          <path d="M81 74 L93 78" stroke="#141210" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M119 74 L107 78" stroke="#141210" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M81 76 Q88 73 94 75" stroke="#141210" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M106 75 Q112 73 119 76" stroke="#141210" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      <AnimatedEyes y={84} leftX={88} rightX={112} reduced={reduced} chaos={isChaos} />

      {isChaos ? (
        <path d="M91 104 Q100 99 109 104" stroke="#141210" strokeWidth="2.4" strokeLinecap="round" />
      ) : (
        <path d="M90 101 Q100 110 110 101" stroke="#141210" strokeWidth="2.5" strokeLinecap="round" />
      )}

      {isChaos ? (
        <motion.g
          animate={reduced ? undefined : { rotate: [-9, 9, -9] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          style={{ transformOrigin: "152px 136px" }}
        >
          <rect x="132" y="114" width="40" height="48" rx="6" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2" />
          <path d="M140 126 H164 M140 136 H164 M140 146 H154" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M142 122 L162 152" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>
      ) : (
        <g>
          <SpinningSparkle x={42} y={56} size={12} color="#3B82F6" reduced={reduced} />
          <motion.g
            animate={reduced ? undefined : { y: [0, -6, 0], rotate: [-8, 8, -8] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "155px 142px" }}
          >
            <rect x="134" y="128" width="42" height="28" rx="6" fill="#0F172A" stroke="#FBBF24" strokeWidth="2" />
            <circle cx="146" cy="142" r="5" fill="#FBBF24" />
            <path d="M155 138 H168 M155 145 H164" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <circle cx="172" cy="126" r="10" fill="#059669" />
            <path d="M167.5 126 L170.5 129 L176.5 123" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </g>
      )}
    </motion.svg>
  );
}

/**
 * 4. Client avec smartphone — Starburst rotatif lors du paiement MoMo validé.
 */
export function CustomerPhoneCharacter({ state = "browsing", className = "w-36 h-36" }: CustomerProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const isPaid = state === "paid";

  return (
    <motion.svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={reduced ? undefined : { y: [0, isPaid ? -7 : -4, 0], rotate: isPaid ? [-2, 2, -2] : 0 }}
      transition={{ duration: isPaid ? 2 : 3, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "90px 100px" }}
    >
      <defs>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={isPaid ? "#10B981" : "#FF6B00"} stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="90" cy="90" r="76" fill={`url(#${uid}-glow)`} />

      {/* Rotating starburst rays when paid */}
      {isPaid && !reduced && (
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "131px 131px" }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="131"
              y1="95"
              x2="131"
              y2="103"
              stroke="#10B981"
              strokeWidth="2.2"
              strokeLinecap="round"
              transform={`rotate(${deg} 131 131)`}
            />
          ))}
        </motion.g>
      )}

      <path d="M36 168 C40 130, 62 118, 90 118 C118 118, 140 130, 144 168 Z" fill="#FF6B00" />
      <rect x="80" y="100" width="20" height="22" rx="9" fill="#6E412A" />
      <path d="M64 72 C64 46, 78 38, 90 38 C102 38, 116 46, 116 72 Z" fill="#141210" />
      <ellipse cx="90" cy="78" rx="24" ry="27" fill="#7D4B32" />
      <AnimatedEyes y={75} leftX={80} rightX={100} reduced={reduced} />
      <path d="M81 91 Q90 99 99 91" stroke="#141210" strokeWidth="2.4" strokeLinecap="round" />

      <rect x="112" y="102" width="38" height="60" rx="8" fill="#141210" stroke="#E8E4DE" strokeWidth="2" />
      <rect x="117" y="109" width="28" height="44" rx="4" fill={isPaid ? "#064E3B" : "#1F1D1A"} />

      {isPaid ? (
        <motion.g
          initial={reduced ? false : { scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
        >
          <circle cx="131" cy="131" r="10" fill="#10B981" />
          <path d="M126.5 131 L129.5 134 L135.5 128" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      ) : (
        <g>
          <motion.rect
            x="121"
            y="116"
            width="20"
            height="8"
            rx="2"
            fill="#FF6B00"
            animate={reduced ? undefined : { opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <rect x="121" y="128" width="20" height="4" rx="2" fill="#52525B" />
          <rect x="121" y="136" width="14" height="4" rx="2" fill="#52525B" />
        </g>
      )}
    </motion.svg>
  );
}

/**
 * 5. IZA Mascot — Dual counter-rotating orbital rings + reactive voice equalizer.
 */
export function IzaMascotCharacter({ active = false, className = "w-32 h-32" }: IzaProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={reduced ? undefined : { y: [0, -6, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "80px 80px" }}
    >
      <defs>
        <radialGradient id={`${uid}-core`} cx="45%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FF914D" />
          <stop offset="60%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#C2410C" />
        </radialGradient>
      </defs>

      {/* Outer clockwise orbital ring */}
      <motion.ellipse
        cx="80"
        cy="80"
        rx="66"
        ry="24"
        stroke="#FF6B00"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeDasharray="7 6"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "80px 80px" }}
      />

      {/* Inner counter-clockwise orbital ring */}
      <motion.ellipse
        cx="80"
        cy="80"
        rx="56"
        ry="20"
        stroke="#10B981"
        strokeOpacity="0.38"
        strokeWidth="1.6"
        strokeDasharray="4 7"
        animate={reduced ? undefined : { rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "80px 80px" }}
      />

      {/* AI Head Shell */}
      <rect x="38" y="34" width="84" height="76" rx="28" fill="#18181B" stroke={`url(#${uid}-core)`} strokeWidth="3" />
      <line x1="80" y1="34" x2="80" y2="20" stroke="#FF6B00" strokeWidth="3" strokeLinecap="round" />
      <motion.circle
        cx="80"
        cy="17"
        r="6"
        fill="#FF6B00"
        animate={reduced ? undefined : { scale: active ? [1, 1.45, 1] : [1, 1.2, 1] }}
        transition={{ duration: active ? 0.75 : 1.8, repeat: Infinity }}
      />

      {/* Visor Screen */}
      <rect x="49" y="48" width="62" height="44" rx="16" fill="#09090B" />

      {/* Glancing & Blinking Eyes */}
      <motion.g
        animate={reduced ? undefined : { x: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.rect
          x="62"
          y="62"
          width="10"
          height="13"
          rx="5"
          fill="#FF6B00"
          animate={reduced ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
          style={{ transformOrigin: "67px 68px" }}
        />
        <motion.rect
          x="88"
          y="62"
          width="10"
          height="13"
          rx="5"
          fill="#FF6B00"
          animate={reduced ? undefined : { scaleY: [1, 1, 0.12, 1, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
          style={{ transformOrigin: "93px 68px" }}
        />
      </motion.g>

      <path d="M72 82 Q80 88 88 82" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />

      {/* Voice Equalizer Bars */}
      <g>
        {[0, 1, 2, 3, 4].map((bar) => (
          <motion.rect
            key={bar}
            x={56 + bar * 11}
            y="122"
            width="6"
            height="18"
            rx="3"
            fill={bar === 2 ? "#10B981" : "#FF6B00"}
            animate={
              reduced
                ? undefined
                : {
                    scaleY: active ? [0.4, 1.45, 0.45, 1.25, 0.4] : [0.45, 1.05, 0.45],
                  }
            }
            transition={{
              duration: active ? 0.58 : 1.45,
              repeat: Infinity,
              delay: bar * 0.11,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: `${59 + bar * 11}px 131px` }}
          />
        ))}
      </g>
    </motion.svg>
  );
}

/**
 * 6. Partner Marc — Coin-spin shimmer 20% + floating MoMo badge.
 */
export function PartnerMarcCharacter({ className = "w-44 h-44" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={reduced ? undefined : { y: [0, -6, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "100px 115px" }}
    >
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.02" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="104" r="80" fill={`url(#${uid}-bg)`} />
      <RotatingHalo cx={100} cy={104} r={76} color="#10B981" reduced={reduced} />

      <path d="M44 188 C48 144, 70 130, 100 130 C130 130, 152 144, 156 188 Z" fill="#0F172A" />
      <path d="M84 130 L100 150 L116 130" stroke="#10B981" strokeWidth="3" fill="none" />
      <rect x="89" y="110" width="22" height="22" rx="10" fill="#6E412A" />
      <path d="M72 74 C70 46, 86 38, 100 38 C114 38, 130 46, 128 74 Z" fill="#141210" />
      <ellipse cx="100" cy="84" rx="26" ry="30" fill="#7D4B32" />

      <AnimatedEyes y={80} leftX={88} rightX={112} reduced={reduced} />
      <path d="M89 96 Q100 106 111 96" stroke="#141210" strokeWidth="2.5" strokeLinecap="round" />

      {/* Spinning 20% MoMo Coin */}
      <motion.g
        animate={reduced ? undefined : { y: [0, -8, 0], scaleX: [1, 0.78, 1], rotate: [-8, 8, -8] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "154px 72px" }}
      >
        <circle cx="154" cy="72" r="20" fill="#FF6B00" stroke="#FFF3E8" strokeWidth="3" />
        <text x="154" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="monospace">
          20%
        </text>
      </motion.g>

      <motion.g
        animate={reduced ? undefined : { y: [0, -6, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 2.9, delay: 0.35, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "46px 119px" }}
      >
        <rect x="24" y="106" width="44" height="26" rx="8" fill="#059669" />
        <text x="46" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="monospace">
          +MoMo
        </text>
      </motion.g>
    </motion.svg>
  );
}

/**
 * Helper mapping active sector to the corresponding animated merchant character.
 */
export function SectorCharacter({
  sector,
  mood = "zen",
  className,
}: {
  sector: BusinessSector;
  mood?: CharacterMood;
  className?: string;
}) {
  if (sector === "ecommerce") {
    return <MerchantKoffiCharacter mood={mood} className={className} />;
  }
  if (sector === "hotel") {
    return <HostClarisseCharacter mood={mood} className={className} />;
  }
  return <ChefAminataCharacter mood={mood} className={className} />;
}
