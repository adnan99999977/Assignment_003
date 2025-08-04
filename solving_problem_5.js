
/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here

student["department"] = "." + student["department"];
var values = Object.values(student);
var realValue = values.join("");
var lastPart = [".@ph",".ac",".bd"]
var attached = lastPart.join("");

console.log(realValue.concat(attached))