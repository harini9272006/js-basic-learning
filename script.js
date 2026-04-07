// cal logic
let num1 = 5;
let num2 = 5;

let operator = "+";

if (operator === "+"){
    console.log(num1 + num2);
}
else if (operator === "-"){
    console.log(num1 - num2);
}
else if (operator === "*"){
    console.log(num1 * num2);
}
else if (operator === "/"){
    //if (num2 === 0){
    //    console.log("num2 connot be zero");
    //}
    //elsse {
    //    console.log(num1 / num2)
    //}
    if (num2 != 0){
        console.log(num1 / num2);
    }
}
else {
  console.log("invalid operatorl");
}

// task (student mark)

let mark = 90;
let bonus = 5;
mark += bonus; 

// GRADE 
let grade;
if (mark >= 90){
    grade = "Grade A";
}
else if (mark >= 70 ){
    grade = "Grade B";
}
else if (mark >= 50){
    grade = "Grade C";
}
else {
        grade = "Grade F";
}

// DETERMINE PASS/FAIL USING TERNARY OPERATOR
let result = (mark >= 50) ? "Pass":"Fail";

//REMARK USING SWITCH

let remark;
switch (grade){
    case "A":
        remark = "excetallent";
        break;
    case "B":
        remark = "good";
        break;
    case "C":
        remark = "avg";
        break;
    case "F":
        remark = "needs immprovement";
        break;
    default:
        remark =  "invalid"
}
// extra msg
let message  = (mark > 90 && mark <= 100)
&& "high marks with bonus";

// ressults
console.log("Marks:", mark);
console.log("Grade:", grade);
console.log("Result:",result );
console.log("Remark:", remark);

if (message){
    console.log(message);
    
}

