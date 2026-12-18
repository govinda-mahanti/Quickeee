import { useState } from "react";
import { useSelector } from "react-redux";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Collapse,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import SearchRounded from "@mui/icons-material/SearchRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import ShoppingBagRounded from "@mui/icons-material/ShoppingBagRounded";
import { AnimatePresence, motion } from "framer-motion";

import { tokens } from "../theme";
import PixelSprite from "./PixelArt";
import CartDrawer from "./CartDrawer";

const links = [
  { label: "Home", to: "/", match: (path, hash) => path === "/" && hash !== "#shop" },
  { label: "Shop", to: "/#shop", match: (path, hash) => path === "/" && hash === "#shop" },
  { label: "Offers", to: "/coupons", match: (path) => path === "/coupons" },
];

const iconButtonSx = {
  border: `3px solid ${tokens.ink}`,
  borderRadius: 3,
  background: tokens.paper,
  boxShadow: `0 3px 0 ${tokens.ink}`,
  position: "relative",
  p: { xs: 0.875, sm: 1 },
  "&:hover": { background: tokens.cream },
};

function Logo() {
  // Smaller sprite on phones so the header row never overflows
  const compact = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  return (
    <Box
      component={RouterLink}
      to="/"
      aria-label="Quickeee home"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { xs: 1, sm: 1.25 },
        textDecoration: "none",
        color: tokens.ink,
        minWidth: 0,
        "&:hover .logo-bag": { animation: "px-bob .6s ease-in-out infinite" },
      }}
    >
      <Box className="logo-bag" sx={{ display: "flex", flexShrink: 0 }}>
        <PixelSprite name="bag" size={compact ? 3 : 4} />
      </Box>
      <Box sx={{ lineHeight: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontFamily: '"Pixelify Sans"',
            fontWeight: 700,
            fontSize: { xs: "1.4rem", sm: "1.65rem" },
            lineHeight: 1,
          }}
        >
          Quickeee
        </Typography>
        <Typography
          sx={{
            fontSize: ".7rem",
            fontWeight: 800,
            color: "text.secondary",
            display: { xs: "none", sm: "block" },
          }}
        >
          Shop, play, repeat
        </Typography>
      </Box>
    </Box>
  );
}

function PillNav() {
  const { pathname, hash } = useLocation();

  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={{
        display: "flex",
        gap: 0.5,
        p: 0.5,
        width: { xs: "100%", md: "auto" },
        border: `2px solid ${tokens.ink}`,
        borderRadius: 999,
        background: tokens.cream,
      }}
    >
      {links.map((link) => {
        const active = link.match(pathname, hash);

        return (
          <Box
            key={link.label}
            component={RouterLink}
            to={link.to}
            aria-current={active ? "page" : undefined}
            sx={{
              position: "relative",
              // On phones the links share the row evenly; on desktop they hug their text
              flex: { xs: 1, md: "0 0 auto" },
              textAlign: "center",
              px: { xs: 1, sm: 2.25 },
              py: { xs: 0.875, md: 0.75 },
              borderRadius: 999,
              fontWeight: 800,
              fontSize: { xs: ".9rem", sm: ".95rem" },
              textDecoration: "none",
              color: tokens.ink,
              "&:hover": { background: active ? "transparent" : "#FFEBC4" },
            }}
          >
            {active && (
              <motion.span
                layoutId="nav-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 999,
                  background: tokens.orange,
                  border: `2px solid ${tokens.ink}`,
                  boxShadow: `0 3px 0 ${tokens.ink}`,
                }}
              />
            )}
            <Box component="span" sx={{ position: "relative" }}>
              {link.label}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

function SearchField({ value, onChange, onSubmit, autoFocus = false }) {
  return (
    <Box component="form" role="search" onSubmit={onSubmit} sx={{ width: "100%" }}>
      <TextField
        size="small"
        fullWidth
        autoFocus={autoFocus}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search anything..."
        inputProps={{ "aria-label": "Search products", enterKeyHint: "search" }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchRounded />
            </InputAdornment>
          ),
          sx: { borderRadius: 999 },
        }}
      />
    </Box>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const items = useSelector((state) => state.cart.items);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  const submitSearch = (event) => {
    event.preventDefault();
    const text = query.trim();
    navigate(text ? `/?q=${encodeURIComponent(text)}#shop` : "/#shop");
    setSearchOpen(false);
  };

  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 1100,
        background: `${tokens.paper}F2`,
        backdropFilter: "blur(8px)",
        borderBottom: `3px solid ${tokens.ink}`,
        boxShadow: `0 4px 0 ${tokens.tan}`,
      }}
    >
      {/*
        Layout by breakpoint
        xs–sm : row 1 = logo + actions, row 2 = nav (full width), row 3 = search (toggled)
        md    : one row = logo, nav, actions (search toggled below)
        lg+   : one row = logo, nav, inline search + cart
      */}
      <Box
        sx={{
          maxWidth: 1280,
          mx: "auto",
          px: { xs: 1.5, sm: 2, md: 3 },
          py: { xs: 1, md: 1.25 },
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          columnGap: { xs: 1.5, md: 2 },
          rowGap: 1,
          flexWrap: { xs: "wrap", md: "nowrap" },
        }}
      >
        <Box sx={{ order: 1, minWidth: 0 }}>
          <Logo />
        </Box>

        <Box
          sx={{
            order: { xs: 3, md: 2 },
            flexBasis: { xs: "100%", md: "auto" },
            display: "flex",
            justifyContent: "center",
          }}
        >
          <PillNav />
        </Box>

        <Box
          sx={{
            order: { xs: 2, md: 3 },
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.5 },
            flexShrink: 0,
          }}
        >
          <Box sx={{ display: { xs: "none", lg: "block" }, width: 280 }}>
            <SearchField value={query} onChange={setQuery} onSubmit={submitSearch} />
          </Box>

          <IconButton
            onClick={() => setSearchOpen((open) => !open)}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            sx={{ ...iconButtonSx, display: { xs: "inline-flex", lg: "none" } }}
          >
            {searchOpen ? <CloseRounded /> : <SearchRounded />}
          </IconButton>

          <IconButton
            data-cart-target
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open shopping bag, ${cartItemCount} items`}
            sx={iconButtonSx}
          >
            <ShoppingBagRounded />

            <AnimatePresence>
              {cartItemCount > 0 && (
                <motion.span
                  key={cartItemCount}
                  initial={{ scale: 2, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 14 }}
                  style={{
                    position: "absolute",
                    top: -10,
                    right: -10,
                    minWidth: 24,
                    height: 24,
                    padding: "0 5px",
                    borderRadius: 8,
                    background: tokens.red,
                    color: "#fff",
                    border: `2px solid ${tokens.ink}`,
                    fontSize: 12,
                    fontWeight: 900,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {cartItemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </IconButton>
        </Box>

        {/* Collapsible search row for screens without the inline field */}
        <Box sx={{ order: 4, flexBasis: "100%", display: { xs: "block", lg: "none" } }}>
          <Collapse in={searchOpen} unmountOnExit>
            <Box sx={{ pb: 0.5, maxWidth: { md: 480 }, mx: "auto" }}>
              <SearchField value={query} onChange={setQuery} onSubmit={submitSearch} autoFocus />
            </Box>
          </Collapse>
        </Box>
      </Box>

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </Box>
  );
}