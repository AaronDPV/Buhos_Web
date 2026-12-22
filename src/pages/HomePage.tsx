import Hero from "../components/Hero";
import Favorites from "../components/Favorites";
import FilmStrip from "../components/FilmStrip";
import Closing from "../components/Closing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Favorites />
      <FilmStrip />
      <Closing />
    </>
  );
}
