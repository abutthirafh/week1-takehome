let isPinCorrect = true;
let bal = 50000;
let withdraw = 5000;
const dailyLimit = 20000;

if(!isPinCorrect){
    console.log("Wrong PIN");
}else if(withdraw % 1000 !== 0){
    console.log("Amount must be a multiple of N1,000");
}else if(withdraw >= dailyLimit){
    console.log("Daily limit is N20,000");
}else if(withdraw > bal){
    console.log("Insufficient fund");
}else{
    console.log("Take your cash");
}