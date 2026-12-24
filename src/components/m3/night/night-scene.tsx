"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

/** Site gardé, dessiné en silhouettes. Tout bouge avec `progress`, de 0 (18 h) à 1 (6 h). */

/** Tirage fixe : le ciel est le même sur le serveur et dans le navigateur. */
const stars = (() => {
  let seed = 20261224;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  return Array.from({ length: 130 }, () => ({ x: next() * 100, y: next() * 66, size: 1 + next() * 1.6, opacity: 0.25 + next() * 0.7 }));
})();

const skyline = [
  [0, 70, 96], [74, 52, 140], [130, 90, 78], [226, 46, 170], [276, 84, 112], [366, 60, 150], [430, 100, 88], [536, 50, 188],
  [590, 78, 124], [674, 56, 164], [736, 92, 98], [834, 48, 206], [886, 80, 132], [972, 62, 172], [1040, 96, 92], [1142, 54, 150],
  [1200, 86, 118], [1292, 58, 180], [1356, 90, 104],
] as const;

const officeWindows = Array.from({ length: 24 }, (_, index) => ({
  x: 946 + (index % 8) * 36,
  y: 214 + Math.floor(index / 8) * 44,
  /** Fenêtres allumées en début de nuit, éteintes l'une après l'autre. */
  offAt: [0.16, 0.2, 0.3, 0, 0.24, 0.34, 0, 0.18][(index * 5) % 8],
}));

function OfficeWindow({ x, y, offAt, progress }: (typeof officeWindows)[number] & { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [Math.max(offAt - 0.01, 0), offAt + 0.01], offAt ? [0.85, 0] : [0, 0]);
  return (
    <>
      <rect x={x} y={y} width="24" height="26" fill="#101b40" />
      <motion.rect x={x} y={y} width="24" height="26" fill="#ffd9a0" style={{ opacity }} />
    </>
  );
}

