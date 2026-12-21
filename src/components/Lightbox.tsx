import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PhotoCrop, Viewfinder } from "./Polaroid";
import type { Photo } from "../data/photos";

export type LightboxItem = {
  photo: Photo;
  title: string;
  text?: string;
  price?: string;
};

type Props = {
  item: LightboxItem | null;
  onClose: () => void;
};

export default function Lightbox({ item, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-espresso/85 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] } }}
          onClick={onClose}
        >
          <motion.figure
            className="relative my-auto w-[min(88vw,24rem)] bg-papel p-3 pb-5 shadow-[0_24px_60px_-16px_rgb(0_0_0/0.6)]"
            initial={{ opacity: 0, scale: 0.95, y: 12, rotate: -1.5 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              rotate: -1,
              transition: { duration: 0.25, ease: [0.23, 1, 0.32, 1] },
            }}
            exit={{
              opacity: 0,
              scale: 0.97,
              transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] },
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-arena">
              <PhotoCrop photo={item.photo} sizes="(min-width: 640px) 384px, 88vw" />
              <Viewfinder />
            </div>
            <figcaption className="px-1 pt-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold leading-tight text-espresso">
                  {item.title}
                </h3>
                {item.price && (
                  <span className="shrink-0 rounded-md border border-espresso/40 px-2 py-0.5 text-sm font-semibold tabular-nums text-espresso">
                    {item.price}
                  </span>
                )}
              </div>
              {item.text && (
                <p className="mt-2 text-base leading-relaxed text-espresso/80">{item.text}</p>
              )}
            </figcaption>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar visor"
              className="absolute -right-2 -top-2 flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-crema shadow-lg transition-[background-color,transform] duration-150 ease-snap hover:bg-[#4d352b] active:scale-[0.97]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
