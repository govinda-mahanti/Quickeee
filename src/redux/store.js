import { configureStore } from "@reduxjs/toolkit";

import cartReducer, { STORAGE_KEY } from "./cartSlice";

// Configure the Redux store.
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// Save cart data to localStorage whenever the Redux state changes.
store.subscribe(() => {
  try {
    const {
      items,
      appliedCoupon,
      address,
      paymentMethod,
      order,
    } = store.getState().cart;

    const cartData = {
      items,
      appliedCoupon,
      address,
      paymentMethod,
      order,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(cartData)
    );
  } catch (error) {
    console.error("Unable to persist cart state", error);
  }
});
