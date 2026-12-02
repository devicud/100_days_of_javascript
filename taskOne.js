const prompt = require("prompt-sync")();
let counter = 0;
let array = [];
let secondArray = [];
sum = 0; 
while (true){
number = prompt("Enter number for index('Done' to end): ");
newNumber = Number(number);

if(!Number.isNaN(newNumber) && number != " " && newNumber >= 0){
   array [counter] = newNumber;
   counter+=1
}


else if (number.toLowerCase() === "done" ){break;}
else if (Number.isNaN(newNumber) || number == " " || newNumber < 0){
    console.log("Invalid input");
    continue;
}
}

for (let index = 0; index< array.length; index++){
	secondArray[index] = array[index] * 2;
	sum+=secondArray[index];
}
console.log (secondArray);
mean = sum/counter;
console.log ("The mean is " + mean);
let arraySorted = [];
let largest = 0;
let indexLargest;
for(let times = 0;times<array.length;times++){
    for(let index = 0;index<array.length;index++){

     if(secondArray[index]>largest){
        largest = secondArray[index];
        indexLargest = index;
        }
    }
    secondArray[indexLargest] = 0;
    arraySorted[times] = largest;
    largest = 0;
}
console.log(arraySorted)
console.log(counter)
if (counter % 2 != 0){
median = arraySorted[Math.floor(counter/2)];
}
else {
    medianDivisor = ((arraySorted[counter/2]) + (arraySorted[counter/2+1])) / 2;
    median = medianDivisor;
}

console.log("The Median is "+ median);
