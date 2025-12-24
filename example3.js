// import { subtotal, applyDiscount, formatCurrency } from "./price";
import { subtotal, applyDiscount, formatCurrency } from "./price.js";

const items = [
    { price: 100, qty: 2 },
    { price: 50, qty: 1 },
];
const sum = subtotal(items);
const discounted = applyDiscount(sum, 10);
console.log(formatCurrency(discounted));