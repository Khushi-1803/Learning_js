//example1
 document.
 getElementById("changeTextButton")
 .addEventListener("click",function(){
    let para= document.getElementById("myParagraph");
    para.textContent="I have changed";
 })

//example2
 document.
 getElementById("highlightFirstCity")
 .addEventListener("click",function(){
    let hfc = document.getElementById("citiesList");
    hfc.firstElementChild.classList.add("heighlight")
 });

 //example3
 document
 .getElementById("changeOrder")
 .addEventListener("click",function(){
   let order = document.getElementById("cofeeType")
   order.textContent="Espresso"
   order.style.backgroundColor = "pink"
 })

 //example4
//  document
//  .getElementById("addNewItem")
//  .addEventListener("click",function(){
//    let list = document.createElement('li')
//    list.textContent="chocolate"
// document.getElementById("shopppingList").appendChild(list)
//  })

 //example5
document
.getElementById("removeLastTask")
.addEventListener("click",function(){
   let elemnt = document.getElementById("taskList")
   elemnt.lastElementChild.remove()

 })

 //example6
 document
 .getElementById("clickMe") 
  .addEventListener("click",function(){
//    alert("CHAI")
//  .addEventListener("mouseover",function(){
//       alert("CHAI")
 })

 //example7
document.getElementById("teaList").addEventListener("click",function(event){
   if(event.target && event.target.matches(".teaItem")){
      alert("you selected:"+ event.target.textContent)
   }
 })

