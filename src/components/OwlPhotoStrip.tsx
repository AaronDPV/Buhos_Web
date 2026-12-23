import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { PhotoCrop, Viewfinder } from "./Polaroid";
import { photos } from "../data/photos";

const shots = [
  { photo: photos.latte, caption: "#01 · Café de especialidad", tilt: -2, to: "/carta#calientes" },
  { photo: photos.matchaFavorito, caption: "#02 · Matcha bien frío", tilt: 1.8, to: "/carta#matcha" },
  { photo: photos.croissantDesayuno, caption: "#03 · Desayuno con calma", tilt: -1.5, to: "/carta#desayunos" },
];

const ease = [0.23, 1, 0.32, 1] as const;
const center = { transformBox: "fill-box", transformOrigin: "center" } as const;
const GAP_MS = 1100;

function Owl({ taken, animate, className }: { taken: number; animate: boolean; className: string }) {
  const ink = "#3B2820";
  const accent = "#C85A27";
  const fire = animate && taken > 0;
  return (
    <svg viewBox="0 0 160 140" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Búho fotógrafo con una cámara analógica">
      <g stroke={ink} strokeWidth="2.5">
        <path d="M80 22C112 22 122 52 120 80C118 112 100 120 80 120C60 120 42 112 40 80C38 52 48 22 80 22Z" />
        <path d="M52 30L46 14L66 24M108 30L114 14L94 24" />
        <circle cx="64" cy="52" r="11" />
        <circle cx="96" cy="52" r="11" />
        <path d="M66 120V128M60 128H72M94 120V128M88 128H100" />
      </g>
      <circle cx="64" cy="52" r="4" fill={ink} />
      <circle cx="96" cy="52" r="4" fill={ink} />
      <path d="M80 59L74 70L80 76L86 70Z" fill={accent} stroke={accent} strokeWidth="1.5" />

      <motion.g
        key={`cam-${taken}`}
        style={center}
        animate={fire ? { rotate: [0, -6, 0] } : undefined}
        transition={{ duration: 0.45, ease }}
      >
        <path d="M44 84C45 102 50 110 56 108M116 84C115 102 110 110 104 108" stroke={ink} strokeWidth="2.5" />
        <rect x="52" y="86" width="56" height="30" rx="5" fill="#F6EFE6" stroke={ink} strokeWidth="2.5" />
        <path d="M64 86V80H78V86" stroke={ink} strokeWidth="2.5" />
        <motion.g
          style={center}
          animate={fire ? { scale: [1, 0.85, 1] } : undefined}
          transition={{ duration: 0.3, ease }}
        >
          <circle cx="80" cy="101" r="10" stroke={ink} strokeWidth="2.5" />
          <circle cx="80" cy="101" r="4.5" stroke={accent} strokeWidth="2.5" />
        </motion.g>
        <circle cx="98" cy="93" r="2.5" fill={accent} />
      </motion.g>

      {fire && (
        <motion.circle
          key={`flash-${taken}`}
          cx="80"
          cy="101"
          r="14"
          fill="#FFFBF5"
          style={center}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: [0, 0.95, 0], scale: [0.4, 1.8, 1.8] }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      )}
    </svg>
  );
}

export default function OwlPhotoStrip() {
  const reduce = useReducedMotion() ?? false;
  const animate = !reduce;
  const [taken, setTaken] = useState(reduce ? shots.length : 0);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.4 });

  useEffect(() => {
    if (!inView || !animate) return;
    let cancelled = false;
    (async () => {
      for (let index = 1; index <= shots.length; index++) {
        if (cancelled) return;
        setTaken(index);
        await new Promise((resolve) => setTimeout(resolve, GAP_MS));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [inView, animate]);

  return (
    <section className="overflow-x-clip bg-matcha py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Cada foto empieza con un clic
        </h2>
        <p className="mt-3 font-display text-lg italic text-espresso/75">
          Capturando el momento · Revelado al bajar
        </p>

        <div ref={stageRef} className="mt-8 lg:mt-12 lg:grid lg:grid-cols-[11rem_1fr] lg:items-start lg:gap-10">
          <Owl taken={taken} animate={animate} className="h-24 w-24 sm:h-28 sm:w-28 lg:h-36 lg:w-36" />

          <ul className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-5 lg:mt-0 lg:gap-8">
            {shots.map((shot, index) => {
              const shown = taken > index;
              return (
                <li key={shot.caption} className="min-w-0 md:even:mt-10">
                  <Link
                    to={shot.to}
                    aria-label={`Ver en la carta: ${shot.caption}`}
                    className="group block transition-[translate] duration-200 ease-snap hover:-translate-y-1"
                  >
                    <motion.figure
                      className="bg-papel p-1.5 pb-2 shadow-[0_10px_28px_-10px_rgb(59_40_32/0.45)] transition-shadow duration-200 group-hover:shadow-[0_16px_32px_-12px_rgb(59_40_32/0.55)] sm:p-2.5"
                      initial={false}
                      animate={
                        shown || !animate
                          ? { opacity: 1, y: 0, scale: 1, rotate: shot.tilt }
                          : { opacity: 0, y: -16, scale: 1.03, rotate: shot.tilt - 3 }
                      }
                      transition={{ duration: 0.55, ease }}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-arena">
                        <motion.div
                          className="absolute inset-0"
                          initial={false}
                          animate={{
                            filter:
                              shown || !animate
                                ? "blur(0px) grayscale(0)"
                                : "blur(8px) grayscale(0.6)",
                          }}
                          transition={{ duration: 0.8, ease }}
                        >
                          <PhotoCrop photo={shot.photo} sizes="(min-width: 1024px) 30vw, 33vw" />
                        </motion.div>
                        <Viewfinder />
                        {animate && shown && (
                          <motion.span
                            aria-hidden
                            className="pointer-events-none absolute inset-0 bg-white"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.65, 0] }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                          />
                        )}
                      </div>
                      <figcaption className="px-0.5 pt-2 font-display text-[0.72rem] leading-tight text-espresso sm:pt-3 sm:text-[0.95rem]">
                        {shot.caption}
                      </figcaption>
                    </motion.figure>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
