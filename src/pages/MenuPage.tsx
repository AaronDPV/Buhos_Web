import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import AddButton from "../cart/AddButton";
import { cardNote, menu, orderLine, priceLabel } from "../data/menu";

const ease = [0.23, 1, 0.32, 1] as const;

const rise = (reduce: boolean | null): Variants => ({
  hidden: { opacity: 0, y: reduce ? 0 : 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.22, ease } },
});

const stagger = (gap: number, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export default function MenuPage() {
  const [activeId, setActiveId] = useState(menu[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mounted = useRef(false);
  const reduce = useReducedMotion();
  const item = rise(reduce);
  const active = menu.find((category) => category.id === activeId) ?? menu[0];

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    tabRefs.current[activeId]?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [activeId]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = menu[(index + step + menu.length) % menu.length];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <section className="min-h-screen bg-crema pt-28 sm:pt-32">
      <motion.div
        variants={stagger(0.05)}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-4xl px-5 sm:px-6"
      >
        <motion.h1 variants={item} className="font-display text-5xl font-semibold leading-tight sm:text-6xl">
          La carta
        </motion.h1>
        <motion.p variants={item} className="mt-3 max-w-xl text-lg text-espresso/75">
          Elige una categoría y revisa los precios en soles.
        </motion.p>
      </motion.div>

      <div className="sticky top-14 z-30 mt-8 border-y border-espresso/10 bg-crema/95 backdrop-blur-md">
        <motion.div
          variants={stagger(0.025, 0.1)}
          initial="hidden"
          animate="show"
          role="tablist"
          aria-label="Categorías de la carta"
          className="scrollbar-none mx-auto flex max-w-4xl snap-x gap-2 overflow-x-auto px-5 py-3 sm:px-6"
        >
          {menu.map((category, index) => {
            const selected = category.id === activeId;
            return (
              <motion.button
                variants={item}
                key={category.id}
                ref={(node) => {
                  tabRefs.current[category.id] = node;
                }}
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={selected}
                aria-controls="panel-carta"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(category.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`relative shrink-0 snap-center whitespace-nowrap rounded-full px-4 py-2.5 text-[0.95rem] font-medium transition-[color,background-color,transform] duration-200 ease-snap active:scale-[0.97] ${
                  selected ? "text-crema" : "text-espresso/80 hover:bg-matcha"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="tab-pill"
                    transition={{ type: "spring", duration: 0.3, bounce: 0 }}
                    className="absolute inset-0 rounded-full bg-espresso"
                  />
                )}
                <span className="relative">{category.label}</span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <div className="mx-auto max-w-4xl px-5 pb-20 pt-8 sm:px-6 sm:pb-28 sm:pt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id="panel-carta"
            role="tabpanel"
            aria-labelledby={`tab-${active.id}`}
            variants={stagger(0.03, 0.05)}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
          >
            <motion.div variants={item} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-display text-3xl font-semibold sm:text-4xl">{active.label}</h3>
              {active.note && (
                <span className="rounded-full bg-matcha px-3 py-1 text-sm font-medium text-espresso">
                  {active.note}
                </span>
              )}
            </motion.div>

            <ul className="mt-6 divide-y divide-espresso/10">
              {active.items.map((entry) => (
                <motion.li variants={item} key={entry.name} className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-lg font-medium leading-snug">{entry.name}</p>
                    {entry.description && (
                      <p className="mt-1 max-w-md text-[0.95rem] leading-relaxed text-espresso/70">
                        {entry.description}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span className="whitespace-nowrap rounded-md border border-espresso/25 bg-arena px-2.5 py-1 text-[0.95rem] font-semibold tabular-nums">
                      {priceLabel(entry.price, active.size)}
                    </span>
                    <AddButton line={orderLine(active, entry)} />
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <p className="mt-8 text-sm text-espresso/70">{cardNote}</p>
      </div>
    </section>
  );
}
