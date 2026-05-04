let input = "MALAYALAM"; //Moon
  let reversed = input.split("").reverse().join("");
    if(input === reversed){
        console.log("Palindrome");
    }
     else {
        console.log("Not a Palindrome");
     }