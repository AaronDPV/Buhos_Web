import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import AddButton from "../cart/AddButton";
import { cardNote, findItem, menu, orderLine, priceLabel } from "../data/menu";

const ease = [0.23, 1, 0.32, 1] as const;

const moods = [
  { id: "despertar", label: "Para despertar", items: ["Cappuccino", "Flat white", "Croissant de jamón y queso"] },
  { id: "dulce", label: "Dulce y frío", items: ["Strawberry Matcha", "Iced caramel latte", "Frappé de oreo"] },
  { id: "compartir", label: "Para compartir", items: ["Mini triples x 4", "Pancitos con pollo x 6", "Cheesecake de maracuyá"] },
];

const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const categoryFromHash = (hash: string) => {
  const id = hash.slice(1);
  return menu.some((category) => category.id === id) ? id : null;
};

function useScrollEnd() {
  const [atEnd, setAtEnd] = useState(false);
  const ref = (element: HTMLElement | null) => {
    if (!element) return;
    const update = () => setAtEnd(element.scrollLeft + element.clientWidth >= element.scrollWidth - 4);
    update();
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", update);
      observer.disconnect();
    };
  };
  return { ref, atEnd };
}

function EdgeFade({ hidden, className = "" }: { hidden: boolean; className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-crema to-transparent transition-opacity duration-200 ${
        hidden ? "opacity-0" : ""
      } ${className}`}
    />
  );
}

function SearchBox({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="relative">
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-espresso/60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4 4" />
      </svg>
      <input
        type="text"
        inputMode="search"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => event.key === "Escape" && onChange("")}
        placeholder="Buscar en la carta…"
        aria-label="Buscar en la carta"
        className="min-h-[44px] w-full rounded-full border-2 border-espresso/30 bg-papel pl-11 pr-12 text-base text-espresso placeholder:text-espresso/50 focus:border-espresso/70 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Limpiar búsqueda"
          className="absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-espresso/70 transition-[background-color,transform] duration-150 ease-snap hover:bg-arena active:scale-[0.97]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}

function MoodPicks() {
  const [moodId, setMoodId] = useState<string | null>(null);
  const mood = moods.find((entry) => entry.id === moodId);
  const fade = useScrollEnd();

  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <div className="px-5 sm:px-6">
        <p className="font-display text-xl font-medium">¿Qué te provoca?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {moods.map((entry) => {
            const selected = entry.id === moodId;
            return (
              <button
                key={entry.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setMoodId(selected ? null : entry.id)}
                className={`min-h-11 whitespace-nowrap rounded-full border-2 px-5 text-[0.95rem] font-semibold transition-[color,background-color,transform] duration-150 ease-snap active:scale-[0.97] ${
                  selected
                    ? "border-terracota-deep bg-terracota-deep text-papel"
                    : "border-espresso/70 text-espresso hover:bg-espresso hover:text-crema"
                }`}
              >
                {entry.label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mood && (
          <motion.div
            key="mood-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="relative pb-2 pt-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={mood.id}
                  ref={fade.ref}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="scrollbar-none flex scroll-pl-5 snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 sm:scroll-pl-6 sm:px-6 md:grid md:grid-cols-3 md:overflow-visible"
                >
                  {mood.items.map((name) => {
                    const data = findItem(name);
                    if (!data) return null;
                    return (
                      <li
                        key={name}
                        className="flex w-[72%] min-w-0 shrink-0 snap-start flex-col justify-between gap-4 rounded-xl bg-papel p-4 shadow-[0_8px_22px_-12px_rgb(59_40_32/0.45)] sm:w-[46%] md:w-auto"
                      >
                        <div className="min-w-0">
                          <p className="font-display text-xl font-semibold leading-tight">{data.line.label}</p>
                          <p className="mt-1 font-semibold tabular-nums text-terracota-deep">
                            {priceLabel(data.price, data.size)}
                          </p>
                        </div>
                        <AddButton line={data.line} full />
                      </li>
                    );
                  })}
                </motion.ul>
              </AnimatePresence>
              <EdgeFade hidden={fade.atEnd} className="md:hidden" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const rise = (reduce: boolean | null): Variants => ({
  hidden: { opacity: 0, y: reduce ? 0 : 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.22, ease } },
});

const stagger = (gap: number, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export default function MenuPage() {
  const { hash } = useLocation();
  const hashId = categoryFromHash(hash);
  const [activeId, setActiveId] = useState(hashId ?? menu[0].id);
  const [query, setQuery] = useState("");
  const tabsFade = useScrollEnd();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mounted = useRef(!hashId);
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

  useEffect(() => {
    if (hashId) setActiveId(hashId);
  }, [hashId]);

  const results = useMemo(() => {
    const needle = normalize(query.trim());
    if (!needle) return null;
    return menu.flatMap((category) =>
      category.items
        .filter((entry) => normalize(`${entry.name} ${entry.description ?? ""} ${category.label}`).includes(needle))
        .map((entry) => ({ category, entry })),
    );
  }, [query]);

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

      <MoodPicks />

      <div className="mx-auto mt-5 max-w-4xl px-5 sm:px-6">
        <SearchBox value={query} onChange={setQuery} />
      </div>

      {results ? (
        <div className="mx-auto max-w-4xl px-5 pb-20 pt-6 sm:px-6 sm:pb-28">
          <p role="status" className="text-sm text-espresso/70">
            {results.length === 0
              ? `No encontramos “${query.trim()}” en la carta.`
              : `${results.length} ${results.length === 1 ? "resultado" : "resultados"}`}
          </p>
          <ul className="mt-2 divide-y divide-espresso/10">
            {results.map(({ category, entry }) => (
              <li key={`${category.id}:${entry.name}`} className="flex items-start justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-lg font-medium leading-snug">{entry.name}</p>
                  <p className="mt-0.5 text-sm text-terracota-deep">{category.label}</p>
                  {entry.description && (
                    <p className="mt-1 max-w-md text-[0.95rem] leading-relaxed text-espresso/70">
                      {entry.description}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span className="whitespace-nowrap rounded-md border border-espresso/25 bg-arena px-2.5 py-1 text-[0.95rem] font-semibold tabular-nums">
                    {priceLabel(entry.price, category.size)}
                  </span>
                  <AddButton line={orderLine(category, entry)} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-espresso/70">{cardNote}</p>
        </div>
      ) : (
        <>
      <div className="sticky top-14 z-30 mt-8 border-y border-espresso/10 bg-crema/95 backdrop-blur-md">
        <motion.div
          variants={stagger(0.025, 0.1)}
          initial="hidden"
          animate="show"
          role="tablist"
          aria-label="Categorías de la carta"
          ref={tabsFade.ref}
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
        <EdgeFade hidden={tabsFade.atEnd} />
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
        </>
      )}
    </section>
  );
}
