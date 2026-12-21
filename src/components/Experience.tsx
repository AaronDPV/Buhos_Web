import { motion } from "framer-motion";
import Polaroid from "./Polaroid";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experiencia" className="overflow-x-clip bg-matcha py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
          La experiencia Búhos
        </h2>
        <p className="mt-3 max-w-xl text-lg text-espresso/75">
          Tres momentos para quedarte un rato.
        </p>

        <div className="mt-14 space-y-14 sm:space-y-20">
          {experience.map((moment, index) => (
            <motion.article
              key={moment.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
              className="grid items-center gap-6 md:grid-cols-2 md:gap-14"
            >
              <div className={`mx-auto w-full max-w-md ${index % 2 === 1 ? "md:order-2" : ""}`}>
                <Polaroid
                  photo={moment.photo}
                  tilt={moment.tilt}
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 768px) 440px, 90vw"
                />
              </div>
              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <h3 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  {moment.title}
                </h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-espresso/80">
                  {moment.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
