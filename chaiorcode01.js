
        let myyoutubechannel="khushi01"
        let youtubechannel=myyoutubechannel
        youtubechannel="khushi02"
        //console.log(myyoutubechannel)
        //console.log(youtubechannel)

        let user01={
            email:"khishi.com",
            mobile:"45567890"
        }
        let user02=user01
        user02.email="khushi.com"
        //console.log(user01)
        //console.log(user02)
      
       //numbers ********************************************************************************************************
       //const score=400 
        //console.log(score)
        const balance=new Number(100)
        //console.log(balance)
        //console.log(balance.toString().length)
        //console.log(score.toString().length)
        //console.log(typeof score)
        //console.log(typeof balance)
        const otherNumber=123.45678
        //console.log(otherNumber.toPrecision(3));
        const n=100000
        //console.log(n.toLocaleString("en-IN"))
         //console.log(n.toExponential())
        //MATHS ********************************************************************************************************
        //console.log(Math.abs(-4))
        //console.log(Math.round(4.3))
        //console.log(Math.min(34,78,900,78))
        //console.log(Math.random())
        //console.log((Math.random()*10)+1)


        const min=10
        const max=20
        //console.log(Math.floor(Math.random()*(max-min+1))+min)
        //*************************************DATE AND TIME*********************************************************************
        let myDate=new Date()
       ///console.log(myDate)
       ///console.log(myDate.toString())
       //console.log(myDate.toDateString())
       //console.log(myDate.toLocaleDateString())

        let yDate=new Date(2024,7,30)
       //console.log(yDate.toLocaleDateString())
        let d=new Date("2024-08-30")
       //console.log(d)
        //*****************************TIME***************************************************************************************
        let myTimeStamp=Date.now()
       //console.log(myTimeStamp)//miliseconds from januarary 1970 till now
       //console.log(Math.floor(Date.now()/1000))//seconds from januarary 1970 till now
        let t=new Date
       //console.log(t.getDay())
       //console.log(t.toLocaleString("default",{weekday:"long"}))
        //*******************************************************************IFFE*******************************************************
        //(function chai(){
           //console.log(`hello`);
       // })();

       //*************************************************FOR LOOP WITH BREAK AND CONTINUE**********************************************
       for(let i=0;i<=10;i++){
        const ele=i;
        if(ele==5){
           //console.log("here is elememt 5");
            
        }
        //console.log(ele);
        }
        for (let i = 0; i < 10; i++) {
            //console.log(`outer loop value: ${i}`);
            
            for (let x = 0; x < 10; x++) {
               // console.log(`innerloop value: ${x} and outer value:${i}`); 
               // console.log(i+ "*"+ x  +"=" + i*x );
                }
            }
            let array=["batsman","superman"]
            for (let index = 0; index < array.length; index++) {
                const element = array[index];
               // console.log(element);
                
                
            }

            for (let i = 0; i < 10; i++) {
                if(i==5){
                   // console.log("detected");
                    break
                    
                }
              // console.log(i);
               
                
            }
           // *********************************************************FOR OF LOOP****************************************************
           let arr=[1,2,3,44,5]
           for (const e of arr) {
           // console.log(e);
            
           }
           let greetings="hello world"
           for (const greet of greetings) {
          //  console.log(greet)
           }

          //***********************************************************MAPS ***********************************************************
          const map = new Map()
          map.set("IN:","india")
          map.set("USA:","united state of amarica")
          //console.log(map)
         for (const [key,value] of map) {
           // console.log(key, ":",value);
            
         }
         //*****************************************************FOR IN LOOPS******************************************************* 
         //for in loops userd for iteration of objects.We can't use "for of"  on obects for iteration but for in loops
         //also can iterate arrays like "for of" 

         const object={
            js:"javascript",
            cpp:"c++",
            rb:"ruby"
         }
         for (const key in object) {
           //console.log(object[key]);
           
         }

        const programming=["js","rb","py","java"]
         for (const key in programming) {
            //console.log(programming[key]);
         }

         //****************************************FOR EACH LOOP*******************************************************************
         const coding=["python","ruby","js"]
         coding.forEach(function (val){
           //console.log(val);
            
         })

         function print(item){
            //console.log(item);
            
         }
         //coding.forEach(print)

         const coding1=["python","ruby","js"]
         const values=coding1.forEach((item)=>{
            //console.log(item);
         })
         //console.log(values);
         //*******************************************************FILTER******************************************************************

         const num=[1,2,3,4,5,6,7,8,9]
         const numb = num.filter((value) => value>4)
         //console.log(numb);

         const num1=[1,2,3,4,5,6,7,8,9]
         const numb1 = num1.filter((i) =>{                //here scope is open so we use return
            return i>5
         })
        // console.log(numb1);
      
        const mynums= [1,2,3,4,5,6,7,8,9]
        const newnum=mynums.map((i) => i+10)
        //console.log(newnum);

        const mynums1= [1,2,3,4,5,6,7,8,9]
        const newnum1=mynums1
        .map((i) => i+10)   
        .map((i) => i*10) //this i contains the value of upper i means(i+10)
        .filter((i) => i>150)
       // console.log(newnum1);

       //*******************************************************REDUCE******************************************************************
       const mynums2= [1,2,3,4,5,6,7,8,9]
      const total = mynums2.reduce(function(acc,cvs){
         return acc+cvs
      },0)
      console.log(total);
         
