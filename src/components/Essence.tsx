import { useState } from "react";
import { motion } from "framer-motion";
import Polaroid from "./Polaroid";
import Lightbox, { type LightboxItem } from "./Lightbox";
import { essence } from "../data/photos";

export default function Essence() {
  const [active, setActive] = useState<LightboxItem | null>(null);
  return (
    <section id="esencia" className="overflow-x-clip bg-arena py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Café y fotografía, a la misma mesa
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-espresso/80">
            Con calma, buena luz y un detalle que se queda en la memoria. Cada bebida y cada postre
            tienen su propia composición.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {essence.map((entry, index) => (
            <article key={entry.title} className="mx-auto w-full max-w-sm md:max-w-none">
              <Polaroid
                photo={entry.photo}
                tilt={entry.tilt}
                caption={entry.title}
                delay={index * 0.08}
                sizes="(min-width: 768px) 30vw, 90vw"
                onOpen={() => setActive({ photo: entry.photo, title: entry.title, text: entry.text })}
              />
              <p className="mt-4 px-1 text-base leading-relaxed text-espresso/80">{entry.text}</p>
            </article>
          ))}
        </div>
      </div>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </section>
  );
}
