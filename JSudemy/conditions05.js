//checking if a number is greater than other number:

let num1 = 3;
let num2 = 9;
if(num1>num2){
    console.log(`${num1} is greater than ${num2}`);
    }
else{
    console.log(`${num2} is greater than ${num1}`);
}

//checking if a strring is equal to another string:

let username = "john"
let anotherusername = "johny"
if(username == anotherusername){
    console.log("The strings are same");
}
else{
    console.log("NOPE, The strings are not same");
}

//checking if a variable is a number or not:

let num = 18;
type = typeof num;
console.log(type);

if(type === 'number' ){
    console.log(`${num} is a number`);
}
else{
    console.log(`NOPE, ${num} is not a number`);
}

//checking if a boolean value is true or false

let isTeaReady = false;
if(isTeaReady){
    console.log("Tea is ready");
}
else{
    console.log("Tea is not ready");
}

//checking if an array is empty or not

let items = [];
if(items.length == 0){
    console.log('array is empty');
    
}
else{
    console.log('array is not empty');
}