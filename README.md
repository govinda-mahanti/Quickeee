# Quickeee — E-commerce Shopping App

Quickeee is a responsive e-commerce frontend built with React, Vite, Tailwind CSS v4 and Redux Toolkit. It provides product browsing, shopping cart management, coupon discounts and a smooth checkout experience.

## Features
- Product search, filtering and sorting.
- Product variants and quantity management.
- Cart persistence using localStorage.
- Coupon validation and discount calculations.
- Shared pricing logic for cart and checkout.
- Free delivery on orders above ₹999.
- Address management and validation.
- UPI, card, net banking and COD payment options.
- Card validation and basic brand recognition.
- Order confirmation saved across refreshes.

## Tech Stack
- React 19 + Vite
- Redux Toolkit + React Redux
- React Router
- Tailwind CSS v4
- Vitest

## AI Tools & Development Workflow
AI tools were used during development to improve productivity and support implementation.

- **Claude:** Used to implement UI components, application functionality and frontend logic.
- **ChatGPT:** Used to generate UI ideas, explore implementation approaches, research technical documentation and understand best practices.

All generated suggestions and code were reviewed and adapted to the project requirements.

## Getting Started
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Available Scripts
```bash
npm run lint
npm run test
npm run test:coverage
npm run build
```

## Implementation
Cart and checkout share centralized pricing calculations through Redux Toolkit. Cart updates automatically revalidate coupons, while checkout handles address validation and mock order creation.

Payments are simulated locally. No payment details are sent to a payment gateway. Sensitive payment fields are never stored in localStorage.#
