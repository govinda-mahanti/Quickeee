import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink, Navigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import CheckRounded from "@mui/icons-material/CheckRounded";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import LocalShippingRounded from "@mui/icons-material/LocalShippingRounded";
import { motion } from "framer-motion";

import { clearOrder } from "../redux/cartSlice";
import { formatPrice } from "../utils/format";
import { tokens } from "../theme";
import { PixelPanel } from "../components/ui";

const confettiColors = [tokens.orange, tokens.red, tokens.sky, tokens.leaf, "#FFD34D"];

// Deterministic "random" numbers in [0, 1) so the confetti layout is stable between renders.
const noise = (index, salt) => {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

// Square "pixels" rain down once when the page loads.
function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, index) => ({
        id: index,
        left: noise(index, 1) * 100,
        size: 8 + Math.round(noise(index, 2) * 3) * 4,
        color: confettiColors[index % confettiColors.length],
        delay: noise(index, 3) * 0.6,
        duration: 1.8 + noise(index, 4) * 1.4,
        drift: (noise(index, 5) - 0.5) * 120,
        spin: (noise(index, 6) - 0.5) * 360,
      })),
    []
  );

  return (
    <Box aria-hidden sx={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 5 }}>
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          initial={{ y: -40, x: 0, opacity: 1, rotate: 0 }}
          animate={{ y: "105vh", x: piece.drift, opacity: [1, 1, 0], rotate: piece.spin }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: "easeIn" }}
          style={{
            position: "absolute",
            top: 0,
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.size,
            background: piece.color,
            border: `2px solid ${tokens.ink}`,
          }}
        />
      ))}
    </Box>
  );
}

export default function Success() {
  const dispatch = useDispatch();

  // Get the completed order from Redux.
  const order = useSelector((state) => state.cart.order);

  // Redirect to the home page if no order is available.
  if (!order) {
    return <Navigate to="/" replace />;
  }

  const orderDetails = [
    ["Order ID", order.id],
    ["Amount paid", formatPrice(order.amount)],
    ["Payment method", order.method],
    ["Order date", order.date],
  ];

  return (
    <Box component="main" sx={{ maxWidth: 760, mx: "auto", px: 2, py: { xs: 4, md: 7 } }}>
      <Confetti />

      <PixelPanel sx={{ p: { xs: 3, md: 5 }, textAlign: "center", boxShadow: `8px 8px 0 ${tokens.ink}` }}>
        {/* Payment confirmation */}
        <motion.div
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.1 }}
          style={{ display: "inline-block" }}
        >
          <Box
            sx={{
              width: 96,
              height: 96,
              display: "grid",
              placeItems: "center",
              borderRadius: 4,
              background: tokens.leaf,
              color: "#fff",
              border: `4px solid ${tokens.ink}`,
              boxShadow: `0 6px 0 ${tokens.ink}`,
            }}
          >
            <CheckRounded sx={{ fontSize: 60 }} />
          </Box>
        </motion.div>

        <Typography sx={{ mt: 3, fontWeight: 900, color: tokens.leaf }}>Payment successful</Typography>

        <Typography component="h1" variant="h2" sx={{ mt: 1, fontSize: { xs: "2.4rem", md: "3.2rem" } }}>
          You got it!
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1.5, fontWeight: 600 }}>
          Your order is confirmed. Thanks for shopping with Quickeee.
        </Typography>

        {/* Order summary */}
        <Box sx={{ mt: 4, p: 3, textAlign: "left", display: "grid", gap: 1.75, borderRadius: 3, background: "#fff", border: `2px solid ${tokens.tan}` }}>
          {orderDetails.map(([label, value]) => (
            <Box key={label} sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
              <Typography color="text.secondary" sx={{ fontWeight: 700 }}>
                {label}
              </Typography>
              <Typography sx={{ fontWeight: 900, textAlign: "right" }}>{value}</Typography>
            </Box>
          ))}
        </Box>

        {/* Delivery information */}
        <Box sx={{ mt: 2.5, p: 3, textAlign: "left", borderRadius: 3, background: "#FFEBC4", border: `3px dashed ${tokens.orangeDeep}` }}>
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <motion.div animate={{ x: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
              <LocalShippingRounded sx={{ fontSize: 40 }} />
            </motion.div>

            <Box>
              <Typography sx={{ fontWeight: 900 }}>Estimated delivery</Typography>
              <Typography sx={{ color: tokens.orangeDeep, fontWeight: 900 }}>{order.delivery}</Typography>
            </Box>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, fontWeight: 700 }}>
            Delivering to {order.address.name}, {order.address.address}
          </Typography>
        </Box>

        {/* Purchased items */}
        <Box sx={{ textAlign: "left", mt: 4 }}>
          <Typography component="h2" variant="h5" sx={{ mb: 1 }}>
            Order items
          </Typography>

          {order.items.map((item) => (
            <Box key={`${item.id}-${item.variant}`} sx={{ display: "flex", alignItems: "center", gap: 2, py: 1.5, borderBottom: `2px dashed ${tokens.tan}` }}>
              <Box
                component="img"
                src={item.image}
                alt={item.name}
                sx={{ width: 56, height: 56, borderRadius: 2, objectFit: "cover", border: `2px solid ${tokens.ink}` }}
              />

              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontWeight: 800 }}>{item.name}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
                  {item.variant} · Qty {item.quantity}
                </Typography>
              </Box>

              <Typography sx={{ fontWeight: 900 }}>{formatPrice(item.price * item.quantity)}</Typography>
            </Box>
          ))}
        </Box>

        {/* Return to shopping and clear the completed order */}
        <Button
          variant="contained"
          size="large"
          fullWidth
          component={RouterLink}
          to="/"
          onClick={() => dispatch(clearOrder())}
          endIcon={<ArrowForwardRounded />}
          sx={{ mt: 4 }}
        >
          Continue shopping
        </Button>
      </PixelPanel>
    </Box>
  );
}
