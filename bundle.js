const bundle5GB_price = 2500;
const bundle5GB_size = 5;

const bundle10GB_price = 4000;
const bundle10GB_size = 10;

const costPerGB_5 = bundle5GB_price / bundle5GB_size;
const costPerGB_10 = bundle10GB_price / bundle10GB_size;

console.log(`The 5GB bundle cost N${costPerGB_5} per GB.`);
console.log(`The 10GB bundle cost N${costPerGB_10} per GB.`);
console.log("-------------------------");

if(costPerGB_5 < costPerGB_10){
    console.log("The 5GB bundle is cheaper per GB.");
}else if(costPerGB_10 < costPerGB_5){
    console.log("The 10GB bundle is cheaper per GB.");
}else{
    console.log("Both bundles cost the same per GB.");
}