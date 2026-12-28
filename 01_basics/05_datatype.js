// main two types : 1) preemitive 
//                  2) non preemitive (reference)

// 1) preemitive: string, number, boolean, null, symbol, BigInt
// 2) non-preemitive: array, objects, functions

const name = "shivraj";
const id =1;
const sym = symbol(1,2,3);
console.log(typeof(name));
console.log(typeof(id));
console.log(typeof(sym));

const names = ["shivraj", "Niranjan", "Sharad", "suhas"];

let studnets = [
    {name: " shivraj", age: 21},
    {name: "Niranjen", age: 24},
];

const MyFunction = function(){
    console.log("Hello World");
}

const temprature = null;
console.log(temprature);