let creditBal = 2000;
const dataCost = 500;
const callPerMin = 15;
const totalCall = callPerMin * 20;

let totalBal = creditBal - (dataCost + totalCall);

console.log(`the calls cost: N${totalCall}. Your total balance is: N${totalBal}`);
