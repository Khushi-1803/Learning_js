let c = 1;
let sum = 0;
while(c<=5){
    sum = sum + c;
    c = c + 1
}
console.log(sum);

 
let countdown = []
i=5;
while(i>=1){
    countdown.push(i)
    i-=1
}
console.log(countdown);


// let teacollection = []
// do{
//     tea = prompt("enter your favourite tea");
//     if(tea != "stop"){
//         teacollection.push(tea)
//     }
    
// }
// while(tea != "stop")
// console.log(teacollection);


let j=1;
let sum1 = 0;
do {
    sum1+=j
    j+=1
} while (j<=3);
console.log(sum1);


let multinumbers = []
let numbers = [2,4,6]
for(i=0;i<numbers.length;i++){
    k=numbers[i]*2
    multinumbers.push(k)
}
console.log(multinumbers);


let cities = ["new york", "tokyo","london"]
cityListt=[]
for(i=0;i<cities.length;i++){
    const mycity = cities[i]
    cityList = cityListt.push(mycity)
}
console.log(cityListt);







