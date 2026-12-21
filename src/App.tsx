import Header from "./components/Header";
import Hero from "./components/Hero";
import Essence from "./components/Essence";
import Favorites from "./components/Favorites";
import Menu from "./components/Menu";
import Experience from "./components/Experience";
import Gallery from "./components/Gallery";
import Visit from "./components/Visit";
import Closing from "./components/Closing";
import Footer from "./components/Footer";
import { CartProvider } from "./cart/CartContext";
import CartDrawer from "./cart/CartDrawer";

export default function App() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Essence />
        <Favorites />
        <Menu />
        <Experience />
        <Gallery />
        <Visit />
        <Closing />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
