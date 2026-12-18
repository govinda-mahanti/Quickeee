import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Box, Button, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import AddShoppingCartRounded from "@mui/icons-material/AddShoppingCartRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import { motion } from "framer-motion";

import { addToCart } from "../redux/cartSlice";
import { FLY_EVENT, formatPrice } from "../utils/format";
import { tokens } from "../theme";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const imageRef = useRef(null);
  const timer = useRef();

  const [variant, setVariant] = useState(product.variants[0]);
  const [added, setAdded] = useState(false);

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAdd = () => {
    dispatch(addToCart({ product, variant }));

    // Tell the fly-to-bag layer where the product image is.
    if (imageRef.current) {
      window.dispatchEvent(
        new CustomEvent(FLY_EVENT, {
          detail: { image: product.image, from: imageRef.current.getBoundingClientRect() },
        })
      );
    }

    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1300);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      whileHover="hover"
      style={{
        background: tokens.paper,
        border: `3px solid ${tokens.ink}`,
        borderRadius: 18,
        overflow: "hidden",
        boxShadow: `5px 5px 0 ${tokens.tan}`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Image */}
      <Box
        ref={imageRef}
        sx={{ position: "relative", aspectRatio: "1 / 1", background: "#F3E2BD", overflow: "hidden", borderBottom: `3px solid ${tokens.ink}` }}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          loading="lazy"
          variants={{ hover: { scale: 1.08 } }}
          transition={{ duration: 0.45 }}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />

        <motion.span
          variants={{ hover: { rotate: [-3, 4, -3], transition: { duration: 0.5 } } }}
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            padding: "3px 10px",
            borderRadius: 8,
            background: tokens.red,
            color: "#fff",
            border: `2px solid ${tokens.ink}`,
            boxShadow: `2px 2px 0 ${tokens.ink}`,
            fontFamily: '"Pixelify Sans"',
            fontWeight: 700,
            fontSize: "1rem",
            rotate: -3,
          }}
        >
          -{discount}%
        </motion.span>
      </Box>

      {/* Details */}
      <Box sx={{ p: { xs: 1.5, md: 2 }, display: "flex", flexDirection: "column", flex: 1 }}>
        <Typography sx={{ color: tokens.orangeDeep, fontWeight: 900, fontSize: ".75rem", letterSpacing: 1 }}>
          {product.brand}
        </Typography>

        <Typography component="h3" noWrap sx={{ fontWeight: 800, fontSize: "1.05rem", mt: 0.25 }}>
          {product.name}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mt: 0.75, flexWrap: "wrap" }}>
          <Typography sx={{ fontWeight: 900, fontSize: "1.2rem" }}>{formatPrice(product.price)}</Typography>
          <Typography sx={{ color: "text.secondary", textDecoration: "line-through", fontWeight: 700, fontSize: ".85rem" }}>
            {formatPrice(product.mrp)}
          </Typography>
        </Box>

        <ToggleButtonGroup
          exclusive
          size="small"
          value={variant}
          onChange={(_, next) => next && setVariant(next)}
          aria-label={`Choose variant for ${product.name}`}
          sx={{ mt: 1.5, flexWrap: "wrap", gap: 0.75, "& .MuiToggleButtonGroup-grouped": { border: `2px solid ${tokens.ink} !important`, borderRadius: "8px !important", m: 0 } }}
        >
          {product.variants.map((option) => (
            <ToggleButton key={option} value={option} sx={{ px: 1.25, py: 0.25, fontSize: ".78rem", minWidth: 38 }}>
              {option}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <Box sx={{ mt: "auto", pt: 2 }}>
          <Button
            variant="contained"
            color={added ? "success" : "secondary"}
            fullWidth
            onClick={handleAdd}
            startIcon={added ? <CheckRounded /> : <AddShoppingCartRounded />}
          >
            {added ? "Added" : "Add to bag"}
          </Button>
        </Box>
      </Box>
    </motion.article>
  );
}
