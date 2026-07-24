import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Hero from "./components/Hero";
import PosterReel from "./components/PosterReel";

import WorkShowcase from "./components/WorkShowcase";
import ScrollToTop from "./components/ScrollToTop";

import Reveal from "./components/Reveal";

import About from "./pages/About";


import Productspage from "./pages/Productspage";

import ProductDetails from "./pages/ProductDetails";
import AdminPortal from "./pages/AdminPortal";

// --- E-COMMERCE IMPORTS ---
import { CartProvider } from "./context/CartContext";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
// ------------------------------

function HomePage() {
  return (
    <>
      <Reveal><Hero /></Reveal>
      <Reveal><PosterReel /></Reveal>

      <Reveal><WorkShowcase /></Reveal>
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <div style={{ overflowX: "hidden", maxWidth: "100vw", position: "relative" }}
        className="text-[#f4dfba] bg-[#876445]">

        <div style={{ overflowX: "hidden", position: "relative", zIndex: 10 }}>
          <MainLayout>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about-us" element={<About />} />

              <Route path="/products" element={<Productspage />} />
              <Route path="/products/:slug" element={<ProductDetails />} />
              <Route path="/admin" element={<AdminPortal />} />

              {/* --- E-COMMERCE ROUTES --- */}
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>
          </MainLayout>
        </div>

      </div>
    </CartProvider>
  );
}

export default App;