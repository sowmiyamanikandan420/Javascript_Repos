let obj={
    name:"Shalu",
    age:15,
    percentage:"96%"
}
for(let i in obj){  //keys
    console.log(obj[i]);                         // /console.log(i,"-",obj[i]); -> for fully print,    //console.log(obj[i]); -> only name age and percentage print,   //
}




// for of    //value
let pet=["cat", "dog", "fish", "parrot", "rabit"]
      for(let i of pet){
         console.log(i);
      }


// for each method // array only  // value| index| array ---> to be considered

let day=["Monday","Tuesday", "Wednesday", "Thursday", "friday"]
     day.forEach((a,b,c)=>{
        console.log(b);
     })
