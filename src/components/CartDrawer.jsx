import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Drawer, IconButton, LinearProgress, Typography } from "@mui/material";
import AddRounded from "@mui/icons-material/AddRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import LocalShippingRounded from "@mui/icons-material/LocalShippingRounded";
import { AnimatePresence, motion } from "framer-motion";

import { getTotals, removeFromCart, updateQuantity } from "../redux/cartSlice";
import { formatPrice } from "../utils/format";
import { tokens } from "../theme";
import catCorner from "../assets/cat-corner.webp";

const FREE_DELIVERY_AT = 999;

export default function CartDrawer({ open, onClose }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const totals = useSelector(getTotals);

  const count = items.reduce((total, item) => total + item.quantity, 0);
  const progress = Math.min(100, (totals.subtotal / FREE_DELIVERY_AT) * 100);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: { xs: "100%", sm: 420 }, display: "flex", flexDirection: "column" } }}
    >
      <Box sx={{ p: 2.5, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `3px solid ${tokens.ink}` }}>
        <Box>
          <Typography variant="h5" component="h2">
            Your bag
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
            {count} {count === 1 ? "item" : "items"}
          </Typography>
        </Box>
        <IconButton onClick={onClose} aria-label="Close bag">
          <CloseRounded />
        </IconButton>
      </Box>

      {items.length === 0 ? (
        <Box sx={{ p: 3, textAlign: "center", my: "auto" }}>
          <Box
            component="img"
            src={catCorner}
            alt="A sleepy cat guarding some shopping bags"
            sx={{ width: "100%", maxWidth: 300, borderRadius: 3, border: `3px solid ${tokens.ink}`, boxShadow: `5px 5px 0 ${tokens.tan}` }}
          />
          <Typography variant="h6" sx={{ mt: 3 }}>
            Nothing here yet
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2.5, fontWeight: 600 }}>
            The cat is guarding an empty bag. Add something to wake it up.
          </Typography>
          <Button variant="contained" onClick={onClose} component={RouterLink} to="/#shop">
            Browse products
          </Button>
        </Box>
      ) : (
        <>
          {/* Free delivery progress */}
          <Box sx={{ px: 2.5, pt: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <LocalShippingRounded fontSize="small" />
              <Typography variant="body2" sx={{ fontWeight: 800 }}>
                {totals.amountToFreeDelivery > 0
                  ? `Add ${formatPrice(totals.amountToFreeDelivery)} more for free delivery`
                  : "You've unlocked free delivery"}
              </Typography>
            </Box>
            <LinearProgress variant="determinate" value={progress} aria-label="Progress to free delivery" />
          </Box>

          <Box sx={{ flex: 1, overflowY: "auto", p: 2.5, display: "flex", flexDirection: "column", gap: 1.5 }}>
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={`${item.id}-${item.variant}`}
                  layout
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 60, height: 0, marginBottom: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <Box sx={{ display: "flex", gap: 1.5, p: 1.25, border: `2px solid ${tokens.tan}`, borderRadius: 3, background: "#fff" }}>
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.name}
                      sx={{ width: 72, height: 72, borderRadius: 2, objectFit: "cover", border: `2px solid ${tokens.ink}` }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography noWrap sx={{ fontWeight: 800 }}>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
                        {item.variant} · {formatPrice(item.price)}
                      </Typography>

                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 0.5 }}>
                        <Box sx={{ display: "flex", alignItems: "center", border: `2px solid ${tokens.ink}`, borderRadius: 2 }}>
                          <IconButton
                            size="small"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => dispatch(updateQuantity({ id: item.id, variant: item.variant, quantity: item.quantity - 1 }))}
                          >
                            <RemoveRounded fontSize="small" />
                          </IconButton>
                          <Typography sx={{ minWidth: 24, textAlign: "center", fontWeight: 800 }}>{item.quantity}</Typography>
                          <IconButton
                            size="small"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => dispatch(updateQuantity({ id: item.id, variant: item.variant, quantity: item.quantity + 1 }))}
                          >
                            <AddRounded fontSize="small" />
                          </IconButton>
                        </Box>

                        <IconButton
                          size="small"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => dispatch(removeFromCart({ id: item.id, variant: item.variant }))}
                          sx={{ color: tokens.red }}
                        >
                          <DeleteOutlineRounded fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </AnimatePresence>
          </Box>

          <Box sx={{ p: 2.5, borderTop: `3px solid ${tokens.ink}`, background: tokens.cream }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
              <Typography sx={{ fontWeight: 800 }}>Subtotal</Typography>
              <Typography sx={{ fontWeight: 900, fontSize: "1.25rem" }}>{formatPrice(totals.subtotal)}</Typography>
            </Box>
            <Box sx={{ display: "grid", gap: 1.5 }}>
              <Button variant="contained" color="secondary" size="large" component={RouterLink} to="/bag" onClick={onClose}>
                View bag
              </Button>
              <Button variant="contained" size="large" component={RouterLink} to="/checkout" onClick={onClose}>
                Checkout
              </Button>
            </Box>
          </Box>
        </>
      )}
    </Drawer>
  );
}
