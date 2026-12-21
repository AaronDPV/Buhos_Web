import { motion } from "framer-motion";
import Button from "./Button";
import HoursBadge from "./HoursBadge";
import { contact, schedule, scheduleFallback, whatsappUrl } from "../data/menu";

export default function Visit() {
  return (
    <section id="visitanos" className="scroll-mt-14 overflow-x-clip bg-arena py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 sm:px-6 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Visítanos
          </h2>
          {schedule.length > 0 ? (
            <HoursBadge className="mt-4" />
          ) : (
            <p className="mt-4 text-espresso/75">{scheduleFallback}</p>
          )}
          <address className="mt-6 text-xl not-italic leading-relaxed">
            {contact.address}
            <br />
            <span className="text-espresso/75">{contact.area}</span>
          </address>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <Button href={contact.mapsUrl} external>
              Abrir en Google Maps
            </Button>
            <Button href={whatsappUrl()} variant="whatsapp" external>
              WhatsApp {contact.whatsapp.display}
            </Button>
          </div>
          <p className="mt-6 text-lg">
            Instagram:{" "}
            <a
              href={contact.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-terracota-deep decoration-2 underline-offset-4"
            >
              {contact.instagram.handle}
            </a>
          </p>
        </motion.div>

        <figure className="bg-papel p-2.5 shadow-[0_12px_30px_-12px_rgb(59_40_32/0.5)]">
          <div className="h-[280px] w-full overflow-hidden rounded-xl bg-[#E8DCCB] sm:h-[320px]">
            <iframe
              title="Mapa de Búhos Fotocafé en Zárate, San Juan de Lurigancho"
              src={contact.mapEmbedUrl}
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-full w-full border-0"
            />
          </div>
          <figcaption className="px-1 pb-1 pt-2.5 font-display text-[0.95rem] leading-tight">
            {contact.address}, Zárate
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
