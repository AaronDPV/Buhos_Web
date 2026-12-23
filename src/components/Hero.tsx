import { motion } from "framer-motion";
import Button from "./Button";
import Polaroid from "./Polaroid";
import OpenStatus from "./OpenStatus";
import { brand, contact } from "../data/menu";
import { photos } from "../data/photos";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-10 sm:px-6 lg:min-h-[44rem] lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-6 lg:pb-20">
        <div className="min-w-0">
          <motion.h1
            {...rise(0)}
            className="font-display text-[3.4rem] font-semibold leading-[0.95] tracking-tight text-espresso sm:text-7xl lg:text-[5.5rem]"
          >
            Búhos
            <br />
            Fotocafé
          </motion.h1>
          <motion.p
            {...rise(0.08)}
            className="mt-4 font-display text-2xl italic leading-snug text-terracota-deep sm:text-3xl"
          >
            {brand.slogan}
          </motion.p>
          <motion.p {...rise(0.16)} className="mt-5 max-w-md text-lg leading-relaxed text-espresso/80">
            Un espacio tranquilo en Zárate para conversar, trabajar o simplemente mirar la tarde
            mientras se enfría el café.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/carta" className="w-full sm:w-auto">
              Ver la carta
            </Button>
            <Button href="/visitanos" variant="ghost" className="w-full sm:w-auto">
              Cómo llegar
            </Button>
          </motion.div>
          <motion.div {...rise(0.3)} className="mt-6 space-y-1">
            <OpenStatus />
            <p className="text-sm text-espresso/65">{contact.address} · Zárate, SJL</p>
          </motion.div>
        </div>

        <div className="relative mx-auto h-[25rem] w-full min-w-0 max-w-md sm:h-[30rem] lg:h-[34rem] lg:max-w-none">
          <Polaroid
            photo={photos.latte}
            tilt={-6}
            viewfinder
            delay={0.1}
            className="absolute left-0 top-0 w-[56%]"
          />
          <Polaroid
            photo={photos.camaras}
            tilt={5}
            delay={0.25}
            className="absolute right-0 top-[12%] w-[50%]"
          />
          <Polaroid
            photo={photos.rincon}
            tilt={-2}
            delay={0.4}
            aspect="aspect-[5/4]"
            className="absolute bottom-0 left-[16%] w-[58%]"
          />
        </div>
      </div>
    </section>
  );
}
