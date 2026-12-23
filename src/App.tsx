import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import GalleryPage from "./pages/GalleryPage";
import AboutPage from "./pages/AboutPage";
import VisitPage from "./pages/VisitPage";
import NotFoundPage from "./pages/NotFoundPage";
import { CartProvider } from "./cart/CartContext";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="carta" element={<MenuPage />} />
            <Route path="galeria" element={<GalleryPage />} />
            <Route path="nosotros" element={<AboutPage />} />
            <Route path="visitanos" element={<VisitPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
