const person= {
    First_name: "Ibrar",
    Last_name: "Ahmed",
    age: 22,
    city: "islamabad",
    profession: "Web Developer"
}
console.log(person);

const car={
    name: "Mehran",
    model: "1998",
    color: "white"
}
console.log(car);

const result= Object.assign({},person, car);
console.log(result);

console.log(person===result);