import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../cart/CartContext";
import { nav } from "../data/content";
import { useBump } from "./useBump";

const link = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-2 text-sm font-medium transition-colors duration-150 hover:bg-crema ${
    isActive ? "bg-crema text-terracota-deep" : ""
  }`;

const snap = [0.23, 1, 0.32, 1] as const;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const panel: Variants = {
    closed: { height: 0, opacity: 0, y: reduce ? 0 : -8, transition: { duration: 0.2, ease: snap } },
    open: {
      height: "auto",
      opacity: 1,
      y: 0,
      transition: { duration: 0.25, ease: snap, staggerChildren: reduce ? 0 : 0.04, delayChildren: 0.04 },
    },
  };
  const row: Variants = {
    closed: { opacity: 0, y: reduce ? 0 : -4, transition: { duration: 0.1 } },
    open: { opacity: 1, y: 0, transition: { duration: 0.2, ease: snap } },
  };
  const iconMotion = {
    initial: { opacity: 0, rotate: reduce ? 0 : -90 },
    animate: { opacity: 1, rotate: 0 },
    exit: { opacity: 0, rotate: reduce ? 0 : 90 },
    transition: { duration: 0.15, ease: snap },
  };
  const { pathname } = useLocation();
  const { count, setOpen } = useCart();
  const bump = useBump(count);
  const navigate = useNavigate();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-espresso/10 bg-arena">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" aria-label="Búhos Fotocafé, ir al inicio">
          <img src="/images/logo-header.png" alt="Búhos Fotocafé" className="h-9 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={link}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => (count > 0 ? setOpen(true) : navigate("/carta"))}
            aria-label={`Abrir pedido${count ? `, ${count} productos` : ""}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-full transition-[background-color,transform] duration-150 ease-snap hover:bg-crema active:scale-[0.97]"
          >
            <motion.svg animate={bump} viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 8h14l-1 12H6L5 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </motion.svg>
            {count > 0 && (
              <motion.span
                key={count}
                initial={reduce ? false : { scale: 0.7 }}
                animate={{ scale: [0.7, 1.1, 1] }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracota-deep px-1 text-xs font-bold tabular-nums text-papel"
              >
                {count}
              </motion.span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="flex h-11 w-11 items-center justify-center rounded-full transition-[background-color,transform] duration-150 ease-snap hover:bg-crema active:scale-[0.97] md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.svg
                key={menuOpen ? "x" : "bars"}
                {...iconMotion}
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <path d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </motion.svg>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            key="menu-movil"
            id="menu-movil"
            aria-label="Principal móvil"
            variants={panel}
            initial="closed"
            animate="open"
            exit="closed"
            className="overflow-hidden border-t border-espresso/10 bg-arena px-4 md:hidden"
          >
            <ul className="flex flex-col pb-4 pt-2">
              {nav.map((item) => (
                <motion.li key={item.to} variants={row}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-3 py-3 font-display text-xl ${isActive ? "bg-crema text-terracota-deep" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
