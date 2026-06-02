let car={
    make: "Toyota",
    model:"camry",
    year:2020,
    start: function(){
        return `${this.make} car got started in ${this.year}`
    }
};
console.log(car.start());
console.log(car.make);

  

function Person(name,age){
    this.name=name;
    this.age=age;
}
// let john = new Person("john",20);
// console.log(john.name);
Person("john",20);
console.log(Person());


//*****************************************************INHERITANCE****************************************************************
class vehicle {
    constructor(make,model){
        this.make = make;
        this.model=model;
    }
    start(){
        return `${this.model} is a car from ${this.make}`
    }
}
class Car extends vehicle{
    derive(){
        return `${this.make} : This is inhertance example`
    }
}
let myCar = new Car("Toyota","Corolla");
console.log(myCar.start());
console.log(myCar.derive());
let mycar1 = new vehicle("jj","kk")
console.log(mycar1.start());


