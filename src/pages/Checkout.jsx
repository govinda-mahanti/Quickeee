import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  MenuItem,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import ShieldRounded from "@mui/icons-material/ShieldRounded";
import PhoneAndroidRounded from "@mui/icons-material/PhoneAndroidRounded";
import CreditCardRounded from "@mui/icons-material/CreditCardRounded";
import AccountBalanceRounded from "@mui/icons-material/AccountBalanceRounded";
import PaymentsRounded from "@mui/icons-material/PaymentsRounded";
import LocalOfferRounded from "@mui/icons-material/LocalOfferRounded";
import { AnimatePresence, motion } from "framer-motion";

import {
  setAddress,
  setPaymentMethod,
  placeOrder,
  applyCoupon,
  removeCoupon,
  couponIsValid,
  getTotals,
} from "../redux/cartSlice";
import { coupons } from "../data/products";
import { formatPrice } from "../utils/format";
import { tokens } from "../theme";
import { PageHeading, PixelPanel } from "../components/ui";

const banks = [
  "SBI",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "Bank of Baroda",
  "Punjab National Bank",
];

const paymentMethods = [
  { value: "UPI", icon: <PhoneAndroidRounded /> },
  { value: "Card", icon: <CreditCardRounded /> },
  { value: "Net Banking", icon: <AccountBalanceRounded /> },
  { value: "COD", icon: <PaymentsRounded /> },
];

// Identify card network from card number
function getCardBrand(number) {
  if (/^4/.test(number)) return "Visa";

  if (/^(5[1-5]|2[2-7])/.test(number)) {
    return "Mastercard";
  }

  if (/^(60|65|81|82)/.test(number)) {
    return "RuPay";
  }

  return "Card";
}

