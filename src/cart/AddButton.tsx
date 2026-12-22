import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { OrderLine } from "../data/menu";
import { useCart } from "./CartContext";

const base =
  "inline-flex h-10 items-center justify-center rounded-full text-sm font-semibold transition-[background-color,color] duration-150 ease-snap";

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
    <path d={path} />
  </svg>
);

const snap = [0.23, 1, 0.32, 1] as const;

export default function AddButton({ line, full = false }: { line: OrderLine; full?: boolean }) {
  const { qtyOf, add, decrease } = useCart();
  const qty = qtyOf(line.id);
  const reduce = useReducedMotion();
  const tap = reduce ? undefined : { scale: 0.94 };
  const swap = {
    initial: { opacity: 0, scale: reduce ? 1 : 0.9 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.18, ease: snap } },
    exit: { opacity: 0, scale: reduce ? 1 : 0.9, transition: { duration: 0.12, ease: snap } },
  };

  const step = `${base} w-10 text-crema hover:bg-[#4d352b]`;
  return (
    <div className={`relative ${full ? "w-full" : ""}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        {qty === 0 ? (
          <motion.button
            key="add"
            type="button"
            {...swap}
            whileTap={tap}
            onClick={() => add(line)}
            aria-label={`Añadir ${line.label} al pedido`}
            className={`${base} gap-1.5 border-2 border-espresso/70 px-4 text-espresso hover:bg-espresso hover:text-crema ${full ? "w-full" : ""}`}
          >
            {icon("M12 5v14M5 12h14")}
            Añadir
          </motion.button>
        ) : (
          <motion.div
            key="stepper"
            {...swap}
            role="group"
            aria-label={`Cantidad de ${line.label}`}
            className={`flex items-center justify-between rounded-full bg-espresso ${full ? "w-full" : ""}`}
          >
            <motion.button
              type="button"
              whileTap={tap}
              onClick={() => decrease(line.id)}
              aria-label={`Quitar uno de ${line.label}`}
              className={step}
            >
              {icon("M5 12h14")}
            </motion.button>
            <span className="relative flex h-10 min-w-6 items-center justify-center overflow-hidden" aria-live="polite">
              <motion.span
                key={qty}
                initial={{ opacity: 0, y: reduce ? 0 : 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: snap }}
                className="text-sm font-semibold tabular-nums text-crema"
              >
                {qty}
              </motion.span>
            </span>
            <motion.button
              type="button"
              whileTap={tap}
              onClick={() => add(line)}
              aria-label={`Añadir otro ${line.label}`}
              className={step}
            >
              {icon("M12 5v14M5 12h14")}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
