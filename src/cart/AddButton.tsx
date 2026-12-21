import type { OrderLine } from "../data/menu";
import { useCart } from "./CartContext";

const base =
  "inline-flex h-10 items-center justify-center rounded-full text-sm font-semibold transition-[background-color,color,transform] duration-150 ease-snap active:scale-[0.97]";

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
    <path d={path} />
  </svg>
);

export default function AddButton({ line, full = false }: { line: OrderLine; full?: boolean }) {
  const { qtyOf, add, decrease } = useCart();
  const qty = qtyOf(line.id);

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => add(line)}
        aria-label={`Añadir ${line.label} al pedido`}
        className={`${base} gap-1.5 border-2 border-espresso/70 px-4 text-espresso hover:bg-espresso hover:text-crema ${full ? "w-full" : ""}`}
      >
        {icon("M12 5v14M5 12h14")}
        Añadir
      </button>
    );
  }

  const step = `${base} w-10 text-crema hover:bg-[#4d352b]`;
  return (
    <div
      role="group"
      aria-label={`Cantidad de ${line.label}`}
      className={`flex items-center justify-between rounded-full bg-espresso ${full ? "w-full" : ""}`}
    >
      <button type="button" onClick={() => decrease(line.id)} aria-label={`Quitar uno de ${line.label}`} className={step}>
        {icon("M5 12h14")}
      </button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums text-crema" aria-live="polite">
        {qty}
      </span>
      <button type="button" onClick={() => add(line)} aria-label={`Añadir otro ${line.label}`} className={step}>
        {icon("M12 5v14M5 12h14")}
      </button>
    </div>
  );
}
