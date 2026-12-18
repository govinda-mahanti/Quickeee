
import { describe, it } from "node:test";
import assert from "node:assert/strict";

import reducer, {
  addToCart,
  updateQuantity,
  removeFromCart,
  applyCoupon,
  getTotals,
  placeOrder,
  couponIsValid,
} from "../redux/cartSlice.js";

import { products, coupons } from "../data/products.js";

// Use the first available product for cart tests.
const product = products[0];

// Default cart state for test cases.
const initialState = {
  items: [],
  appliedCoupon: null,
  address: {},
  paymentMethod: "UPI",
  order: null,
};

describe("cartSlice", () => {
  it("adds a product and increments the quantity of the same variant", () => {
    let state = reducer(
      initialState,
      addToCart({ product, variant: "UK 8" })
    );

    state = reducer(
      state,
      addToCart({ product, variant: "UK 8" })
    );

    assert.equal(state.items[0].quantity, 2);
  });

  it("keeps different product variants as separate cart items", () => {
    let state = reducer(
      initialState,
      addToCart({ product, variant: "UK 8" })
    );

    state = reducer(
      state,
      addToCart({ product, variant: "UK 9" })
    );

    assert.equal(state.items.length, 2);
  });

  it("does not allow the product quantity to go below one", () => {
    let state = reducer(
      initialState,
      addToCart({ product, variant: "UK 8" })
    );

    state = reducer(
      state,
      updateQuantity({
        id: product.id,
        variant: "UK 8",
        quantity: 0,
      })
    );

    assert.equal(state.items[0].quantity, 1);
  });

  it("removes only the selected product variant from the cart", () => {
    let state = reducer(
      initialState,
      addToCart({ product, variant: "UK 8" })
    );

    state = reducer(
      state,
      addToCart({ product, variant: "UK 9" })
    );

    state = reducer(
      state,
      removeFromCart({
        id: product.id,
        variant: "UK 8",
      })
    );

    assert.equal(state.items.length, 1);
    assert.equal(state.items[0].variant, "UK 9");
  });

  it("applies a coupon when the order meets its requirements", () => {
    let state = reducer(
      initialState,
      addToCart({ product, variant: "UK 8" })
    );

    state = reducer(state, applyCoupon(coupons[0]));

    assert.equal(state.appliedCoupon.code, "SAVE200");
  });

  it("does not apply a coupon when the order is below its minimum value", () => {
    const lowPriceProduct = {
      ...product,
      price: 100,
      mrp: 100,
    };

    let state = reducer(
      initialState,
      addToCart({
        product: lowPriceProduct,
        variant: "UK 8",
      })
    );

    state = reducer(state, applyCoupon(coupons[0]));

    assert.equal(state.appliedCoupon, null);
  });

  it("calculates MRP, discounts, delivery charges, and total amount", () => {
    const state = {
      ...initialState,
      items: [
        {
          ...product,
          quantity: 1,
        },
      ],
    };

    const totals = getTotals(state);

    assert.equal(totals.mrp, product.mrp);
    assert.equal(totals.subtotal, product.price);
    assert.equal(totals.delivery, 0);
    assert.equal(totals.total, product.price);
  });

  it("removes the applied coupon when the cart falls below its minimum order value", () => {
    const affordableProduct = {
      ...product,
      price: 600,
      mrp: 600,
    };

    let state = reducer(
      initialState,
      addToCart({
        product: affordableProduct,
        variant: "UK 8",
      })
    );

    state = reducer(
      state,
      addToCart({
        product: affordableProduct,
        variant: "UK 8",
      })
    );

    state = reducer(state, applyCoupon(coupons[0]));

    state = reducer(
      state,
      updateQuantity({
        id: product.id,
        variant: "UK 8",
        quantity: 1,
      })
    );

    assert.equal(state.appliedCoupon, null);
  });

  it("rejects an expired coupon", () => {
    const expiredCoupon = {
      ...coupons[0],
      expiry: "01 Jan 2020",
    };

    const isValid = couponIsValid(
      expiredCoupon,
      2000,
      new Date("2026-12-18T12:00:00")
    );

    assert.equal(isValid, false);
  });

  it("stores the order and clears the cart after checkout", () => {
    const stateWithItems = {
      ...initialState,
      items: [
        {
          ...product,
          quantity: 1,
        },
      ],
    };

    const state = reducer(
      stateWithItems,
      placeOrder({
        id: "QK123",
        amount: 1,
      })
    );

    assert.equal(state.order.id, "QK123");
    assert.equal(state.items.length, 0);
  });
});
