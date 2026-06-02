let userDetails = {
    name:"John",
    age:20,
    Designation:"Teacher"
    // printDetails:function(){
        // console.log(this);
    //     console.log(this.name);
        // console.log(this.age);
        // console.log("Hello");
//}
}
//userDetails.printDetails()
let printDetails = function(city,country){
     console.log(this.name+" ", city+" ", country);
}
 printDetails.call(userDetails,"delhi","india");
 printDetails.apply(userDetails,["delhi","india"]);

// console.log(userDetails.name);


// let userDetails2 = {
//     name:"Johny",
//     age:21,
//     Designation:"doctor",
//     printDetails2:function(){
//         console.log(this);
//         console.log(this.name);
//         console.log(this.age);
//         // console.log(Hello);

        
//     }
// }
// userDetails2.printDetails2()

let userDetails2 = {
        name:"Johny",
        age:21,
        Designation:"doctor",
}
// userDetails.printDetails.call(userDetails2,"delhi"); //we want to access to userDetails2 with this keyword...firstly the function access first object using this keyword now we want that same this keyword in fisrt function will acess second object
printDetails.call(userDetails2,"delhi","india"); 
printDetails.apply(userDetails2,["delhi","india"]);     
let newFun = printDetails.bind(userDetails,"Delhi","India")
newFun();