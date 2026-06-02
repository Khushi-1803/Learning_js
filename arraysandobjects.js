
        //****************************************objects*************************************************************************
        const mysym=Symbol("key1")
        let employee={
            name:"harry",
            age:34,
            channel:"codewithharry",
             [mysym]:"value1"
        }
       // console.log(employee)
       // console.log(employee["name"])
        //console.log(employee.age)
        //console.log(employee[mysym])
        employee.name="rudy"
        //console.log(employee.name)
        employee.greeting=function(){
          //  console.log(`Hello ${this.name}`)
        }
        //console.log(employee.greeting())
       
        const googleuser=new Object
        googleuser.id="123xyz"
        googleuser.name="sammy"
        //console.log(googleuser)

        const worker={
          fullname:{
            workerfullname:{
              firstname:"khushi",
              lastname:"gaur"
            }
          }
        }
        // console.log(worker)
        //console.log(worker.fullname)
        //console.log(worker.workerfullname)
        //console.log(worker.fullname.workerfullname.firstname)
        const obj1={1:"a",2:"b",3:"c"}
        const obj2={4:"d",5:"e",6:"f"}
        const obj3=Object.assign(obj1,obj2)
        //console.log(obj3);
        const obj4={...obj1,...obj2}
        console.log(obj4);

        
        let employee1={
            name:"harry",
            age:34,
            channel:"codewithharry"
        }
        console.log(Object.keys(employee1));
        console.log(Object.entries(employee1));
        const {channel:ch}=employee1
        console.log(ch );
        


        //***********************************************************arrays************************************************************
        let names=[1,2,"harry",undefined];
        let a=[1,2,3]
        let b=[4,56,78]
       // console.log(name)
       // console.log(name[2]);
        // let names=new Array(12,12,13,12,"harry");
        names=names.sort();
       // console.log(names)
        names.push("laptop")
        //console.log(names)
        names.pop("laptop")
      //  console.log(names)
        employee.age
        //console.log(names.toString())
        ///console.log(names.join("-"))
        //console.log(names.shift())
        //console.log(names.unshift(5))
        //console.log(names.concat(a,b))
        let arr=[1,2,3,4,5,6,7,89]
        arr.unshift(90)
       // console.log(arr)
       // console.log(arr.includes(67))
        const newarr=arr.join()
       // console.log(arr)
        //console.log(newarr)
        n1=arr.slice(1,4)
        //console.log(n1);
        //console.log(arr)

        n2=arr.splice(1,4)
        //console.log(n2);
        //console.log(arr)
        let marvel_heros = ["superman","flash","batsman"]
        let dc_heros = ["shaktiman","nagraj"]
        p=marvel_heros.push(dc_heros)
        //console.log(p)
         q=marvel_heros.concat(dc_heros)
       //console.log(q)
        
       new_heros=[...marvel_heros,...dc_heros]
       //console.log(new_heros)
       g=[1,2,3,4,[5,67,[8,9,0,89]]]
       one=g.flat(Infinity)
       //console.log(one)
       //console.log(Array.from("khushi"))

       let x=200
       let y=300
       let z=300
      // console.log(Array.of(x,y,z))
    