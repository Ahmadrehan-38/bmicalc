// BMI Calculator

let name = prompt("Enter your name:");
let weight = Number(prompt("Enter your weight (kg):"));
let height = Number(prompt("Enter your height (meters):"));

// BMI Formula
let bmi = weight / (height * height);

let result = "";

if (bmi < 18.5) {
    result = "Underweight";
} else if (bmi >= 18.5 && bmi < 25) {
    result = "Normal Weight";
} else if (bmi >= 25 && bmi < 30) {
    result = "Overweight";
} else {
    result = "Obese";
}

// Output
console.log("Name: " + name);
console.log("Weight: " + weight + " kg");
console.log("Height: " + height + " m");
console.log("BMI: " + bmi.toFixed(2));
console.log("Category: " + result);

alert(
    "Hello " + name +
    "\nYour BMI is: " + bmi.toFixed(2) +
    "\nCategory: " + result
);