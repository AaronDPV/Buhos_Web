import { motion } from "framer-motion";
import Button from "./Button";
import { brand, contact } from "../data/menu";
import { closing, finalBand } from "../data/content";

export default function Closing() {
  return (
    <section className="overflow-x-clip bg-crema px-5 py-20 sm:px-6 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="relative mx-auto max-w-2xl -rotate-1 bg-papel p-7 shadow-[0_14px_34px_-12px_rgb(59_40_32/0.5)] sm:p-12"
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
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button href="/carta">Ver la carta</Button>
          <Button href="/visitanos" variant="whatsapp">
            Cómo llegar
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
