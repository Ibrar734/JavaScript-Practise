const car={
    name: "Mehran",
    model: "1998",
    color: "white",
    alldetails: function(){
        return this.name + " " + this.model + " " + this.color;
    }
}

console.log(car.alldetails());