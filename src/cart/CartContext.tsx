import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { OrderLine } from "../data/menu";

export type CartEntry = OrderLine & { qty: number };

type CartValue = {
  entries: CartEntry[];
  count: number;
  total: number;
  open: boolean;
  qtyOf: (id: string) => number;
  add: (line: OrderLine) => void;
  decrease: (id: string) => void;
  remove: (id: string) => void;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [open, setOpen] = useState(false);

  const value = useMemo<CartValue>(() => {
    const count = entries.reduce((sum, entry) => sum + entry.qty, 0);
    const total = entries.reduce((sum, entry) => sum + entry.qty * entry.price, 0);
    return {
      entries,
      count,
      total,
      open: open && count > 0,
      qtyOf: (id) => entries.find((entry) => entry.id === id)?.qty ?? 0,
      add: (line) =>
        setEntries((current) =>
          current.some((entry) => entry.id === line.id)
            ? current.map((entry) => (entry.id === line.id ? { ...entry, qty: entry.qty + 1 } : entry))
            : [...current, { ...line, qty: 1 }],
        ),
      decrease: (id) =>
        setEntries((current) =>
          current.flatMap((entry) =>
            entry.id !== id ? [entry] : entry.qty > 1 ? [{ ...entry, qty: entry.qty - 1 }] : [],
          ),
        ),
      remove: (id) => setEntries((current) => current.filter((entry) => entry.id !== id)),
      setOpen,
    };
  }, [entries, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}

export const formatSoles = (amount: number) => `S/ ${amount}`;

export function orderMessage(entries: CartEntry[], total: number) {
  const lines = entries.map(
    (entry) => `• ${entry.qty} × ${entry.label} (S/ ${entry.price}) = S/ ${entry.qty * entry.price}`,
  );
  return [
    "Hola, Búhos Fotocafé. Quisiera hacer este pedido:",
    "",
    ...lines,
    "",
    `Total: S/ ${total}`,
    "(Los pagos con tarjeta tienen un recargo del 5%).",
    "",
    "Gracias.",
  ].join("\n");
}
