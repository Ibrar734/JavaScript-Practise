let products = [
  { name: "Mobile", price: 30000 },
  { name: "Laptop", price: 90000 },
  { name: "Headphones", price: 4000 }
];
let newprod= products.filter(product=>  product.price < 50000);
console.log(newprod);