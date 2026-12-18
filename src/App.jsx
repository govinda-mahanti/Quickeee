import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";

import Products from "./pages/Products";
import Bag from "./pages/Bag";
import Coupons from "./pages/Coupons";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import FlyToCart from "./components/FlyToCart";

// Fade pages in and out, and start each new page at the top (unless linking to a #section).
function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Products />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />

          <Route path="*" element={<Products />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Navbar />

        <Box sx={{ flex: 1 }}>
          <AnimatedRoutes />
        </Box>

        <Footer />
        <FlyToCart />
      </Box>
    </BrowserRouter>
  );
}
