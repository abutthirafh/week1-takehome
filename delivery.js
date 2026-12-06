const orderAmount = 25000;
const distance = 2;

if(orderAmount >= 20000 || distance < 3){
    console.log("Free delivery");
}else{
    console.log("Delivery fee: N1500");
}