function Lamp({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} 440V292q0-12 12-12h16`} fill="none" stroke="#02050f" strokeWidth="5" />
      <path d={`M${x + 14} 284h28l52 156h-132z`} fill="url(#night-lamp)" />
      <rect x={x + 14} y="277" width="28" height="7" rx="3" fill="#ffe2b0" />
    </g>
  );
}

export function NightScene({ progress }: { progress: MotionValue<number> }) {
  const dusk = useTransform(progress, [0, 0.24], [1, 0]);
  const dawn = useTransform(progress, [0.66, 0.92], [0, 1]);
  const starlight = useTransform(progress, [0.08, 0.28, 0.64, 0.82], [0, 1, 1, 0]);
  const moonX = useTransform(progress, [0.1, 0.85], ["50vw", "68vw"]);
  const moonY = useTransform(progress, [0.1, 0.45, 0.85], ["58svh", "13svh", "60svh"]);
  const lamps = useTransform(progress, [0.05, 0.12, 0.8, 0.88], [0, 1, 1, 0]);

  /** Ronde de l'agent : il longe le mur, va au portail, puis reprend son tour. */
  const guardX = useTransform(progress, [0.1, 0.4, 0.45, 0.52, 0.72, 0.88], [424.1, 565.5, 565.5, 735.1, 735.1, 848.2]);
  const guardY = useTransform(guardX, (x) => -Math.abs(Math.sin(x / 9)) * 2.5);
  const stride = useTransform(guardX, (x) => Math.sin(x / 9) * 20);
  const counterStride = useTransform(stride, (angle) => -angle);
  const torch = useTransform(progress, [0.13, 0.2, 0.76, 0.84], [0, 1, 1, 0]);

  const gateX = useTransform(progress, [0.41, 0.44, 0.565, 0.6], [0, 92, 92, 0]);
  const alert = useTransform(progress, [0.425, 0.44, 0.58, 0.6], [0, 1, 1, 0]);
  const carX = useTransform(progress, [0.46, 0.54, 0.66, 0.74], [1560, 880, 880, 1560]);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[linear-gradient(#050918,#0b1431_55%,#1a2654)]">
      <motion.div style={{ opacity: dusk }} className="absolute inset-0 bg-[linear-gradient(#141c46,#3b3566_34%,#a4566a_56%,#f08a4b_74%)]" />
      <motion.div style={{ opacity: dawn }} className="absolute inset-0 bg-[linear-gradient(#25376f,#4d5c97_36%,#b08fae_56%,#ffc58f_74%)]" />
      <motion.div style={{ opacity: starlight }} className="absolute inset-0">
        {stars.map((star, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-white"
            style={{ left: `${star.x.toFixed(2)}%`, top: `${star.y.toFixed(2)}%`, width: `${star.size.toFixed(2)}px`, height: `${star.size.toFixed(2)}px`, opacity: star.opacity.toFixed(2) }}
          />
        ))}
        <motion.span
          style={{ x: moonX, y: moonY }}
          className="absolute top-0 left-0 size-12 rounded-full bg-[#eef1fb] shadow-[0_0_60px_18px_rgb(200_212_255/.28)] lg:size-16"
        />
      </motion.div>

      <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[52svh] w-full overflow-visible lg:h-[62svh]">
        <defs>
          <linearGradient id="night-lamp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffdca3" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffdca3" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="night-torch" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f4f7ff" stopOpacity=".75" />
            <stop offset="1" stopColor="#f4f7ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="night-beam" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#fff3d6" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff3d6" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="night-alert">
            <stop offset="0" stopColor="#ff6400" stopOpacity=".75" />
            <stop offset="1" stopColor="#ff6400" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="night-haze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0d1737" stopOpacity="0" />
            <stop offset="1" stopColor="#0d1737" stopOpacity=".9" />
          </linearGradient>
        </defs>

        <g fill="#16224c" opacity=".8">
          {skyline.map(([x, width, height]) => (
            <rect key={x} x={x} y={430 - height} width={width} height={height} />
          ))}
        </g>
        <rect y="250" width="1440" height="190" fill="url(#night-haze)" />

        {/* Entrepôt */}
        <path d="M96 440V262l120-46 120 46 120-46 120 46v178z" fill="#0a1230" />
        <path d="M96 262l120-46 120 46 120-46 120 46" fill="none" stroke="#24346e" strokeWidth="2" />
        {[136, 256, 376, 496].map((x) => (
          <path key={x} d={`M${x} 440v-84h56v84M${x} 372h56M${x} 388h56M${x} 404h56M${x} 420h56`} fill="#0e183c" stroke="#1b2856" strokeWidth="1.500" />
        ))}

        {/* Bureaux */}
        <path d="M926 440V190h320v250z" fill="#0a1230" />
        <path d="M926 190h320M1130 190v-26h60v26" fill="#0a1230" stroke="#24346e" strokeWidth="2" />
        {officeWindows.map((item) => (
          <OfficeWindow key={`${item.x}-${item.y}`} {...item} progress={progress} />
        ))}

        <motion.g style={{ opacity: lamps }}>
          <Lamp x={330} />
          <Lamp x={862} />
          <Lamp x={1290} />
        </motion.g>

        {/* Mur d'enceinte, avec l'ouverture du portail entre 690 et 782 */}
        <path d="M0 382h690v62H0zM782 382h658v62H782z" fill="#050a1d" />
        <path d="M0 382h690M782 382h658" stroke="#223166" strokeWidth="2" />
        <path d="M682 364h12v80h-12zM778 364h12v80h-12z" fill="#03071a" />

        {/* Portail coulissant */}
        <motion.g style={{ x: gateX }} stroke="#3a4c8d" strokeWidth="3" fill="none">
          <path d="M694 378h84M694 438h84" />
          {Array.from({ length: 8 }, (_, index) => (
            <path key={index} d={`M${698 + index * 11} 378v60`} />
          ))}
        </motion.g>

        {/* Poste de garde */}
        <path d="M604 440V340h70v100z" fill="#03071a" />
        <path d="M596 334h86v8h-86z" fill="#0b1434" />
        <path d="M614 354h50v32h-50z" fill="#ffd9a0" opacity=".92" />
        <path d="M639 354v32" stroke="#03071a" strokeWidth="3" />

        {/* Alerte */}
        <motion.g style={{ opacity: alert }}>
          <circle cx="784" cy="354" r="130" fill="url(#night-alert)" className="origin-[784px_354px] animate-pulse motion-reduce:animate-none" />
          <circle cx="784" cy="356" r="7" fill="#ff7a1f" />
        </motion.g>

        <path d="M0 440h1440v80H0z" fill="#02050f" />
        <path d="M0 441h1440" stroke="#1c2958" strokeWidth="2" />

        {/* Agent */}
        <motion.g style={{ x: guardX, y: guardY }}>
          <g transform="translate(0 446) scale(1.35) translate(0 -446)">
            <motion.path style={{ opacity: torch }} d="M26 398L196 372v84z" fill="url(#night-torch)" />
            <g fill="#010309" stroke="#5366ab" strokeWidth="1.200" strokeLinejoin="round">
              <motion.path style={{ rotate: stride, originX: 0.5, originY: 0 }} d="M-4 410h8l1 32h9v4H-3z" />
              <motion.path style={{ rotate: counterStride, originX: 0.5, originY: 0 }} d="M-4 410h8l1 32h9v4H-3z" />
              <path d="M-9 378q9-6 18 0l2 35h-22z" />
              <path d="M3 382l9 13 13 1v5l-16 0-10-13z" />
              <circle cx="1" cy="367" r="7.500" />
              <path d="M-8 364q1-9 9-9t9 7l6 2v2H-8z" />
            </g>
          </g>
        </motion.g>

        {/* Véhicule d'intervention, tourné vers le portail */}
        <motion.g style={{ x: carX }}>
          <path d="M8 420L-210 396v56L8 430z" fill="url(#night-beam)" />
          <path d="M4 434v-16q2-9 16-11l30-4 22-24q5-5 13-5h66q9 0 13 7l12 23 6 5v25z" fill="#010309" stroke="#5366ab" strokeWidth="1.500" />
          <path d="M60 402l17-19q3-3 8-3h21v22zM113 380h32q5 0 8 5l9 17h-49z" fill="#1c2a5c" />
          <path d="M96 368h34v6H96z" fill="#ff6400" className="animate-pulse motion-reduce:animate-none" />
          <path d="M5 417h10v7H4z" fill="#fff3d6" />
          <path d="M20 426h155v3H20z" fill="#ff6400" opacity=".85" />
          <circle cx="42" cy="434" r="14" fill="#010309" stroke="#5366ab" strokeWidth="1.500" />
          <circle cx="148" cy="434" r="14" fill="#010309" stroke="#5366ab" strokeWidth="1.500" />
        </motion.g>
      </svg>
      <div className="absolute inset-0 bg-linear-to-r from-[#050918]/45 to-transparent to-60%" />
    </div>
  );
}
