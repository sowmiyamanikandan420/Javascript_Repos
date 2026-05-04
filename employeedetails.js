function employeeDetails(){
      let name = "Sowmiya";
      let basicSalary = 50000;
      let bonus = 8000;
      let deduction = 2000;
    
    let totalSalary = basicSalary + bonus - deduction;

    let remarks;
    if (totalSalary > 40000) {
        remarks = "High Salary";
    } else if (totalSalary >= 30000 && totalSalary <= 50000) {
        remarks = "Medium Salary";
    } else {
        remarks = "Low Salary";
    }
    console.log("Employee Name:", name);
    console.log("Total Salary:", totalSalary);
    console.log("Remarks:", remarks);
}


employeeDetails();