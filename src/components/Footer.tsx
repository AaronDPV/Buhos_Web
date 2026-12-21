import HoursBadge from "./HoursBadge";
import { brand, contact } from "../data/menu";

export default function Footer() {
  return (
    <footer className="bg-espresso px-5 py-10 text-crema sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <img src="/images/logo2.jpg" alt={brand.name} className="h-20 w-20 rounded-md object-cover" />
        <div className="space-y-3">
          <p className="font-display text-xl italic">{brand.slogan}</p>
          <HoursBadge tone="dark" />
        </div>
        <div className="space-y-1 text-sm text-crema/70">
          <p>{contact.address} · Zárate, SJL</p>
          <p>© {new Date().getFullYear()} {brand.name}</p>
        </div>
      </div>
    </footer>
  );
}
