import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Box, Button, Chip, LinearProgress, TextField, Typography } from "@mui/material";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import EmojiEventsRounded from "@mui/icons-material/EmojiEventsRounded";
import { AnimatePresence, motion } from "framer-motion";

import { applyCoupon, couponIsValid } from "../redux/cartSlice";
import { coupons } from "../data/products";
import { formatPrice } from "../utils/format";
import { tokens } from "../theme";
import { PageHeading, PixelPanel } from "../components/ui";

// A ticket-style coupon with a perforated edge between the value and the details.
function CouponCard({ coupon, disabled, bestOffer, onApply, subtotal }) {
  const amountNeeded = Math.max(0, coupon.minOrder - subtotal);
  const unlockProgress = Math.min(100, (subtotal / coupon.minOrder) * 100);
  const valid = couponIsValid(coupon, subtotal);

  const notch = {
    content: '""',
    position: "absolute",
    left: 102,
    width: 22,
    height: 22,
    borderRadius: "50%",
    background: tokens.cream,
    border: `3px solid ${tokens.ink}`,
    zIndex: 1,
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={disabled ? undefined : { y: -4, rotate: -0.6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      style={{ filter: disabled ? "grayscale(.8)" : "none", opacity: disabled ? 0.75 : 1 }}
    >
      <Box
        sx={{
          position: "relative",
          display: "flex",
          overflow: "hidden",
          borderRadius: 4,
          border: `3px solid ${tokens.ink}`,
          background: tokens.paper,
          boxShadow: `5px 5px 0 ${tokens.tan}`,
          "&::before": { ...notch, top: -13, marginLeft: "-1px" },
          "&::after": { ...notch, bottom: -13, marginLeft: "-1px" },
        }}
      >
        {/* Value stub */}
        <Box
          sx={{
            width: 114,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            p: 1.5,
            background: tokens.orange,
            borderRight: `3px dashed ${tokens.ink}`,
          }}
        >
          <Typography sx={{ fontFamily: '"Pixelify Sans"', fontWeight: 700, fontSize: "1.25rem", lineHeight: 1.1 }}>
            {coupon.title}
          </Typography>
        </Box>

        {/* Details */}
        <Box sx={{ p: 2, flex: 1, minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
            {coupon.description}
          </Typography>

          {bestOffer && (
            <Chip icon={<EmojiEventsRounded />} label="Best offer" size="small" sx={{ mt: 1, background: tokens.orange }} />
          )}

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, mt: 1.5 }}>
            <Box>
              <Typography sx={{ fontFamily: "monospace", fontWeight: 900, letterSpacing: 2 }}>{coupon.code}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontWeight: 700 }}>
                Min. order {formatPrice(coupon.minOrder)}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontWeight: 700 }}>
                Expires {coupon.expiry}
              </Typography>
            </Box>

            <Button variant="contained" size="small" disabled={disabled} onClick={() => onApply(coupon)}>
              Apply
            </Button>
          </Box>

          {/* Why a coupon is unavailable */}
          {disabled && (
            <Box sx={{ mt: 1.5 }}>
              <Typography variant="caption" sx={{ color: tokens.orangeDeep, fontWeight: 900 }}>
                {valid ? "Not available" : `Add ${formatPrice(amountNeeded)} more to unlock`}
              </Typography>
              {!valid && amountNeeded > 0 && (
                <LinearProgress variant="determinate" value={unlockProgress} sx={{ mt: 0.5, height: 10 }} aria-label="Progress to unlock this coupon" />
              )}
            </Box>
          )}
        </Box>
      </Box>
    </motion.article>
  );
}

