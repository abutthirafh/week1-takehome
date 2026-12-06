const breadPrice = 1200;
const milkPrice = 850;
const eggPrice = 2500;

const subtotal = breadPrice + milkPrice + eggPrice;

const vatRate = 0.075;
const vatAmount = subtotal * vatRate;
const total = subtotal + vatAmount;

console.log(`Subtotal is N${subtotal}`);
console.log(`VAT (7.5%) is N${vatAmount}`);
console.log(`The total is N${total}`);