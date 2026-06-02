function makeTea(typeOfTea){
    return `making ${typeOfTea}`;
}
let teaOrder=makeTea("green tea")
console.log(teaOrder);



function orderTea(teaType){
    function confirmOrder(){
        return `Order confirmed for chai`
    }
    return confirmOrder()
}
console.log(orderTea("chai"));



let calculateTotal = (price,qty) => {
                return price*qty
}
console.log(calculateTotal(2,3));




function createTeaMaker(){
    return function(teaType){
        return `making ${teaType}`
    }
}
let TeaMaker =  createTeaMaker()
console.log(TeaMaker("chai"));
