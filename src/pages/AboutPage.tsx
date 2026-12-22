import { motion } from "framer-motion";
import Essence from "../components/Essence";
import Polaroid from "../components/Polaroid";
import Experience from "../components/Experience";
import { editorial, story } from "../data/content";
import { photos } from "../data/photos";

const rise = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export default function AboutPage() {
  return (
    <>
      <section className="overflow-x-clip bg-crema pt-14">
        <div className="mx-auto grid max-w-5xl gap-12 px-5 py-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:items-center md:py-24">
          <motion.div {...rise}>
            <h1 className="font-display text-5xl font-semibold leading-[1] tracking-tight sm:text-6xl">
              Café y fotografía, a la misma mesa
            </h1>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-espresso/80">
              {story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
          <div className="relative mx-auto h-[24rem] w-full max-w-sm sm:h-[28rem]">
            <Polaroid photo={photos.fotografia} tilt={-4} viewfinder className="absolute left-0 top-0 w-[68%]" />
            <Polaroid photo={photos.latte} tilt={4} delay={0.15} className="absolute bottom-0 right-0 w-[60%]" />
          </div>
        </div>
      </section>

      <Essence />

      <section className="bg-crema py-20 sm:py-28">
        <motion.div {...rise} className="mx-auto max-w-3xl px-5 sm:px-6">
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {editorial.title}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-espresso/80 sm:columns-2 sm:gap-10">
            {editorial.paragraphs.map((paragraph) => (
              <p key={paragraph} className="break-inside-avoid">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </section>

      <Experience />
    </>
  );
}
