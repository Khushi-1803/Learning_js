/* 1. Declare an array named 'teaflavors' that contains the strings 'greentea', 'black tea', 'oolong tea'.
 Access the first element is the array and store it in a variable named 'firstTea'.*/

let teaflavors = ["greeentea", "black tea", "oolong tea" ]
const firstTea = teaflavors[0]
console.log(firstTea);

/* 2. You have an array named 'teaTypes' containing 'herbal tea', 'white tea', and 'masala tea'.
Change the second element of the array to 'jasmineTea'.*/

let teaTypes = ['herbal tea', 'white tea', 'masala tea']
teaTypes[1] = "jasmine tea"
console.log(teaTypes);

/*3. Declare an array named 'citiesVisited' containing 'Mumbai' and 'Sudney'
Add 'Berlin' to the array */

let citiesVisited = ['Mumbai', 'Sudney'];
citiesVisited.push("Berlin")
console.log(citiesVisited);

/*4. you have an array anmed 'teaOrders' with 'chai', 'iced tea', 'matcha' and 'earl gray'
Remove the last element from the array*/

let teaOrders = ['chai', 'iced tea', 'matcha', 'earl gray'];
teaOrders.pop()
console.log(teaOrders);


/*5. you have an array named 'popularTeas' containing 'green tea', 'oolong tea' and 'chai'.
Create a soft copy of this array named 'softcopiesTea */

let popularTeas = ['green tea', 'oolong tea', 'chai']
let softcopiesTea = popularTeas;
console.log(softcopiesTea);
popularTeas.pop()
console.log(popularTeas);
console.log(softcopiesTea);

/*6. you have an array named 'popularTeas' containing 'green tea', 'oolong tea' and 'chai'.
Create a hard copy of this array named 'softcopiesTea */

let popularTeas1 = ['green tea', 'oolong tea', 'chai']
let softcopiesTea1 = [...popularTeas1];
console.log(softcopiesTea1);
popularTeas1.pop()
console.log(popularTeas1);
console.log(softcopiesTea1);

/*7. You have two arrays: "europiansCities" containing "paris", "rome" and "asianCities" containing "Tokyo", Bangkok
merge these two aaray into new array named "worldcities"*/

let europiansCities = ["paris", "rome"]
let asianCities = ["Tokyo", "Bangkok"]
let worldCities = europiansCities.concat(asianCities)
console.log(worldCities);

/*8. you have an array named 'popularTeas2' containing 'green tea', 'oolong tea' and 'chai'.
Find the length of the array and store it in a variable name "menuLength"*/


let popularTeas2 = ['green tea', 'oolong tea', 'chai']
let menuLength = popularTeas2.length
console.log(menuLength);

/* You have an array named "cityBucketList" containg "kyoto", "london", "cape town" and "vancouver"
Check if "london" is in the array and store the result in "IsLondonList"*/

let cityBucketList = ["kyoto", "london", "cape town", "vancouver"]
IsLondonList = cityBucketList.includes("london")
console.log(IsLondonList);







