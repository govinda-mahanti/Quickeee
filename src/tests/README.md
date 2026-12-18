Automated unit tests are in this folder. Run `npm test` for the suite or `npm run test:coverage` for coverage output. Tests focus on cart reducers and shared pricing calculations.


S C:\Users\govin\Favorites\Downloads\Quickeee-fixed\Quickeee> npm run test:coverage

> quickeee@0.0.0 test:coverage
> node --experimental-test-coverage --test

▶ cartSlice
  ✔ adds a product and increments the quantity of the same variant (3.727ms)
  ✔ keeps different product variants as separate cart items (0.2555ms)
  ✔ does not allow the product quantity to go below one (0.2925ms)
  ✔ removes only the selected product variant from the cart (0.5753ms)
  ✔ applies a coupon when the order meets its requirements (0.967ms)
  ✔ does not apply a coupon when the order is below its minimum value (0.2858ms)
  ✔ calculates MRP, discounts, delivery charges, and total amount (0.2941ms)
  ✔ removes the applied coupon when the cart falls below its minimum order value (0.4409ms)
  ✔ rejects an expired coupon (0.1414ms)
  ✔ stores the order and clears the cart after checkout (0.1907ms)
✔ cartSlice (8.5219ms)
▶ price rules
  ✔ charges ₹49 delivery when the subtotal is below ₹999 (1.0354ms)
  ✔ offers free delivery when the subtotal reaches ₹999 (0.1373ms)
  ✔ limits percentage coupon discounts to the maximum discount amount (0.8693ms)
✔ price rules (3.1576ms)
ℹ tests 13
ℹ suites 2
ℹ pass 13
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 152.1323
ℹ start of coverage report
ℹ --------------------------------------------------------------------------------------------------------------
ℹ file                  | line % | branch % | funcs % | uncovered lines
ℹ --------------------------------------------------------------------------------------------------------------
ℹ src                   |        |          |         | 
ℹ  data                 |        |          |         | 
ℹ   products.js         | 100.00 |   100.00 |  100.00 | 
ℹ  redux                |        |          |         | 
ℹ   cartSlice.js        |  84.92 |    72.73 |   68.18 | 14-20 41-42 75-78 80-81 149-173 192 197 202 214-215 220
ℹ  tests                |        |          |         | 
ℹ   cartSlice.test.js   | 100.00 |   100.00 |  100.00 | 
ℹ   totals.test.js      | 100.00 |   100.00 |  100.00 | 
ℹ --------------------------------------------------------------------------------------------------------------
ℹ all files             |  93.65 |    80.95 |   81.58 | 
ℹ --------------------------------------------------------------------------------------------------------------
ℹ end of coverage report