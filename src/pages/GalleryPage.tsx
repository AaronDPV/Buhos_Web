import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import GalleryCard from "../components/GalleryCard";
import Lightbox, { type LightboxItem } from "../components/Lightbox";
import { galleryAll, galleryFilters } from "../data/photos";

// Ángulo final de cada foto sobre la mesa (determinista, por posición).
const rest = [-1.2, 0.8, -0.5, 1.1, -0.9, 0.6, 1.3, -0.7];
const toss = (index: number) => (index % 2 === 0 ? -4 : 4);

const holes =
  "h-3 w-full bg-[repeating-linear-gradient(90deg,#f6efe6_0_12px,transparent_12px_26px)] opacity-80";

export default function GalleryPage() {
  const [filter, setFilter] = useState<(typeof galleryFilters)[number]["id"]>("todos");
  const [active, setActive] = useState<LightboxItem | null>(null);
  const reduce = useReducedMotion();
  const visible = galleryAll.filter((entry) => filter === "todos" || entry.category === filter);

  return (
    <section className="min-h-screen bg-espresso pb-20 pt-28 text-crema sm:pb-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h1 className="font-display text-5xl font-semibold leading-tight sm:text-6xl">
          Hoja de contactos
        </h1>
        <p className="mt-3 max-w-xl text-lg text-crema/75">
          Todo el carrete de Búhos: toca una foto para verla revelada.
        </p>

        <div role="group" aria-label="Filtrar fotos" className="scrollbar-none -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {galleryFilters.map((item) => {
            const selected = item.id === filter;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(item.id)}
                className={`shrink-0 whitespace-nowrap rounded-full border-2 px-4 py-2 text-[0.95rem] font-medium transition-[color,background-color,transform] duration-200 ease-snap active:scale-[0.97] ${
                  selected
                    ? "border-crema bg-crema text-espresso"
                    : "border-crema/30 text-crema/85 hover:border-crema/70"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 bg-[#2a1b15] py-3">
        <div className={holes} aria-hidden />
        <ul className="mx-auto my-4 grid max-w-6xl grid-cols-2 gap-x-3 gap-y-8 px-5 sm:px-6 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((entry, index) => (
              <motion.li
                key={entry.title}
                layout
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, rotate: toss(index) }}
                animate={{ opacity: 1, y: 0, rotate: reduce ? 0 : rest[index % rest.length] }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }}
                transition={{
                  duration: 0.3,
                  ease: [0.23, 1, 0.32, 1],
                  delay: reduce ? 0 : Math.min(index * 0.04, 0.4),
                }}
              >
                <p className="mb-1.5 text-xs font-medium tracking-widest tabular-nums text-arena/70" aria-hidden>
                  ▸ {String(index + 1).padStart(2, "0")}A
                </p>
                <GalleryCard entry={entry} onOpen={setActive} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className={holes} aria-hidden />
      </div>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </section>
  );
}
