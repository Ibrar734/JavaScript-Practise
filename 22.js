const obj = {
  name: "Ibrar",
  showName: function () {
    console.log(this.name);
  }
};

obj.showName(); // Ibrar

console.log("-------------------")

const obj1 = {
  name: "Ibrar",
  showName1: () => {
    console.log(this.name);
  }
};

obj1.showName1(); // undefined
