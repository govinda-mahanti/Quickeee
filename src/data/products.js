export const products = [
  {
    id: 1, brand: "LOGITECH", name: "G502 Hero Gaming Mouse",
    price: 3499, mrp: 4999, category: "Gaming Accessories",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
    variants: ["Black", "White"]
  },
  {
    id: 2, brand: "RAZER", name: "BlackShark V2 Headset",
    price: 6999, mrp: 8999, category: "Gaming Accessories",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600",
    variants: ["Black", "White"]
  },
  {
    id: 3, brand: "REDRAGON", name: "K552 Mechanical Keyboard",
    price: 2999, mrp: 3999, category: "Gaming Accessories",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600",
    variants: ["Red Switch", "Blue Switch"]
  },
  {
    id: 4, brand: "SONY", name: "DualSense Wireless Controller",
    price: 5499, mrp: 6499, category: "Controllers",
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600",
    variants: ["White", "Black"]
  },
  {
    id: 5, brand: "XBOX", name: "Wireless Gaming Controller",
    price: 4999, mrp: 5999, category: "Controllers",
    image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=600",
    variants: ["Black", "Blue", "White"]
  },
  {
    id: 6, brand: "ASUS", name: "ROG Gaming Laptop",
    price: 89999, mrp: 109999, category: "Gaming Hardware",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600",
    variants: ["16GB RAM", "32GB RAM"]
  },
  {
    id: 7, brand: "SAMSUNG", name: "Odyssey Gaming Monitor",
    price: 24999, mrp: 32999, category: "Gaming Hardware",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600",
    variants: ["24 Inch", "27 Inch"]
  },
  {
    id: 8, brand: "CORSAIR", name: "RGB Gaming Headset",
    price: 5999, mrp: 7999, category: "Gaming Accessories",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    variants: ["Black", "White"]
  },
  {
    id: 9, brand: "STEELSERIES", name: "QCK Gaming Mousepad",
    price: 999, mrp: 1499, category: "Gaming Accessories",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600",
    variants: ["Medium", "Large", "XL"]
  },
  {
    id: 10, brand: "LOGITECH", name: "G Pro Wireless Mouse",
    price: 7999, mrp: 9999, category: "Gaming Accessories",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600",
    variants: ["Black", "White"]
  },
  {
    id: 11, brand: "HYPERX", name: "Cloud II Gaming Headset",
    price: 6499, mrp: 8499, category: "Gaming Accessories",
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600",
    variants: ["Black", "Red"]
  },
  {
    id: 12, brand: "NINTENDO", name: "Switch Gaming Console",
    price: 24999, mrp: 29999, category: "Gaming Hardware",
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600",
    variants: ["Neon", "Grey"]
  }
];

export const coupons = [
  {
    code: "SAVE200",
    title: "Flat ₹200 OFF",
    description: "Get flat ₹200 off your purchase.",
    type: "flat",
    value: 200,
    minOrder: 999,
    expiry: "31 Dec 2026"
  },
  {
    code: "QUICK15",
    title: "15% OFF",
    description: "Get 15% off, maximum ₹300.",
    type: "percent",
    value: 15,
    maxDiscount: 300,
    minOrder: 1499,
    expiry: "31 Dec 2026"
  },
  {
    code: "FIRST100",
    title: "First Order Deal",
    description: "Flat ₹100 off your order.",
    type: "flat",
    value: 100,
    minOrder: 499,
    expiry: "31 Dec 2026"
  },
  {
    code: "MEGA500",
    title: "Mega Shopping Deal",
    description: "Flat ₹500 off your order.",
    type: "flat",
    value: 500,
    minOrder: 4999,
    expiry: "31 Dec 2026"
  },
  {
    code: "STYLE10",
    title: "Style Upgrade",
    description: "10% off up to ₹250.",
    type: "percent",
    value: 10,
    maxDiscount: 250,
    minOrder: 1999,
    expiry: "31 Dec 2026"
  }
];
