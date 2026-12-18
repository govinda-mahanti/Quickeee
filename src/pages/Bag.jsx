import { Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, Button, IconButton, MenuItem, Select, Typography } from "@mui/material";
import AddRounded from "@mui/icons-material/AddRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import LocalOfferRounded from "@mui/icons-material/LocalOfferRounded";
import { AnimatePresence, motion } from "framer-motion";

import { updateQuantity, removeFromCart, updateVariant, removeCoupon, getTotals } from "../redux/cartSlice";
import { formatPrice } from "../utils/format";
import { tokens } from "../theme";
import { PageHeading, PixelPanel } from "../components/ui";
import catCorner from "../assets/cat-corner.webp";

function SummaryRow({ label, value, color }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", color: color || "text.secondary", fontWeight: 700 }}>
      <span>{label}</span>
      <span>{value}</span>
    </Box>
  );
}

export default function Bag() {
  const dispatch = useDispatch();
  const { items, appliedCoupon } = useSelector((state) => state.cart);
  const totals = useSelector(getTotals);

  // Show an empty bag message when there are no products
  if (items.length === 0) {
    return (
      <Box component="main" sx={{ maxWidth: 560, mx: "auto", px: 2, py: { xs: 6, md: 10 }, textAlign: "center" }}>
        <Box
          component={motion.img}
          src={catCorner}
          alt="A sleepy cat guarding empty shopping bags"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          sx={{ width: "100%", maxWidth: 380, borderRadius: 4, border: `4px solid ${tokens.ink}`, boxShadow: `8px 8px 0 ${tokens.tan}` }}
        />
        <Typography component="h1" variant="h3" sx={{ mt: 4, fontSize: { xs: "2rem", md: "2.5rem" } }}>
          Your bag is empty
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, fontWeight: 600 }}>
          Looks like you haven't found your style yet.
        </Typography>
        <Button variant="contained" size="large" component={RouterLink} to="/#shop" sx={{ mt: 3.5 }}>
          Start shopping
        </Button>
      </Box>
    );
  }

  return (
    <Box component="main" sx={{ maxWidth: 1280, mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
      <PageHeading sprite="bag" title="Your bag" subtitle={`${items.length} product ${items.length === 1 ? "type" : "types"}`} />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 380px" }, gap: 4, alignItems: "start" }}>
        {/* Cart products */}
        <Box sx={{ display: "grid", gap: 2 }}>
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                key={`${item.id}-${item.variant}`}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.25 }}
              >
                <PixelPanel sx={{ p: 2, display: "flex", gap: 2 }}>
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.name}
                    sx={{ width: { xs: 84, sm: 112 }, height: { xs: 100, sm: 130 }, objectFit: "cover", borderRadius: 2.5, border: `3px solid ${tokens.ink}` }}
                  />

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ color: tokens.orangeDeep, fontWeight: 900, fontSize: ".75rem", letterSpacing: 1 }}>{item.brand}</Typography>
                    <Typography component="h2" sx={{ fontWeight: 800, fontSize: "1.1rem" }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
                      {item.variant} · {formatPrice(item.price)} each
                    </Typography>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 1.75, alignItems: "center" }}>
                      {/* Product variant */}
                      <Select
                        size="small"
                        value={item.variant}
                        onChange={(event) =>
                          dispatch(updateVariant({ id: item.id, oldVariant: item.variant, newVariant: event.target.value }))
                        }
                        inputProps={{ "aria-label": `Change variant for ${item.name}` }}
                        SelectDisplayProps={{ "aria-label": `Change variant for ${item.name}` }}
                        sx={{ fontWeight: 800, "& .MuiSelect-select": { py: 0.75 } }}
                      >
                        {item.variants.map((variant) => (
                          <MenuItem key={variant} value={variant}>
                            {variant}
                          </MenuItem>
                        ))}
                      </Select>

                      {/* Quantity controls */}
                      <Box sx={{ display: "flex", alignItems: "center", border: `2px solid ${tokens.ink}`, borderRadius: 2.5, background: "#fff" }}>
                        <IconButton
                          aria-label="Decrease quantity"
                          onClick={() => dispatch(updateQuantity({ id: item.id, variant: item.variant, quantity: item.quantity - 1 }))}
                        >
                          <RemoveRounded fontSize="small" />
                        </IconButton>
                        <Typography component="span" sx={{ minWidth: 28, textAlign: "center", fontWeight: 900 }}>
                          {item.quantity}
                        </Typography>
                        <IconButton
                          aria-label="Increase quantity"
                          onClick={() => dispatch(updateQuantity({ id: item.id, variant: item.variant, quantity: item.quantity + 1 }))}
                        >
                          <AddRounded fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>

                  {/* Price and remove */}
                  <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end" }}>
                    <Typography sx={{ fontWeight: 900, fontSize: "1.15rem" }}>{formatPrice(item.price * item.quantity)}</Typography>
                    <IconButton
                      aria-label={`Remove ${item.name}`}
                      onClick={() => dispatch(removeFromCart({ id: item.id, variant: item.variant }))}
                      sx={{ color: tokens.red }}
                    >
                      <DeleteOutlineRounded />
                    </IconButton>
                  </Box>
                </PixelPanel>
              </motion.div>
            ))}
          </AnimatePresence>
        </Box>

        {/* Price summary */}
        <PixelPanel component="aside" sx={{ p: 3, position: { lg: "sticky" }, top: { lg: 110 } }}>
          <Typography component="h2" variant="h5" sx={{ mb: 2.5 }}>
            Price details
          </Typography>

          <Box sx={{ display: "grid", gap: 1.75 }}>
            <SummaryRow label="Total MRP" value={formatPrice(totals.mrp)} />
            <SummaryRow label="Product discount" value={`-${formatPrice(totals.productDiscount)}`} color={tokens.leaf} />
            <SummaryRow label="Coupon discount" value={`-${formatPrice(totals.couponDiscount)}`} />
            <SummaryRow label="Delivery fee" value={totals.delivery === 0 ? "FREE" : formatPrice(totals.delivery)} />

            {totals.delivery > 0 && (
              <Typography variant="body2" sx={{ color: tokens.orangeDeep, fontWeight: 800 }}>
                Add {formatPrice(totals.amountToFreeDelivery)} more for free delivery.
              </Typography>
            )}

            {/* Applied coupon */}
            {appliedCoupon && (
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1.5, borderRadius: 2.5, border: `2px dashed ${tokens.leaf}`, background: "#EAF5DF" }}>
                <Typography variant="body2" sx={{ color: "#3F7226", fontWeight: 900 }}>
                  {appliedCoupon.code} applied
                </Typography>
                <Button size="small" color="error" onClick={() => dispatch(removeCoupon())}>
                  Remove
                </Button>
              </Box>
            )}

            <Button component={RouterLink} to="/coupons" startIcon={<LocalOfferRounded />} endIcon={<ArrowForwardRounded />} sx={{ justifyContent: "flex-start" }}>
              Apply coupon
            </Button>

            {/* Final amount */}
            <Box sx={{ borderTop: `3px dashed ${tokens.tan}`, pt: 2, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <Typography sx={{ fontWeight: 800 }}>Payable amount</Typography>
              <Typography sx={{ fontWeight: 900, fontSize: "1.6rem" }}>{formatPrice(totals.total)}</Typography>
            </Box>

            <Typography variant="body2" sx={{ color: tokens.leaf, fontWeight: 900 }}>
              You're saving {formatPrice(totals.savings)}
            </Typography>
          </Box>

          <Button
            variant="contained"
            size="large"
            fullWidth
            component={RouterLink}
            to="/checkout"
            endIcon={<ArrowForwardRounded />}
            sx={{ mt: 3 }}
          >
            Continue
          </Button>
        </PixelPanel>
      </Box>
    </Box>
  );
}
