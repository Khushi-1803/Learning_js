function fetchData(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            let sucess = false;
            if(sucess){
                resolve("Data fetched sucessfully");
             }else{
                reject("Error!!!")
             }
        },3000)
    });
}
fetchData()
    .then((data) =>{
        console.log(data)
        return `Promise`
    })
    .then((value) => {
        console.log(value)
    })
    .catch((error) => console.log(error))
