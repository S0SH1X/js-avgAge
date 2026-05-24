let users = [
    { name: "mobile", age: 20 },
    { name: "mobile", age: 18 },
    { name: "mobile", age: 22 }
];

let totalAge = users[0].age + users[1].age + users[2].age;

let avgAge = totalAge / 3; 

console.log("میانگین سن: " + avgAge);

if (avgAge > 18) {
    console.log("standard age");
} else {
    console.log("under standard age");
}
