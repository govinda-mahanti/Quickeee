// Format amounts in Indian Rupees, e.g. 7499 -> "₹7,499".
export const formatPrice = (price) => `₹${Number(price).toLocaleString("en-IN")}`;

// Name of the window event used to launch the "fly to bag" animation.
export const FLY_EVENT = "quickeee:fly-to-bag";
