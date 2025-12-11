// basic function

function ourFanction(){

    console.log("hello world");
}
ourFanction();

// arrow function

// let sum = () =>""
// console.log("hello world arrow");

let sum = () =>{
console.log("hello world arrow");
}
sum();


// function with paramiter

let summation = (a,b) =>{
    return a+b;
}
let result = summation(10,20);
console.log(result);


// aeeay

let names =["marry", "jony", "dola", "musa"];

// object

let person ={
    fName: "mr",
    lName: "dog",
    company: "bcti",
    salary: "1000",
    address: "khulna"
}
console.log(person)
// console.log("person")

// loop

// for loop

for (let i=0; i<=10; i++){
    console.log( i + "." + "web batch 5" );
    // console.log(`${i}. web batch 5`);
}

// while loop

let i=0;
while(i<=10){
    console.log(`${i}. web batch 5`);
    i++;
}

// do whilw loop
