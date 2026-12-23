import Button from "../components/Button";
import { PhotoCrop } from "../components/Polaroid";
import { photos } from "../data/photos";

export default function NotFoundPage() {
  return (
    <section className="overflow-x-clip bg-arena px-5 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36">
      <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div className="min-w-0">
          <h1 className="font-display text-5xl font-semibold leading-[1] tracking-tight sm:text-6xl">
            Esta foto salió velada
          </h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-espresso/80">
            La página que buscas no existe o cambió de lugar.
          </p>
          <Button href="/" className="mt-8 w-full sm:w-auto">
            Volver al inicio
          </Button>
        </div>

        <figure
          aria-hidden
          className="mx-auto w-56 rotate-3 bg-papel p-2.5 pb-9 shadow-[0_10px_28px_-10px_rgb(59_40_32/0.45)] sm:w-64"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-arena">
            <div className="absolute inset-0 [filter:blur(7px)_grayscale(0.6)_brightness(1.2)]">
              <PhotoCrop photo={photos.latte} />
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
