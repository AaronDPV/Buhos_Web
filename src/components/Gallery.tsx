import { useState } from "react";
import { motion } from "framer-motion";
import { Viewfinder, PhotoCrop } from "./Polaroid";
import { useTilt } from "./useTilt";
import Lightbox, { type LightboxItem } from "./Lightbox";
import { findItem, priceLabel } from "../data/menu";
import { gallery } from "../data/photos";

const holes =
  "h-3 w-full bg-[repeating-linear-gradient(90deg,#f6efe6_0_12px,transparent_12px_26px)] opacity-80";

type Entry = (typeof gallery)[number];

function GalleryCard({ entry, onOpen }: { entry: Entry; onOpen: (item: LightboxItem) => void }) {
  const data = findItem(entry.item);
  const price = data && priceLabel(data.price, data.size);
  const tilt = useTilt();

  return (
    <>
      <motion.button
        type="button"
        onClick={() => onOpen({ photo: entry.photo, title: entry.title, text: entry.text, price })}
        aria-label={`Ver foto: ${entry.title}`}
        whileHover={{ y: -6, transition: { duration: 0.25, ease: [0.23, 1, 0.32, 1] } }}
        style={tilt.enabled ? tilt.style : undefined}
        {...(tilt.enabled ? tilt.handlers : {})}
        className="group block w-full cursor-zoom-in"
      >
        <span className="relative block aspect-[4/5] overflow-hidden bg-arena">
          <span className="absolute inset-0 transition-transform duration-300 ease-snap group-hover:scale-105">
            <PhotoCrop photo={entry.photo} develop />
          </span>
          <Viewfinder />
          {tilt.enabled && (
            <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={tilt.glareStyle} />
          )}
        </span>
      </motion.button>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="font-display text-lg leading-tight">{entry.title}</p>
        {price && (
          <span className="shrink-0 rounded-md border border-crema/30 px-2 py-0.5 text-sm font-semibold tabular-nums">
            {price}
          </span>
        )}
      </div>
    </>
  );
}

export default function Gallery() {
  const [active, setActive] = useState<LightboxItem | null>(null);
  return (
    <section id="carrete" className="bg-espresso py-20 text-crema sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Carrete de Búhos
        </h2>
        <p className="mt-3 max-w-xl text-lg text-crema/75">
          Cuatro antojos que vale la pena fotografiar antes del primer sorbo.
        </p>
      </div>

      <div className="mt-10 bg-[#2a1b15] py-3">
        <div className={holes} aria-hidden />
        <motion.ul
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="scrollbar-none mx-auto my-3 flex max-w-6xl snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:px-6 lg:grid lg:grid-cols-4 lg:overflow-visible"
        >
          {gallery.map((entry) => (
            <motion.li
              key={entry.title}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] } },
              }}
              className="w-[72%] shrink-0 snap-center sm:w-[46%] lg:w-auto"
            >
              <GalleryCard entry={entry} onOpen={setActive} />
            </motion.li>
          ))}
        </motion.ul>
        <div className={holes} aria-hidden />
      </div>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </section>
  );
}
