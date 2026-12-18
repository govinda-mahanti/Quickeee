import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FLY_EVENT } from "../utils/format";
import { tokens } from "../theme";

// Listens for "add to bag" events and flies a thumbnail of the product to the cart button.
export default function FlyToCart() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onFly = (event) => {
      const { image, from } = event.detail || {};
      const target = document.querySelector("[data-cart-target]");

      if (reduceMotion || !image || !from || !target) return;

      const to = target.getBoundingClientRect();
      const id = `${Date.now()}-${Math.random()}`;

      setFlights((current) => [...current, { id, image, from, to }]);
    };

    window.addEventListener(FLY_EVENT, onFly);
    return () => window.removeEventListener(FLY_EVENT, onFly);
  }, []);

  const land = (id) => setFlights((current) => current.filter((flight) => flight.id !== id));

  return (
    <AnimatePresence>
      {flights.map(({ id, image, from, to }) => {
        const size = 84;
        const startX = from.left + from.width / 2 - size / 2;
        const startY = from.top + from.height / 2 - size / 2;
        const endX = to.left + to.width / 2 - size / 2;
        const endY = to.top + to.height / 2 - size / 2;

        return (
          <motion.img
            key={id}
            src={image}
            alt=""
            aria-hidden
            initial={{ x: startX, y: startY, scale: 1, opacity: 1, rotate: 0 }}
            animate={{
              x: [startX, (startX + endX) / 2, endX],
              y: [startY, Math.min(startY, endY) - 90, endY],
              scale: [1, 0.8, 0.2],
              rotate: [0, -12, 18],
              opacity: [1, 1, 0.9],
            }}
            transition={{ duration: 0.85, ease: "easeInOut" }}
            onAnimationComplete={() => land(id)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: size,
              height: size,
              objectFit: "cover",
              borderRadius: 12,
              border: `3px solid ${tokens.ink}`,
              boxShadow: `3px 3px 0 ${tokens.ink}`,
              zIndex: 2000,
              pointerEvents: "none",
            }}
          />
        );
      })}
    </AnimatePresence>
  );
}
