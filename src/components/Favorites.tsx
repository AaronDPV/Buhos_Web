import { motion } from "framer-motion";
import Button from "./Button";
import AddButton from "../cart/AddButton";
import { PhotoCrop, Viewfinder } from "./Polaroid";
import { findItem, priceLabel, whatsappUrl } from "../data/menu";
import { favorites, orderMessage } from "../data/content";

const ease = [0.23, 1, 0.32, 1] as const;

export default function Favorites() {
  return (
    <section id="favoritos" className="bg-crema py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Favoritos del barista
        </h2>
        <p className="mt-3 max-w-xl text-lg text-espresso/75">
          Para pedir sin dudar: tres antojos de la carta.
        </p>

        <motion.ul
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6"
        >
          {favorites.map((favorite, index) => {
            const data = findItem(favorite.item);
            return (
              <motion.li
                key={favorite.name}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                }}
                className={index === 1 ? "md:mt-10" : ""}
              >
                <article
                  className="bg-papel p-3 pb-5 shadow-[0_10px_28px_-10px_rgb(59_40_32/0.45)]"
                  style={{ transform: `rotate(${favorite.tilt}deg)` }}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-arena">
                    <PhotoCrop photo={favorite.photo} develop sizes="(min-width: 768px) 300px, 85vw" />
                    <Viewfinder />
                  </div>
                  <div className="px-1 pt-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold leading-tight">
                        {favorite.name}
                      </h3>
                      {data && (
                        <span className="shrink-0 whitespace-nowrap rounded-md border border-espresso/25 bg-arena px-2.5 py-1 text-[0.95rem] font-semibold tabular-nums">
                          {priceLabel(data.price, data.size)}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-espresso/75">
                      {favorite.text}
                    </p>
                    {data && (
                      <div className="mt-4">
                        <AddButton line={data.line} full />
                      </div>
                    )}
                    <Button
                      href={whatsappUrl(orderMessage(favorite.name))}
                      variant="whatsapp"
                      external
                      className="mt-2 w-full"
                    >
                      Pedir por WhatsApp
                    </Button>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
