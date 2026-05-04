let str = "my name is Shalu";
let result = str
.split(" ")  
.map(word => word.split("").reverse().join(""))
.join(" ");   
console.log(result);