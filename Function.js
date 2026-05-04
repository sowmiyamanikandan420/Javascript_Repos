function student(){

    let name = "sowmiya";
    let age = 25;
    let M1 = 99;
    let M2 = 85;
    let M3 = 75;
    let M4 = 50;
    let M5 = 35;

    let total = M1 + M2 + M3 + M4 + M5;
    let percentage = total / 5;

    console.log("Name:", name.toUpperCase());
    console.log("Age:", age);
    console.log("Total Marks:", total);
    console.log("Percentage:", percentage);

    if (percentage >= 91 && percentage <= 100) {
        console.log("Result: Excellent");
    }
    else if (percentage >= 71 && percentage <= 90) {
        console.log("Result: Very Good");
    }
    else if (percentage >= 51 && percentage <= 70) {
        console.log("Result: Good");
    }
    else if (percentage >= 35 && percentage <= 50) {
        console.log("Result: Average");
    }
    else if (percentage <35)
    {
        console.log("Result: Fail");
    }
}

student();  