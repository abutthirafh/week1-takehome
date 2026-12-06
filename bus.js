const distance = 12;
let passengerAge = 65;
let fare;

if(distance < 10){
    fare = 500;
}else{
    fare = 800;
}

if(distance < 12 || passengerAge >= 60){
    fare = fare / 2;
}

console.log(`Distance: ${distance}km | Age: ${passengerAge}`);
console.log(`Total fare: N${fare}`);