// Validate card number using Luhn algorithm
function isValidCardNumber(value) {
  let sum = 0;
  let shouldDouble = false;

  for (let i = value.length - 1; i >= 0; i--) {
    let digit = Number(value[i]);

    if (shouldDouble) {
      digit *= 2;

      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

function StepHeading({ step, children }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
      <Box
        sx={{
          width: 36,
          height: 36,
          display: "grid",
          placeItems: "center",
          borderRadius: 2,
          background: tokens.orange,
          border: `3px solid ${tokens.ink}`,
          fontFamily: '"Pixelify Sans"',
          fontWeight: 700,
        }}
      >
        {step}
      </Box>
      <Typography component="h2" variant="h5">
        {children}
      </Typography>
    </Box>
  );
}

function SummaryRow({ label, value, color }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", color: color || "text.secondary", fontWeight: 700 }}>
      <span>{label}</span>
      <span>{value}</span>
    </Box>
  );
}

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Prevent duplicate order submissions
  const paymentLock = useRef(false);

  const { items, address, paymentMethod, appliedCoupon } = useSelector((state) => state.cart);
  const totals = useSelector(getTotals);

  // Payment details
  const [upi, setUpi] = useState("");
  const [upiApp, setUpiApp] = useState("Google Pay");

  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  const [bank, setBank] = useState(banks[0]);

  // Coupon box
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");

  // Checkout status
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  // Delivery address
  const [editingAddress, setEditingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState(address);

  // Empty cart check
  if (items.length === 0) {
    return (
      <Box component="main" sx={{ textAlign: "center", py: 12, px: 2 }}>
        <Typography component="h1" variant="h3">
          Your bag is empty
        </Typography>
        <Button variant="contained" component={RouterLink} to="/#shop" sx={{ mt: 3 }}>
          Continue shopping
        </Button>
      </Box>
    );
  }

  // Card validation
  const cardDigits = card.replace(/\D/g, "");

  const expiryMatch = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(expiry);

  const validExpiry =
    !!expiryMatch &&
    (() => {
      const month = Number(expiryMatch[1]);
      const year = 2000 + Number(expiryMatch[2]);
      const currentDate = new Date();

      return (
        year > currentDate.getFullYear() ||
        (year === currentDate.getFullYear() && month >= currentDate.getMonth() + 1)
      );
    })();

  const validCard =
    cardDigits.length === 16 &&
    isValidCardNumber(cardDigits) &&
    validExpiry &&
    /^\d{3,4}$/.test(cvv) &&
    cardName.trim().length > 2;

  // UPI validation
  const validUpi = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z][a-zA-Z0-9.-]{1,}$/.test(upi.trim());

  // Delivery address validation
  const validAddress =
    newAddress.name.trim().length > 1 &&
    /^\d{10}$/.test(newAddress.phone) &&
    newAddress.address.trim().length > 5 &&
    /^\d{6}$/.test(newAddress.pincode);

  // Check selected payment method
  const validPayment =
    (paymentMethod === "UPI" && validUpi) ||
    (paymentMethod === "Card" && validCard) ||
    (paymentMethod === "Net Banking" && !!bank) ||
    (paymentMethod === "COD" && totals.total < 5000);

  // Update individual address fields
  const updateAddressField = (key, value) => {
    setNewAddress((previousAddress) => ({
      ...previousAddress,
      [key]: value,
    }));
  };

  // Save delivery address
  const saveAddress = () => {
    if (!validAddress) {
      setError("Enter a valid name, 10-digit phone, full address and 6-digit pincode.");
      return;
    }

    dispatch(setAddress(newAddress));
    setEditingAddress(false);
    setError("");
  };

  // Apply a coupon typed in (or tapped) on this page
  const tryCoupon = (code) => {
    const coupon = coupons.find((item) => item.code.toLowerCase() === code.trim().toLowerCase());

    if (!coupon) {
      setCouponError("Invalid coupon code. Please try again.");
      return;
    }

    if (!couponIsValid(coupon, totals.subtotal)) {
      const amountNeeded = Math.max(0, coupon.minOrder - totals.subtotal);

      setCouponError(
        amountNeeded > 0
          ? `Add ${formatPrice(amountNeeded)} more to use ${coupon.code}.`
          : `${coupon.code} has expired.`
      );
      return;
    }

    dispatch(applyCoupon(coupon));
    setCouponCode("");
    setCouponError("");
  };

  const usableCoupons = coupons.filter((coupon) => couponIsValid(coupon, totals.subtotal));

  // Place order
  const handlePayment = () => {
    if (paymentLock.current) return;

    setError("");

    if (!validAddress) {
      setError("Please enter a valid delivery address.");
      return;
    }

    if (!validPayment) {
      setError("Please enter valid payment details.");
      return;
    }

    // Demo UPI failure scenario
    if (paymentMethod === "UPI" && upi.trim().toLowerCase() === "fail@upi") {
      setError("UPI payment failed. Check your UPI ID or retry with another payment method.");
      return;
    }

    paymentLock.current = true;
    setProcessing(true);

    const order = {
      id: "QK" + Date.now().toString().slice(-8),
      amount: totals.total,
      method: paymentMethod,
      items: items.map((item) => ({ ...item })),
      address: { ...newAddress },
      totals: { ...totals },
      date: new Date().toLocaleString("en-IN"),
      delivery: new Date(Date.now() + 5 * 86400000).toLocaleDateString("en-IN"),
    };

    dispatch(placeOrder(order));

    setProcessing(false);
    navigate("/success");
  };

  return (
    <Box component="main" sx={{ maxWidth: 1280, mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
      <Button component={RouterLink} to="/bag" startIcon={<ArrowBackRounded />} sx={{ mb: 2 }}>
        Back to bag
      </Button>

      <PageHeading sprite="coin" title="Checkout" />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 380px" }, gap: 4, alignItems: "start" }}>
        <Box sx={{ display: "grid", gap: 3 }}>
          {/* Delivery address */}
          <PixelPanel component="section" sx={{ p: 3 }}>
            <StepHeading step="1">Delivery address</StepHeading>

            {!editingAddress ? (
              <Box>
                <Typography sx={{ fontWeight: 900 }}>{address.name || "No saved address"}</Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5, fontWeight: 600 }}>
                  {address.address}
                </Typography>
                <Typography color="text.secondary" sx={{ fontWeight: 600 }}>
                  {address.pincode} · {address.phone}
                </Typography>

                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    setNewAddress(address);
                    setEditingAddress(true);
                  }}
                  sx={{ mt: 2 }}
                >
                  {address.name ? "Change address" : "Add address"}
                </Button>
              </Box>
            ) : (
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
                {[
                  ["name", "Full name"],
                  ["phone", "Phone number"],
                  ["address", "Full address"],
                  ["pincode", "Pincode"],
                ].map(([key, label]) => (
                  <TextField
                    key={key}
                    label={label}
                    value={newAddress[key] || ""}
                    onChange={(event) => updateAddressField(key, event.target.value)}
                  />
                ))}

                <Box sx={{ gridColumn: { sm: "1 / -1" }, display: "flex", gap: 1.5 }}>
                  <Button variant="contained" onClick={saveAddress}>
                    Save address
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={() => {
                      setNewAddress(address);
                      setEditingAddress(false);
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Box>
            )}
          </PixelPanel>

          {/* Payment method */}
          <PixelPanel component="section" sx={{ p: 3 }}>
            <StepHeading step="2">Payment method</StepHeading>

            <ToggleButtonGroup
              exclusive
              fullWidth
              value={paymentMethod}
              onChange={(_, method) => {
                if (!method) return;
                dispatch(setPaymentMethod(method));
                setError("");
              }}
              aria-label="Payment method"
              sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(4, 1fr)" }, gap: 1, mb: 3, "& .MuiToggleButtonGroup-grouped": { border: `2px solid ${tokens.ink} !important`, borderRadius: "10px !important", m: 0 } }}
            >
              {paymentMethods.map(({ value, icon }) => (
                <ToggleButton key={value} value={value} sx={{ gap: 1, py: 1.5 }}>
                  {icon}
                  {value}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>

            <AnimatePresence mode="wait">
              <motion.div
                key={paymentMethod}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                {/* UPI */}
                {paymentMethod === "UPI" && (
                  <Box sx={{ display: "grid", gap: 2 }}>
                    <Typography color="text.secondary" sx={{ fontWeight: 700 }}>
                      Choose your UPI app · {upiApp} selected
                    </Typography>

                    <ToggleButtonGroup
                      exclusive
                      value={upiApp}
                      onChange={(_, app) => app && setUpiApp(app)}
                      aria-label="UPI app"
                      sx={{ flexWrap: "wrap", gap: 1, "& .MuiToggleButtonGroup-grouped": { border: `2px solid ${tokens.ink} !important`, borderRadius: "8px !important", m: 0 } }}
                    >
                      {["Google Pay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                        <ToggleButton key={app} value={app} size="small" sx={{ px: 2 }}>
                          {app}
                        </ToggleButton>
                      ))}
                    </ToggleButtonGroup>

                    <TextField label="UPI ID" value={upi} onChange={(event) => setUpi(event.target.value)} placeholder="example@upi" />

                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Demo failure ID: fail@upi. You can retry after correcting the ID or changing payment method.
                    </Typography>
                  </Box>
                )}

                {/* Card */}
                {paymentMethod === "Card" && (
                  <Box sx={{ display: "grid", gap: 2 }}>
                    <TextField
                      label={`Card number · ${cardDigits ? getCardBrand(cardDigits) : "Visa / Mastercard / RuPay"}`}
                      value={card}
                      onChange={(event) =>
                        setCard(
                          event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 16)
                            .replace(/(.{4})/g, "$1 ")
                            .trim()
                        )
                      }
                      placeholder="1234 5678 9012 3456"
                      inputProps={{ inputMode: "numeric", autoComplete: "cc-number" }}
                    />

                    <TextField
                      label="Name on card"
                      value={cardName}
                      onChange={(event) => setCardName(event.target.value)}
                      placeholder="Name as printed on card"
                      inputProps={{ autoComplete: "cc-name" }}
                    />

                    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                      <TextField
                        label="Expiry"
                        value={expiry}
                        onChange={(event) => {
                          const digits = event.target.value.replace(/\D/g, "").slice(0, 4);

                          setExpiry(digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits);
                        }}
                        placeholder="MM/YY"
                        inputProps={{ maxLength: 5, inputMode: "numeric" }}
                      />

                      <TextField
                        label="CVV"
                        type="password"
                        value={cvv}
                        onChange={(event) => setCvv(event.target.value.replace(/\D/g, "").slice(0, 4))}
                        placeholder="CVV"
                        inputProps={{ maxLength: 4, inputMode: "numeric" }}
                      />
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                      Demo only. Card details are never saved or sent.
                    </Typography>
                  </Box>
                )}

                {/* Net banking */}
                {paymentMethod === "Net Banking" && (
                  <Box sx={{ display: "grid", gap: 2 }}>
                    <TextField select label="Select your bank" value={bank} onChange={(event) => setBank(event.target.value)}>
                      {banks.map((bankName) => (
                        <MenuItem key={bankName} value={bankName}>
                          {bankName}
                        </MenuItem>
                      ))}
                    </TextField>

                    <ToggleButtonGroup
                      exclusive
                      value={bank}
                      onChange={(_, bankName) => bankName && setBank(bankName)}
                      aria-label="Popular banks"
                      sx={{ flexWrap: "wrap", gap: 1, "& .MuiToggleButtonGroup-grouped": { border: `2px solid ${tokens.ink} !important`, borderRadius: "8px !important", m: 0 } }}
                    >
                      {banks.slice(0, 4).map((bankName) => (
                        <ToggleButton key={bankName} value={bankName} size="small" sx={{ px: 2 }}>
                          {bankName}
                        </ToggleButton>
                      ))}
                    </ToggleButtonGroup>
                  </Box>
                )}

                {/* Cash on delivery */}
                {paymentMethod === "COD" && (
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>
                      Pay when your order arrives. Available for orders below ₹5,000.
                    </Typography>

                    {totals.total >= 5000 && (
                      <Alert severity="error" sx={{ mt: 2 }}>
                        COD is unavailable for orders of ₹5,000 or more.
                      </Alert>
                    )}
                  </Box>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Validation error */}
            {error && (
              <Alert severity="error" role="alert" sx={{ mt: 3 }}>
                {error}
              </Alert>
            )}
          </PixelPanel>
        </Box>

        {/* Order summary */}
        <PixelPanel component="aside" sx={{ p: 3, position: { lg: "sticky" }, top: { lg: 110 } }}>
          <Typography component="h2" variant="h5" sx={{ mb: 2.5 }}>
            Order summary
          </Typography>

          <Box sx={{ display: "grid", gap: 1.25, mb: 2 }}>
            {items.map((item) => (
              <Box key={`${item.id}-${item.variant}`} sx={{ display: "flex", justifyContent: "space-between", gap: 2, fontWeight: 700 }}>
                <Typography color="text.secondary" sx={{ fontWeight: 700 }}>
                  {item.name} × {item.quantity}
                </Typography>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </Box>
            ))}
          </Box>

          {/* Coupon */}
          <Box sx={{ borderTop: `3px dashed ${tokens.tan}`, pt: 2, mb: 2 }}>
            <Typography component="h3" sx={{ fontWeight: 900, mb: 1.25, display: "flex", alignItems: "center", gap: 0.75 }}>
              <LocalOfferRounded fontSize="small" />
              Have a coupon?
            </Typography>

            {appliedCoupon ? (
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1.5, borderRadius: 2.5, border: `2px dashed ${tokens.leaf}`, background: "#EAF5DF" }}>
                <Typography variant="body2" sx={{ color: "#3F7226", fontWeight: 900 }}>
                  {appliedCoupon.code} applied
                </Typography>
                <Button size="small" color="error" onClick={() => dispatch(removeCoupon())}>
                  Remove
                </Button>
              </Box>
            ) : (
              <Box
                component="form"
                onSubmit={(event) => {
                  event.preventDefault();
                  tryCoupon(couponCode);
                }}
              >
                <Box sx={{ display: "flex", gap: 1 }}>
                  <TextField
                    size="small"
                    fullWidth
                    value={couponCode}
                    onChange={(event) => {
                      setCouponCode(event.target.value);
                      setCouponError("");
                    }}
                    placeholder="Enter code"
                    error={Boolean(couponError)}
                    inputProps={{ "aria-label": "Coupon code" }}
                  />
                  <Button type="submit" variant="contained" size="small" sx={{ px: 2 }}>
                    Apply
                  </Button>
                </Box>

                {couponError && (
                  <Typography role="alert" variant="body2" sx={{ mt: 1, color: tokens.red, fontWeight: 800 }}>
                    {couponError}
                  </Typography>
                )}

                {usableCoupons.length > 0 && (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: 1.5 }}>
                    {usableCoupons.map((coupon) => (
                      <Chip
                        key={coupon.code}
                        label={coupon.code}
                        size="small"
                        clickable
                        onClick={() => tryCoupon(coupon.code)}
                        sx={{ fontFamily: "monospace", fontWeight: 900, background: tokens.paper }}
                      />
                    ))}
                  </Box>
                )}
              </Box>
            )}
          </Box>

          <Box sx={{ borderTop: `3px dashed ${tokens.tan}`, pt: 2, display: "grid", gap: 1.5 }}>
            <SummaryRow label="MRP" value={formatPrice(totals.mrp)} />
            <SummaryRow label="Product discount" value={`-${formatPrice(totals.productDiscount)}`} color={tokens.leaf} />
            <SummaryRow label="Coupon discount" value={`-${formatPrice(totals.couponDiscount)}`} />
            <SummaryRow label="Delivery" value={totals.delivery ? formatPrice(totals.delivery) : "FREE"} />

            <Box sx={{ borderTop: `3px dashed ${tokens.tan}`, pt: 2, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <Typography sx={{ fontWeight: 900, fontSize: "1.2rem" }}>Total</Typography>
              <Typography sx={{ fontWeight: 900, fontSize: "1.6rem", color: tokens.orangeDeep }}>{formatPrice(totals.total)}</Typography>
            </Box>
          </Box>

          {/* Place order */}
          <Button
            variant="contained"
            size="large"
            fullWidth
            disabled={processing || !validPayment || !validAddress}
            onClick={handlePayment}
            sx={{ mt: 3 }}
          >
            {processing ? "Processing..." : `Pay ${formatPrice(totals.total)}`}
          </Button>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 2, display: "flex", justifyContent: "center", gap: 0.75, alignItems: "center", fontWeight: 700 }}>
            <ShieldRounded fontSize="small" />
            Secure mock checkout
          </Typography>
        </PixelPanel>
      </Box>
    </Box>
  );
}
