
import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { getTotals } from "../redux/cartSlice.js";
import { products, coupons } from "../data/products.js";

describe("price rules", () => {
  it("charges ₹49 delivery when the subtotal is below ₹999", () => {
    const product = {
      ...products[3],
      price: 500,
      mrp: 500,
    };

    const totals = getTotals({
      items: [
        {
          ...product,
          quantity: 1,
        },
      ],
      appliedCoupon: null,
    });

    assert.equal(totals.delivery, 49);
  });

  it("offers free delivery when the subtotal reaches ₹999", () => {
    const product = {
      ...products[0],
      price: 999,
      mrp: 999,
    };

    const totals = getTotals({
      items: [
        {
          ...product,
          quantity: 1,
        },
      ],
      appliedCoupon: null,
    });

    assert.equal(totals.delivery, 0);
  });

  it("limits percentage coupon discounts to the maximum discount amount", () => {
    const product = {
      ...products[0],
      price: 5000,
      mrp: 5000,
    };

    const quickeeeCoupon = coupons.find(
      (coupon) => coupon.code === "QUICK15"
    );

    const totals = getTotals({
      items: [
        {
          ...product,
          quantity: 1,
        },
      ],
      appliedCoupon: quickeeeCoupon,
    });

    assert.equal(totals.couponDiscount, 300);
  });
});