export default function Coupons() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const appliedCoupon = useSelector((state) => state.cart.appliedCoupon);

  const [couponCode, setCouponCode] = useState("");
  const [error, setError] = useState("");

  // Calculate cart subtotal
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  // Separate available and unavailable coupons
  const availableCoupons = coupons.filter((coupon) => couponIsValid(coupon, subtotal));
  const unavailableCoupons = coupons.filter((coupon) => !couponIsValid(coupon, subtotal));

  // Calculate savings for each coupon
  const calculateSavings = (coupon) => {
    if (coupon.type === "flat") {
      return Math.min(coupon.value, subtotal);
    }

    return Math.min((subtotal * coupon.value) / 100, coupon.maxDiscount || Infinity);
  };

  // Find the coupon offering the highest discount
  const bestCoupon =
    availableCoupons.length > 0
      ? [...availableCoupons].sort((couponA, couponB) => calculateSavings(couponB) - calculateSavings(couponA))[0].code
      : null;

  // Apply selected coupon
  const handleApplyCoupon = (coupon) => {
    if (items.length === 0) {
      setError("Add products to your bag first.");
      return;
    }

    if (!couponIsValid(coupon, subtotal)) {
      const amountNeeded = Math.max(0, coupon.minOrder - subtotal);

      setError(`This coupon is not valid. Add ${formatPrice(amountNeeded)} more or check its expiry.`);
      return;
    }

    dispatch(applyCoupon(coupon));
    navigate("/bag");
  };

  // Validate manually entered coupon code
  const handleValidateCode = () => {
    const selectedCoupon = coupons.find((coupon) => coupon.code.toLowerCase() === couponCode.trim().toLowerCase());

    if (!selectedCoupon) {
      setError("Invalid coupon code. Please try again.");
      return;
    }

    handleApplyCoupon(selectedCoupon);
  };

  return (
    <Box component="main" sx={{ maxWidth: 960, mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
      <Button component={RouterLink} to="/bag" startIcon={<ArrowBackRounded />} sx={{ mb: 2 }}>
        Back to bag
      </Button>

      <PageHeading sprite="coin" title="Unlock savings" subtitle="Choose an offer and save more on your order." />

      {/* Enter coupon code */}
      <PixelPanel
        component="form"
        onSubmit={(event) => {
          event.preventDefault();
          handleValidateCode();
        }}
        sx={{ p: 3, mb: 4 }}
      >
        <Typography component="label" htmlFor="coupon-code" sx={{ fontWeight: 800, display: "block", mb: 1.5 }}>
          Enter coupon code
        </Typography>

        <Box sx={{ display: "flex", gap: 1.5 }}>
          <TextField
            id="coupon-code"
            fullWidth
            value={couponCode}
            onChange={(event) => {
              setCouponCode(event.target.value);
              setError("");
            }}
            placeholder="E.g. SAVE200"
            error={Boolean(error)}
          />
          <Button type="submit" variant="contained">
            Apply
          </Button>
        </Box>

        {/* Validation error */}
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </PixelPanel>

      {/* Currently applied coupon */}
      <AnimatePresence>
        {appliedCoupon && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <Alert icon={<CheckCircleRounded />} severity="success" sx={{ mb: 4 }}>
              {appliedCoupon.code} is currently applied.
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Available coupons */}
      <Typography component="h2" variant="h5" sx={{ mb: 2 }}>
        Available offers ({availableCoupons.length})
      </Typography>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3, mb: 5 }}>
        {availableCoupons.map((coupon) => (
          <CouponCard
            key={coupon.code}
            coupon={coupon}
            disabled={false}
            bestOffer={coupon.code === bestCoupon}
            onApply={handleApplyCoupon}
            subtotal={subtotal}
          />
        ))}
      </Box>

      {/* Unavailable coupons */}
      <Typography component="h2" variant="h5" sx={{ mb: 2 }}>
        Unavailable or expired ({unavailableCoupons.length})
      </Typography>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>
        {unavailableCoupons.map((coupon) => (
          <CouponCard key={coupon.code} coupon={coupon} disabled bestOffer={false} onApply={handleApplyCoupon} subtotal={subtotal} />
        ))}
      </Box>
    </Box>
  );
}
