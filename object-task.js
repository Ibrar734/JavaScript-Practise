const person= {
    First_name: "Ibrar",
    Last_name: "Ahmed",
    age: 22,
    city: "islamabad",
    profession: "Web Developer",
    details: function(){
        return this.First_name + " " + this.Last_name + " is a " + this.age + " years old " + this.profession + " living in " + this.city;
    }

}
console.log(person.details());

delete person.city;
console.log(person);

const education_details= {
    degree: "Bachelor of Science",
    major: "Computer Science",
    university: "Iqra University Islamabad Campus",
    year_of_graduation: 2027
}
console.log(education_details);

const combined_details =Object.assign({}, person, education_details);
console.log(combined_details);