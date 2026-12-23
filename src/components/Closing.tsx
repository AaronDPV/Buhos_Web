import { useState } from "react";
import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import { brand, contact, schedule } from "../data/menu";
import { closing, finalBand } from "../data/content";

const face = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" } as const;
const shadow = "shadow-[0_14px_34px_-12px_rgb(59_40_32/0.5)]";
const hint =
  "mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-espresso/70 transition-colors duration-150 hover:text-espresso";

const stop = (event: MouseEvent) => event.stopPropagation();

function FlipHint({ label, onFlip }: { label: string; onFlip: () => void }) {
  return (
    <button
      type="button"
      onClick={(event) => {
        stop(event);
        onFlip();
      }}
      className={hint}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4h-4" />
      </svg>
      {label}
    </button>
  );
}

export default function Closing() {
  const [flipped, setFlipped] = useState(false);
  const flip = () => setFlipped((value) => !value);
  const row = schedule[0];

  return (
    <section className="overflow-x-clip bg-crema px-5 py-20 sm:px-6 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto max-w-2xl -rotate-1"
      >
        <div style={{ perspective: 1200 }}>
          <motion.div
            onClick={flip}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformStyle: "preserve-3d" }}
            className="grid min-w-0 cursor-pointer"
          >
            <div
              aria-hidden={flipped}
              inert={flipped}
              style={face}
              className={`relative min-w-0 bg-papel px-7 py-6 sm:px-12 sm:py-8 [grid-area:1/1] ${shadow}`}
            >
              <img
                src="/images/logo2.jpg"
                alt=""
                aria-hidden
                className="absolute right-4 top-4 h-14 w-14 border-2 border-dashed border-terracota/70 bg-papel p-1 object-cover sm:right-6 sm:top-6 sm:h-16 sm:w-16"
              />
              <h2 className="max-w-md pr-16 font-display text-[1.75rem] font-medium italic leading-snug sm:pr-20 sm:text-4xl">
                {finalBand.title}
              </h2>
              <p className="mt-4 max-w-md text-lg text-espresso/80">{finalBand.text}</p>
              <p className="mt-4 font-display italic text-espresso/70">“{closing.quote}”</p>
              <p className="mt-4 text-sm text-espresso/70">
                {brand.name} · {contact.address}, Zárate
              </p>
              <div onClick={stop} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/carta">Ver la carta</Button>
                <Button href="/visitanos" variant="whatsapp">
                  Cómo llegar
                </Button>
              </div>
              <FlipHint label="Toca para girar" onFlip={flip} />
            </div>

            <div
              aria-hidden={!flipped}
              inert={!flipped}
              style={{ ...face, transform: "rotateY(180deg)" }}
              className={`relative flex min-w-0 flex-col items-center justify-center bg-crema px-7 py-6 text-center ring-1 ring-espresso/15 sm:px-12 sm:py-8 [grid-area:1/1] ${shadow}`}
            >
              <div aria-hidden className="pointer-events-none absolute inset-3 border-2 border-dashed border-espresso/35 sm:inset-4" />
              <img
                src="/images/logo2.jpg"
                alt={brand.name}
                className="h-24 w-24 object-contain mix-blend-multiply sm:h-28 sm:w-28"
              />
              <p className="mt-3 max-w-xs font-display text-2xl font-medium italic leading-snug sm:text-3xl">
                {brand.slogan}
              </p>
              <div className="mt-4 h-px w-16 bg-terracota/70" aria-hidden />
              <address className="mt-4 text-base not-italic leading-relaxed text-espresso/85">
                {contact.address}, Zárate · SJL
              </address>
              {row && (
                <p className="mt-1 text-base text-espresso/85">
                  {row.days} · {row.hours}
                </p>
              )}
              <FlipHint label="Clic para volver" onFlip={flip} />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
