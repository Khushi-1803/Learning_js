//************************************************ENCAPSULATION**********************************************************************
//Encapsulation is concept of restricting direct access to data. By some custom method we can access the data.
class BankAccount{
    #balance = 0;

    deposit(amount){
        this.#balance+=amount;
        return this.#balance
    }
    getBalance(){
        return `${this.#balance}`
    }
}
let account = new BankAccount();
console.log(account.getBalance());
console.log(account.deposit(100));
console.log(account.deposit(300));

//****************************************************ABSTRACTION*********************************************************************

class CofeeMachine{
    start(){
        // call db
        //filter value
        return `starting the machine...`
    }

    brewcofee(){
        //complex calculation
        return`brewing cofee`
    }
    pressStartButton(){
        let msg1 = this.start()
        let msg2 = this.brewcofee()
        return `${msg1} + ${msg2}`
    }
}
let myMachine = new CofeeMachine();
console.log(myMachine.start());
console.log(myMachine.brewcofee());
console.log(myMachine.pressStartButton());

//***************************************************POLYMORPHISM*************************************************************
//The ability of something to have or to be displayed in more than one form...something that can take more than one form

class Bird{
    fly(){
        return `Flying....`
    }
}
class Penguin{
    fly(){
        return `penguins can't fly `
    }
}
let bird = new Bird();
let penguin = new Penguin();
console.log(bird.fly());
console.log(penguin.fly());

//******************************************STATIC METHOD****************************************************************
//Static is a special method that can only be called by class itself...Can't be called by anybody else 

class Calculator{
    static sum(a,b){
        return a+b;
    }
}
//let calc = new Calculator();
//console.log(calc.sum(2,3));

console.log(Calculator.sum(2,3));





