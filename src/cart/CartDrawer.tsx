import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useBump } from "../components/useBump";
import { formatSoles, orderMessage, useCart } from "./CartContext";
import { whatsappUrl } from "../data/menu";

const curve = [0.32, 0.72, 0, 1] as const;

export default function CartDrawer() {
  const { entries, count, total, open, setOpen, add, decrease, remove } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const bump = useBump(count);
  const [toast, setToast] = useState<{ id: number; label: string } | null>(null);
  const knownIds = useRef<Set<string>>(new Set());

  // Aviso al añadir por primera vez un producto distinto.
  useEffect(() => {
    const fresh = entries.find((entry) => !knownIds.current.has(entry.id));
    knownIds.current = new Set(entries.map((entry) => entry.id));
    if (!fresh) return;
    setToast({ id: Date.now(), label: fresh.label });
  }, [entries]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 1500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  return (
    <>
      <AnimatePresence>
        {count > 0 && !open && (
          <motion.button
            key="fab"
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Ver pedido: ${count} productos, ${formatSoles(total)}`}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: curve } }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
            className="fixed bottom-4 right-4 z-40 flex h-14 items-center gap-3 rounded-full bg-terracota-deep pl-4 pr-5 text-papel shadow-[0_12px_28px_-8px_rgb(59_40_32/0.6)] transition-colors duration-150 ease-snap hover:bg-[#9a4217] active:scale-[0.97]"
          >
            <motion.span animate={bump} className="flex items-center gap-3">
              <span className="relative">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 8h14l-1 12H6L5 8z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
                <motion.span
                  key={count}
                  initial={reduce ? false : { scale: 0.7 }}
                  animate={{ scale: [0.7, 1.1, 1] }}
                  transition={{ duration: 0.25, ease: curve }}
                  className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-espresso px-1 text-xs font-bold tabular-nums"
                >
                  {count}
                </motion.span>
              </span>
              <span className="text-base font-semibold tabular-nums">{formatSoles(total)}</span>
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && !open && (
          <motion.p
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: curve } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="pointer-events-none fixed bottom-[5.5rem] right-4 z-40 max-w-[calc(100vw-2rem)] truncate rounded-full bg-espresso px-4 py-2 text-sm font-medium text-crema shadow-[0_8px_20px_-8px_rgb(59_40_32/0.6)]"
          >
            Añadido: {toast.label}
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="cart"
            className="fixed inset-0 z-[70] bg-espresso/60 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Tu pedido"
              className="absolute inset-y-0 right-0 flex w-[min(100%,26rem)] flex-col bg-crema shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0, transition: { duration: 0.3, ease: curve } }}
              exit={{ x: "100%", transition: { duration: 0.22, ease: curve } }}
              onClick={(event) => event.stopPropagation()}
            >
              <header className="flex items-center justify-between border-b border-espresso/10 px-5 py-4">
                <h2 className="font-display text-2xl font-semibold">Tu pedido</h2>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Cerrar pedido"
                  className="flex h-11 w-11 items-center justify-center rounded-full transition-[background-color,transform] duration-150 ease-snap hover:bg-arena active:scale-[0.97]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </header>

              <ul className="flex-1 divide-y divide-espresso/10 overflow-y-auto px-5">
                {entries.map((entry) => (
                  <li key={entry.id} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-medium leading-snug">{entry.label}</p>
                        <p className="text-sm tabular-nums text-espresso/70">
                          {formatSoles(entry.price)}
                          {entry.size ? ` · ${entry.size}` : ""}
                        </p>
                      </div>
                      <p className="shrink-0 font-semibold tabular-nums">{formatSoles(entry.price * entry.qty)}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full bg-espresso text-crema">
                        <button
                          type="button"
                          onClick={() => decrease(entry.id)}
                          aria-label={`Quitar uno de ${entry.label}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-lg transition-[background-color,transform] duration-150 ease-snap hover:bg-[#4d352b] active:scale-[0.97]"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm font-semibold tabular-nums">{entry.qty}</span>
                        <button
                          type="button"
                          onClick={() => add(entry)}
                          aria-label={`Añadir otro ${entry.label}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full text-lg transition-[background-color,transform] duration-150 ease-snap hover:bg-[#4d352b] active:scale-[0.97]"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(entry.id)}
                        className="rounded-full px-3 py-2 text-sm font-medium text-terracota-deep underline-offset-4 transition-[background-color,transform] duration-150 ease-snap hover:bg-arena active:scale-[0.97]"
                      >
                        Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <footer className="border-t border-espresso/10 bg-arena px-5 pb-5 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-lg">Subtotal</span>
                  <span className="font-display text-3xl font-semibold tabular-nums">{formatSoles(total)}</span>
                </div>
                <p className="mt-1 text-sm text-espresso/75">Pagos con tarjeta +5%</p>
                <a
                  href={whatsappUrl(orderMessage(entries, total))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-terracota-deep px-6 text-base font-semibold text-papel transition-[background-color,transform] duration-150 ease-snap hover:bg-[#9a4217] active:scale-[0.97]"
                >
                  Enviar pedido por WhatsApp
                </a>
              </footer>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
