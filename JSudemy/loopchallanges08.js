let tea = ["green tea", "black tea", "chai", "oolong tea"]
selectedTeas = []
for(i=0;i<tea.length;i++){
    if(tea[i] == "chai"){
        break;
}
const TTeas = tea[i]
selectedTeas.push(TTeas)
}



console.log(selectedTeas);
console.log(tea);

cities = ["london", "new york", "paris","berlin"]
visitedcities = []
for(i=0;i<cities.length;i++){
    if(cities[i] == "paris"){
        continue;
    }
const mycity = cities[i]
visitedcities.push(mycity)
}
console.log(visitedcities);



array1 = [1,2,3,4,5]
smallnumbers = []
for (const i of array1) {
   if(i===4){
    break;
   }
   smallnumbers.push(i)
}
console.log(smallnumbers);


let teas = ["green tea", "black tea", "chai", "oolong tea"]
let prefferedTea=[]
for (const tea of teas) {
    if(tea==="chai"){
        continue;
    }
    prefferedTea.push(tea)
}
console.log(prefferedTea);



let citiesPopulation = {
    london: 8890000,
    NewYork: 840000,
    Paris: 220000,
    berlin:  350000
}
let cityPopulation={}
for (const city in citiesPopulation) {
    if(city == "berlin"){
        break;
    }
    cityPopulation[city] = citiesPopulation[city]
}
console.log(cityPopulation);
