import { motion } from "framer-motion";
import { useTilt } from "./useTilt";
import type { Photo } from "../data/photos";

type Props = {
  photo: Photo;
  caption?: string;
  tilt?: number;
  viewfinder?: boolean;
  aspect?: string;
  className?: string;
  delay?: number;
  sizes?: string;
  onOpen?: () => void;
};

const corner = "absolute h-4 w-4 border-papel/90";

export function Viewfinder() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-2.5">
      <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} />
      <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-papel/70" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-papel/70" />
      </span>
    </div>
  );
}

const remoteWidths = [480, 800, 1200];
const remoteUrl = (src: string, width: number) => `${src}?auto=format&fit=crop&w=${width}&q=75`;

export function PhotoCrop({
  photo,
  className = "",
  develop = false,
  delay = 0,
  sizes = "(min-width: 1024px) 420px, 70vw",
}: {
  photo: Photo;
  className?: string;
  develop?: boolean;
  delay?: number;
  sizes?: string;
}) {
  const origin = `${photo.x}% ${photo.y}%`;
  const remote = photo.src.startsWith("https://images.unsplash.com/");
  return (
    <motion.img
      src={remote ? remoteUrl(photo.src, 800) : photo.src}
      srcSet={
        remote
          ? remoteWidths.map((width) => `${remoteUrl(photo.src, width)} ${width}w`).join(", ")
          : undefined
      }
      sizes={remote ? sizes : undefined}
      alt={photo.alt}
      loading="lazy"
      draggable={false}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      style={{
        objectPosition: origin,
        transformOrigin: origin,
        scale: photo.zoom,
      }}
      initial={develop ? { filter: "grayscale(1) sepia(0.6) brightness(1.5) blur(2px)" } : false}
      whileInView={develop ? { filter: "grayscale(0) sepia(0.14) brightness(1) blur(0px)" } : undefined}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8, delay, ease: [0.23, 1, 0.32, 1] }}
    />
  );
}

export default function Polaroid({
  photo,
  caption,
  tilt = 0,
  viewfinder = false,
  aspect = "aspect-[4/5]",
  className = "",
  delay = 0,
  sizes,
  onOpen,
}: Props) {
  const tiltFx = useTilt();
  const interactive = Boolean(onOpen);
  const frame = (
    <div className={`relative overflow-hidden bg-arena ${aspect}`}>
      <div
        className={`absolute inset-0 ${onOpen ? "transition-transform duration-300 ease-snap group-hover:scale-105" : ""}`}
      >
        <PhotoCrop photo={photo} develop delay={delay} sizes={sizes} />
      </div>
      {viewfinder && <Viewfinder />}
      {interactive && tiltFx.enabled && (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={tiltFx.glareStyle} />
      )}
    </div>
  );
  return (
    <motion.figure
      className={`group bg-papel p-2.5 shadow-[0_10px_28px_-10px_rgb(59_40_32/0.45)] ${caption ? "pb-3" : "pb-9"} ${className}`}
      initial={{ opacity: 0, y: 24, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={
        onOpen
          ? {
              y: -6,
              rotate: 0,
              boxShadow: "0 18px 36px -12px rgb(59 40 32 / 0.55)",
              transition: { duration: 0.25, ease: [0.23, 1, 0.32, 1] },
            }
          : undefined
      }
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={interactive && tiltFx.enabled ? tiltFx.style : undefined}
      {...(interactive && tiltFx.enabled ? tiltFx.handlers : {})}
    >
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Ver foto: ${caption ?? photo.alt}`}
          className="block w-full cursor-zoom-in"
        >
          {frame}
        </button>
      ) : (
        frame
      )}
      {caption && (
        <figcaption className="px-1 pb-1 pt-2.5 font-display text-[0.95rem] leading-tight text-espresso">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
