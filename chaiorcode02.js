const promiseOne = new Promise(function(resolve){
    setTimeout(function(){
       console.log("Async task is completed");
        resolve()
    },2000)
    
})
promiseOne.then(function(){
    console.log("promise consumed");
    
})
//**********************************************************************************************************************************
const promiseTwo=new Promise(function(resolve){
    setTimeout(function(){
    resolve({username:"khushi",
             course:'b.tech'
    })
    },1000)
})
promiseTwo.then(function(user){
     //console.log(user)
})
//**********************************************************************************************************************************
const promiseThree=new Promise(function(resolve,reject){
   setTimeout(function(){
   let error=false
   if(!error){
    resolve({username:"khushi",course:"b.tech"})
   }else{
    reject("ERROR")
   }
   },1000)
})
promiseThree.then((user) =>{
   //console.log(user);
   return user.username
}).then((username)=>{
    //console.log(username);
}).catch(function(error){
    //console.log(error);
    
}).finally(()=>console.log("the promise is either resolve or rejaected"));
//**********************************************************************************************************************************
const promisefour=new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=false
        if(!error){
         resolve({username:"khushi",course:"b.tech"})
        }else{
         reject("ERROR")
        }
        },1000)
})
async function consumepromisefour(){
   try {
    const response=await promisefour
    //console.log(response);
   } catch (error) {
    //console.log(error);
    
   }
    
}
//consumepromisefour()
//********************************************************************************************************************************
function multiplyby5(num){
    this.num=num
    return num*5
}
multiplyby5.power=2
//console.log(multiplyby5(5));
//console.log(multiplyby5.power)
//console.log(multiplyby5.prototype); //this prototype contains method as well as properties of function.Multiplyby5 
                                    //also contains some property.so this empty object contains the refrence of this.num
                                    //we will get some functanility from prototype
                                   
//*************************************NEW KEYWORD**********************************************************************************
function createuser(username,price){
    this.username=username
    this.price=price
}
createuser.prototype.increment=function(){
    this.price++
}
createuser.prototype.show=function(){
    //console.log(`price is ${this.price}`);
    
}
const chai=new createuser("chai",24)
//chai.show()
//******************************************************prototype**********************************************************************


let myHeros=["thor","spiderman"]
let heroPower={
    thor:"hammer",
    spiderman:"sling",
    getSpiderPower: function(){
        console.log(`spidy power is ${this.spiderman}`);
     }}
    //the power of objects are accesible by objects and araaay and string also.
Object.prototype.hello=function(){
    //console.log("hello");
    
}
heroPower.hello()
myHeros.hello()
//the power of arrays are accesible by only araaay not by objects and string.
//array.prototype.hii=function(){
    //console.log("hii");
    

//heroPower.hii()
//Tasupport eill get the proprties of teachingsupport
//const TeachingSupport={
    //isavailable:false
//}
//const TASupport={
    //makeAssignments:"assignments"
//}
//Object.setPrototypeOf(TASupport,TeachingSupport)


let username="khushi    "
String.prototype.truelength=function(){
    //console.log(`True length is ${this.trim().length}`);
    
}
//username.truelength()
//*************************************CALL***************************************************************************
function setusername(username){
    this.username=username
}
function createuser(username,email,password){
    setusername.call(this,username)
    this.email=email
    this.password=password
}
let chaai=new createuser("chai","chai@gmail.com",1234)
//console.log(chaai);

//**********************************CLASSES********************************************************************************************
class user {
    constructor(username,email,password){
        this.username=username  
        this.email=email
        this.password=password
    }
    encryptPassword(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }
}
const x = new user("chai","chai@gmail.com",1234)
//console.log(x.encryptPassword());
//console.log(x.changeUsername());

//**********************************INHERITANCE************************************************************************************
class userr {
    constructor(username){
        this.username=username
    }
    logMe(){
        //console.log(`username is ${this.username}`);
        
    }
}
class Teacher extends userr{
    constructor(username,email,password,){
        super(username)
        this.email=email
        this.password=password
       
    }
    addcourse(){
        //console.log(`course is added by ${this.username}`);
        
    }
}
const chaaai=new Teacher("chai","chai@gmail.com",1234)
chaaai.addcourse()
chaaai.logMe()
const masalachai= new userr("masalachai")
masalachai.logMe()
//console.log(chaaai instanceof Teacher);
class employee{
    constructor(username){
        this.username=username
    }
    logMe(){
        //console.log(`username:${username}`);
        
    }
    static createId(){            //static keyword used to stop to acces a method or property
        return 123
    }
}
const khushi=new employee("username")
khushi.logMe()
//console.log(khushi.createId())
class emp extends employee{
    constructor(username,email){
        super(username)
        this.email=email
    }
}
    const iphone=new emp("iphone","@iphone")
    //console.log(iphone.createId())
    //**************************************BIND KEYWORD******************************************************************************

    class React{
        constructor(){
            this.library="react"
            this.server="https://localhost:300"
            document
            .querySelector("button")
            .addEventListener("click",this.handClick)
            BiquadFilterNode(this)
        }
        handClick(){
            console.log("buton clicked");
            console.log(this);
            
            
        }
    }
    //********************************************OBJECTS****************************************************************************
    const descripter = Object.getOwnPropertyDescriptor(Math,"PI")//here pi is the property
  // console.log(descripter);  //and by this we will get description of pi property


    const cchai={  //here cchai is our object and price is property so we can also get description of property of the object defined by us
        name : 'ginger chai',
        price: 234
    }
    const chai1 = Object.getOwnPropertyDescriptor(cchai,"price")
    //console.log(chai1);

    Object.defineProperty(cchai,'name',{
        writable:false,
        enumerable:false,
        orderchai: function(){
          //console.log("chai");
          
        }
    })
    console.log (Object.getOwnPropertyDescriptor(cchai,"name"))
     for(let[key,value] of Object.entries(cchai)){
        if(typeof value !='function'){
            //console.log(`${key} : ${value}`);
            
        }
     }

    // ***********************************GETTER AND SETTER*********************************************************************************
    class user1{
        constructor(email,password){
            this.email=email
            this.password=password
        }
        get password(){
            return this._password.toUpperCase()  //we are getting different value
        }
        set password(value){
            this._password=value //we are storing same value
        }
    }
    const tea1=new user1("@tea","abc")
    console.log(tea1.password);
    