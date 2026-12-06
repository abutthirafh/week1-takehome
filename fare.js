const distance = 8;
const isStudent = true;
const currentHour = 8;
let fare = 0;

if(distance < 10){
    fare = 500;
}else{
    fare = 800;
}

if(isStudent){
    fare = fare * 0.8;
}

if((currentHour >= 7 && currentHour <= 9) || (currentHour >= 16 && currentHour <= 19)){
    fare = fare + 100;
}

console.log(`Distance: ${distance}`);
console.log(`Student status: ${isStudent}`);
console.log(`Time: ${currentHour}`);
console.log(`------------\nTotal fare: ${fare}`);