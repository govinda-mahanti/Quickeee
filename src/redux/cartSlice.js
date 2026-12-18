import { createSlice } from "@reduxjs/toolkit";
import { coupons } from "../data/products.js";

export const STORAGE_KEY = "quickeee-cart";

const defaultAddress = {
  name: "",
  phone: "",
  address: "",
  pincode: "",
};

function readSavedState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

const savedState = typeof localStorage === "undefined" ? {} : readSavedState();

const initialState = {
  items: Array.isArray(savedState.items) ? savedState.items : [],
  appliedCoupon: savedState.appliedCoupon || null,
  address: savedState.address || defaultAddress,
  paymentMethod: savedState.paymentMethod || "UPI",
  order: savedState.order || null,
};

function couponIsValid(coupon, subtotal, today = new Date()) {
  if (!coupon || subtotal < Number(coupon.minOrder || 0)) {
    return false;
  }

  if (!coupon.expiry) {
    return true;
  }

  const expiryDate = new Date(`${coupon.expiry} 23:59:59`);

  return !Number.isNaN(expiryDate.getTime()) && expiryDate >= today;
}

function subtotalOf(items) {
  return items.reduce((total, item) => {
    const price = Number(item.price || 0);
    const quantity = Number(item.quantity || 0);

    return total + price * quantity;
  }, 0);
}

function keepValidCoupon(state) {
  if (
    state.appliedCoupon &&
    !couponIsValid(state.appliedCoupon, subtotalOf(state.items))
  ) {
    state.appliedCoupon = null;
  }
}

if (
  initialState.appliedCoupon &&
  !couponIsValid(initialState.appliedCoupon, subtotalOf(initialState.items))
) {
  initialState.appliedCoupon = null;
}

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart(state, action) {
      const { product, variant } = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === product.id && item.variant === variant,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          brand: product.brand,
          name: product.name,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          variants: product.variants,
          category: product.category,
          variant,
          quantity: 1,
        });
      }

      keepValidCoupon(state);
    },

    updateQuantity(state, action) {
      const { id, variant, quantity } = action.payload;

      const cartItem = state.items.find(
        (item) => item.id === id && item.variant === variant,
      );

      if (cartItem) {
        cartItem.quantity = Math.max(1, Math.floor(Number(quantity) || 1));
      }

      keepValidCoupon(state);
    },

    removeFromCart(state, action) {
      const { id, variant } = action.payload;

      state.items = state.items.filter(
        (item) => !(item.id === id && item.variant === variant),
      );

      keepValidCoupon(state);
    },

    updateVariant(state, action) {
      const { id, oldVariant, newVariant } = action.payload;

      const cartItem = state.items.find(
        (item) => item.id === id && item.variant === oldVariant,
      );

      if (!cartItem) {
        return;
      }

      const duplicateItem = state.items.find(
        (item) => item.id === id && item.variant === newVariant,
      );

      if (duplicateItem && duplicateItem !== cartItem) {
        duplicateItem.quantity += cartItem.quantity;

        state.items = state.items.filter((item) => item !== cartItem);
      } else {
        cartItem.variant = newVariant;
      }

      keepValidCoupon(state);
    },

    applyCoupon(state, action) {
      const selectedCoupon = coupons.find(
        (coupon) => coupon.code === action.payload?.code,
      );

      if (
        selectedCoupon &&
        couponIsValid(selectedCoupon, subtotalOf(state.items))
      ) {
        state.appliedCoupon = selectedCoupon;
      }
    },

    // Remove the currently applied coupon.
    removeCoupon(state) {
      state.appliedCoupon = null;
    },

    // Save the customer's delivery address.
    setAddress(state, action) {
      state.address = action.payload;
    },

    // Save the selected payment method.
    setPaymentMethod(state, action) {
      state.paymentMethod = action.payload;
    },

    // Save the order and clear the purchased cart items.
    placeOrder(state, action) {
      state.order = action.payload;
      state.items = [];
      state.appliedCoupon = null;
    },

    // Empty the cart and remove any applied coupon.
    clearCart(state) {
      state.items = [];
      state.appliedCoupon = null;
    },

    // Clear the completed order.
    clearOrder(state) {
      state.order = null;
    },
  },
});

// Export Redux actions.
export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  updateVariant,
  applyCoupon,
  removeCoupon,
  setAddress,
  setPaymentMethod,
  placeOrder,
  clearCart,
  clearOrder,
} = cartSlice.actions;

export { couponIsValid };

export default cartSlice.reducer;

export const getTotals = (rootState) => {
  const cart = rootState.cart || rootState;
  const items = cart.items || [];

  const subtotal = subtotalOf(items);

  const mrp = items.reduce((total, item) => {
    const originalPrice = Number(item.mrp || item.price || 0);
    const quantity = Number(item.quantity || 0);

    return total + originalPrice * quantity;
  }, 0);

  const productDiscount = Math.max(0, mrp - subtotal);

  const coupon = couponIsValid(cart.appliedCoupon, subtotal)
    ? cart.appliedCoupon
    : null;

  let couponDiscount = 0;

  if (coupon) {
    couponDiscount =
      coupon.type === "flat"
        ? Number(coupon.value)
        : (subtotal * Number(coupon.value)) / 100;

    if (coupon.maxDiscount) {
      couponDiscount = Math.min(couponDiscount, Number(coupon.maxDiscount));
    }

    couponDiscount = Math.min(couponDiscount, subtotal);
  }

  const delivery = subtotal >= 999 ? 0 : 49;

  const total = Math.max(0, subtotal - couponDiscount + delivery);

  const savings = productDiscount + couponDiscount;

  return {
    mrp,
    subtotal,
    productDiscount,
    couponDiscount,
    delivery,
    total,
    savings,
    amountToFreeDelivery: Math.max(0, 999 - subtotal),
  };
};
