import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "./Button";
import { PhotoCrop, Viewfinder } from "./Polaroid";
import { gallery } from "../data/photos";

const holes =
  "h-3 w-full bg-[repeating-linear-gradient(90deg,#f6efe6_0_12px,transparent_12px_26px)] opacity-80";

export default function FilmStrip() {
  return (
    <section className="bg-espresso py-20 text-crema sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Carrete de Búhos
          </h2>
          <p className="mt-3 max-w-xl text-lg text-crema/75">
            Cuatro antojos que vale la pena fotografiar antes del primer sorbo.
          </p>
        </div>
        <Button href="/galeria" variant="ghost" className="border-crema/80 text-crema hover:bg-crema hover:text-espresso">
          Ver toda la galería
        </Button>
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
              <Link to="/galeria" aria-label={`Ver en la galería: ${entry.title}`} className="group block">
                <span className="relative block aspect-[4/5] overflow-hidden bg-arena">
                  <span className="absolute inset-0 transition-transform duration-300 ease-snap group-hover:scale-105">
                    <PhotoCrop photo={entry.photo} develop />
                  </span>
                  <Viewfinder />
                </span>
                <p className="mt-3 font-display text-lg leading-tight">{entry.title}</p>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
        <div className={holes} aria-hidden />
      </div>
    </section>
  );
}
