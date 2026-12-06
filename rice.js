const riceCost = 92000;
const discountRate = 0.10;
const vatRate = 0.075;

const disCountAmount = riceCost * discountRate;
const costAfterDiscount = riceCost - disCountAmount;
const vatAmount = costAfterDiscount + vatRate;
const totalCost = costAfterDiscount + vatAmount;

console.log(`Discount: N${disCountAmount}`);
console.log(`Price after discount: N${costAfterDiscount}`);
console.log(`VAT: N${vatAmount}`);
console.log(`The total price is: N${totalCost}`);