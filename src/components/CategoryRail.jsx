import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

import { tokens } from "../theme";
import PixelSprite from "./PixelArt";
import { SectionTitle } from "./ui";
import { products } from "../data/products";

const categories = [
  { name: "All", sprite: "bag", spriteSize: 5 },
  { name: "Sneakers", sprite: "shoe", spriteSize: 4 },
  { name: "Clothing", sprite: "tee", spriteSize: 5 },
  { name: "Accessories", sprite: "watch", spriteSize: 5 },
];

const countFor = (name) =>
  name === "All" ? products.length : products.filter((product) => product.category === name).length;

export default function CategoryRail({ value, onChange }) {
  return (
    <Box component="section" aria-labelledby="category-title" sx={{ mt: 6 }}>
      <SectionTitle id="category-title" sprite="sparkle" title="Shop by category" caption="Pick a shelf to filter the deals below." />
      <Box
        role="group"
        aria-label="Categories"
        sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: { xs: 1.5, md: 2.5 } }}
      >
        {categories.map(({ name, sprite, spriteSize }) => {
          const selected = value === name;

          return (
            <motion.button
              key={name}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(name)}
              whileHover={{ y: -6, rotate: -1.2 }}
              whileTap={{ y: 2, scale: 0.97 }}
              animate={{ y: selected ? -4 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              style={{
                cursor: "pointer",
                font: "inherit",
                color: tokens.ink,
                textAlign: "center",
                padding: "18px 12px 14px",
                borderRadius: 16,
                border: `3px solid ${tokens.ink}`,
                background: selected ? tokens.orange : tokens.paper,
                boxShadow: selected ? `0 6px 0 ${tokens.ink}` : `0 4px 0 ${tokens.tan}`,
                transition: "background .2s, box-shadow .2s",
              }}
            >
              <Box sx={{ height: 60, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <PixelSprite name={sprite} size={spriteSize} />
              </Box>
              <Typography sx={{ fontWeight: 800, mt: 1 }}>{name}</Typography>
              <Typography variant="caption" sx={{ fontWeight: 800, opacity: 0.7 }}>
                {countFor(name)} {countFor(name) === 1 ? "product" : "products"}
              </Typography>
            </motion.button>
          );
        })}
      </Box>
    </Box>
  );
}
