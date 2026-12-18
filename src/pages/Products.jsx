import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link as RouterLink, useLocation, useSearchParams } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import SearchRounded from "@mui/icons-material/SearchRounded";
import ClearRounded from "@mui/icons-material/ClearRounded";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { AnimatePresence, motion } from "framer-motion";

import { products, coupons } from "../data/products";
import { tokens } from "../theme";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import CategoryRail from "../components/CategoryRail";
import ProductCard from "../components/ProductCard";
import PixelSprite from "../components/PixelArt";
import { PixelPanel, SectionTitle } from "../components/ui";
import catCorner from "../assets/cat-corner.webp";

export default function Products() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const cartItems = useSelector((state) => state.cart.items);

  // The search text lives in the URL (?q=) so the navbar search and this page share it.
  const search = searchParams.get("q") ?? "";

  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Scroll to #shop when arriving from "Shop now", the nav or a search.
  useEffect(() => {
    if (location.hash !== "#shop") return;

    const timer = setTimeout(() => {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);

    return () => clearTimeout(timer);
  }, [location.hash, location.key]);

  const setSearch = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set("q", value);
    else next.delete("q");
    setSearchParams(next, { replace: true });
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const searchText = search.toLowerCase();

    return products
      .filter((product) => {
        const matchesCategory = category === "All" || product.category === category;
        const matchesSearch = `${product.name} ${product.brand}`.toLowerCase().includes(searchText);
        const matchesMinPrice = !minPrice || product.price >= Number(minPrice);
        const matchesMaxPrice = !maxPrice || product.price <= Number(maxPrice);

        return matchesCategory && matchesSearch && matchesMinPrice && matchesMaxPrice;
      })
      .sort((productA, productB) => {
        if (sortBy === "low") return productA.price - productB.price;
        if (sortBy === "high") return productB.price - productA.price;

        if (sortBy === "discount") {
          const discountA = (productA.mrp - productA.price) / productA.mrp;
          const discountB = (productB.mrp - productB.price) / productB.mrp;

          return discountB - discountA;
        }

        return productA.id - productB.id;
      });
  }, [search, category, sortBy, minPrice, maxPrice]);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const filtersActive = Boolean(search || minPrice || maxPrice || category !== "All");

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("featured");
  };

  return (
    <Box component="main" sx={{ maxWidth: 1280, mx: "auto", px: { xs: 2, md: 3 }, pt: { xs: 3, md: 4 } }}>
      <Hero />
      <Marquee />
      <CategoryRail value={category} onChange={setCategory} />

      {/* Trending deals */}
      <Box component="section" id="shop" aria-labelledby="deals-title" sx={{ mt: 7, scrollMarginTop: 120 }}>
        <SectionTitle
          id="deals-title"
          sprite="coin"
          title="Trending deals"
          caption="Grab the best deals before they're gone."
        />

        {/* Search, sorting and price filters */}
        <PixelPanel sx={{ p: { xs: 1.5, md: 2 }, mb: 3, overflow: "visible" }}>
          <Box
            sx={{
              display: "grid",
              gap: 1.5,
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "2fr 1.2fr 1.2fr" },
              alignItems: "center",
            }}
          >
            <TextField
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products..."
              inputProps={{ "aria-label": "Search products" }}
              sx={{ gridColumn: { sm: "1 / -1", lg: "auto" } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRounded />
                  </InputAdornment>
                ),
                endAdornment: search ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearch("")} aria-label="Clear search">
                      <ClearRounded fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              }}
            />

            <Select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              inputProps={{ "aria-label": "Sort products" }}
              SelectDisplayProps={{ "aria-label": "Sort products" }}
              sx={{ fontWeight: 700 }}
            >
              <MenuItem value="featured">Featured</MenuItem>
              <MenuItem value="low">Price: Low to High</MenuItem>
              <MenuItem value="high">Price: High to Low</MenuItem>
              <MenuItem value="discount">Biggest Discount</MenuItem>
            </Select>

            <Box sx={{ display: "flex", gap: 1 }}>
              <TextField
                type="number"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                placeholder="Min ₹"
                inputProps={{ min: 0, "aria-label": "Minimum price" }}
              />
              <TextField
                type="number"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                placeholder="Max ₹"
                inputProps={{ min: 0, "aria-label": "Maximum price" }}
              />
            </Box>
          </Box>
        </PixelPanel>

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
            <Typography aria-live="polite" sx={{ fontWeight: 800, color: "text.secondary" }}>
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
            </Typography>
            {category !== "All" && <Chip label={category} onDelete={() => setCategory("All")} size="small" />}
            {filtersActive && (
              <Button size="small" onClick={clearFilters}>
                Clear filters
              </Button>
            )}
          </Box>

          <Chip
            icon={<PixelSprite name="bag" size={2} />}
            label={`${cartCount} ${cartCount === 1 ? "item" : "items"} in your bag`}
            sx={{ background: tokens.paper, pl: 0.5 }}
          />
        </Box>

        {/* Product list */}
        {filteredProducts.length === 0 ? (
          <PixelPanel sx={{ textAlign: "center", py: 8, px: 3 }}>
            <Box component="img" src={catCorner} alt="" sx={{ width: 220, borderRadius: 3, border: `3px solid ${tokens.ink}` }} />
            <Typography variant="h5" sx={{ mt: 3 }}>
              No products found
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2.5, fontWeight: 600 }}>
              Try another search or widen your price range.
            </Typography>
            <Button variant="contained" onClick={clearFilters}>
              Clear filters
            </Button>
          </PixelPanel>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)" },
              gap: { xs: 1.75, md: 3 },
              alignItems: "stretch",
            }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </Box>
        )}
      </Box>

      {/* Offers banner */}
      <Box
        component={motion.section}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        aria-labelledby="club-title"
        sx={{
          mt: 8,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" },
          background: tokens.navy,
          color: "#F5EBD5",
          border: `4px solid ${tokens.ink}`,
          borderRadius: 5,
          boxShadow: `8px 8px 0 ${tokens.ink}`,
          overflow: "hidden",
        }}
      >
        <Box sx={{ p: { xs: 3, md: 5 } }}>
          <Typography id="club-title" component="h2" variant="h3" sx={{ fontSize: { xs: "2rem", md: "2.6rem" } }}>
            Your next deal is waiting
          </Typography>
          <Typography sx={{ mt: 1.5, fontWeight: 700, opacity: 0.85, maxWidth: 440 }}>
            Apply a code in your bag and the savings stack on top of the product discounts.
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2.5 }}>
            {coupons.slice(0, 3).map((coupon) => (
              <Chip
                key={coupon.code}
                label={coupon.code}
                sx={{ fontFamily: "monospace", fontWeight: 900, background: tokens.paper, color: tokens.ink }}
              />
            ))}
          </Box>

          <Button
            variant="contained"
            size="large"
            component={RouterLink}
            to="/coupons"
            endIcon={<ArrowForwardRounded />}
            sx={{ mt: 3.5 }}
          >
            See all offers
          </Button>
        </Box>

        <Box
          component="img"
          src={catCorner}
          alt="A sleeping cat next to shopping bags"
          sx={{ width: "100%", height: "100%", minHeight: { xs: 200, md: 0 }, objectFit: "cover", borderLeft: { md: `4px solid ${tokens.ink}` }, borderTop: { xs: `4px solid ${tokens.ink}`, md: 0 } }}
        />
      </Box>
    </Box>
  );
}
