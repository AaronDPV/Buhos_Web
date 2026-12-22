import { motion } from "framer-motion";
import { Viewfinder, PhotoCrop } from "./Polaroid";
import { useTilt } from "./useTilt";
import type { LightboxItem } from "./Lightbox";
import { findItem, priceLabel } from "../data/menu";
import { galleryAll } from "../data/photos";

type Entry = (typeof galleryAll)[number];

export default function GalleryCard({ entry, onOpen }: { entry: Entry; onOpen: (item: LightboxItem) => void }) {
  const data = entry.item ? findItem(entry.item) : undefined;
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
        <span className="relative block aspect-[4/5] overflow-hidden border-[6px] border-papel/90 bg-arena">
          <span className="absolute inset-0 transition-transform duration-300 ease-snap group-hover:scale-105">
            <PhotoCrop photo={entry.photo} develop />
          </span>
          <Viewfinder />
          {tilt.enabled && (
            <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={tilt.glareStyle} />
          )}
        </span>
      </motion.button>
      <div className="mt-3 flex min-w-0 flex-col items-start gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
        <p className="min-w-0 font-display text-lg leading-tight">{entry.title}</p>
        {price && (
          <span className="rounded-md border border-crema/30 px-2 py-0.5 text-sm font-semibold tabular-nums">
            {price}
          </span>
        )}
      </div>
    </>
  );
}
