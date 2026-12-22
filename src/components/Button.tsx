import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "whatsapp" | "ghost";
  external?: boolean;
  className?: string;
};

const variants = {
  primary: "bg-espresso text-crema hover:bg-[#4d352b]",
  whatsapp: "bg-terracota-deep text-papel hover:bg-[#9a4217]",
  ghost: "border-2 border-espresso/80 text-espresso hover:bg-espresso hover:text-crema",
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: Props) {
  const classes = `inline-flex min-h-12 whitespace-nowrap items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-[background-color,color,transform] duration-150 ease-snap active:scale-[0.97] ${variants[variant]} ${className}`;
  if (!external && href.startsWith("/")) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={classes}
    >
      {children}
    </a>
  );
}
