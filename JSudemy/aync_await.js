// function fetchUserData(){
//     return new Promise((resolve,reject) => {
//         setTimeout(() =>{
//             resolve({name:"chaicode",url:"https://cahicode.code"});
//         },3000);
//     });
// }

// async function getUserData() {
//     try{
//         console.log("Fetching user Data...");
//         const userData = await fetchUserData();
//         console.log("user data fetched sucessfully");
        
//         console.log("user data:", userData);
//         }catch(error){
//             console.log("Error!!!",error);
//         }
//     }
// getUserData();





function fetchPostData(){
    return new Promise((resolve)=>{
         setTimeout(()=>{
            resolve("Post data fetchse")
         },2000)
    })
}

function fetchCommentData(){
    return new Promise((resolve)=>{
         setTimeout(()=>{
            resolve("comment data fetchse")
         },3000)
    })
}

async function getBlogData() {
    try{
        console.log("Fetchng blog data");
        const [postData,commentData] = await Promise.all([fetchPostData(),fetchCommentData()]);
       console.log(postData);
        console.log(commentData);
        console.log("fetch complete");
} catch(error){
    console.log("erreor fetching data!!!");
   }
}
getBlogData();