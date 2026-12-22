import { Link } from "react-router-dom";
import HoursBadge from "./HoursBadge";
import { brand, contact, whatsappUrl } from "../data/menu";
import { nav } from "../data/content";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Footer() {
  return (
    <footer className="bg-espresso px-5 py-12 text-crema sm:px-6">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3" role="img" aria-label={brand.name}>
            <img src="/images/buhos-icon.png" alt="" aria-hidden width={248} height={208} className="h-16 w-auto" />
            <div aria-hidden className="leading-none text-[#F6EFE6]">
              <p className="font-display text-4xl font-semibold">Búhos</p>
              <p className="mt-1.5 text-xs font-medium tracking-[0.32em]">FOTOCAFÉ</p>
            </div>
          </div>
          <p className="font-display text-xl italic">{brand.slogan}</p>
        </div>

        <div className="space-y-3 text-sm text-crema/80">
          <p className="font-display text-lg text-crema">Visítanos</p>
          <p>
            {contact.address}
            <br />
            Zárate, SJL
          </p>
          <HoursBadge tone="dark" />
          <p>
            <a href={contact.instagram.url} {...external} className="underline underline-offset-4">
              Instagram {contact.instagram.handle}
            </a>
          </p>
          <p>
            <a href={whatsappUrl()} {...external} className="underline underline-offset-4">
              WhatsApp {contact.whatsapp.display}
            </a>
          </p>
        </div>

        <nav aria-label="Pie de página" className="text-sm">
          <p className="font-display text-lg">Explorar</p>
          <ul className="mt-3 space-y-1">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="inline-block py-1 text-crema/80 hover:text-crema">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-5xl text-xs text-crema/60">
        © {new Date().getFullYear()} {brand.name}
      </p>
    </footer>
  );
}
