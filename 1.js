let marks = [20,30,50,34,66,99,56];
let count=0;
for(let i=0;i<marks.length;i++){
    if(marks[i]>50){
        count++;
    }
}
console.log("Total count of marks greater than 50 is: " + count);