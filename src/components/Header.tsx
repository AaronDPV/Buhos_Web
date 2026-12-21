import { whatsappUrl } from "../data/menu";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-espresso/10 bg-arena">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" aria-label="Búhos Fotocafé, ir al inicio">
          <img src="/images/logo1.png" alt="Búhos Fotocafé" className="h-9 w-auto" />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-1 text-sm font-medium">
          <a href="#carta" className="rounded-full px-3 py-2 hover:bg-crema">
            Carta
          </a>
          <a href="#carrete" className="hidden rounded-full px-3 py-2 hover:bg-crema sm:block">
            Galería
          </a>
          <a href="#visitanos" className="rounded-full px-3 py-2 hover:bg-crema">
            Visítanos
          </a>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 rounded-full bg-terracota-deep px-4 py-2 font-semibold text-papel transition-transform duration-150 ease-snap active:scale-[0.97]"
          >
            Pedir
          </a>
        </nav>
      </div>
    </header>
  );
}
