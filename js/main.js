
// 1

// var userName = prompt("What is your name?");
// var userAge = prompt("What is your age ?");
// var birthYear = 2026 - Number(userAge); 

// console.log(" Hello " + userName + "! You are " + userAge  +  " years old and you were born around " + birthYear );



//2 

// var egp = prompt("Enter amount in EGP:")


// var usd = (Number(egp) / 47.22).toFixed(2);

// var eur =(Number(egp)  / 54.35) .toFixed(2);

// var  gbp = (Number(egp) / 61.95).toFixed(2);

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP"
// );


// 3

// var num = prompt("Enter a number: ");

// var numberValue = Number(num);

// if(numberValue % 2 === 0){

// console.log( numberValue + " is an even number.")


// } else {

// console.log( numberValue + " is an odd number.")

// }



// 4


// var hour = 14 ;

// if( hour >=0 && hour <= 11  ){
//     console.log("Good Morning !");


// }else if ( hour >=12 && hour <= 17){

//     console.log("Good Afternoon !");



// } else{
//     console.log("Good Evening !");
// }




// 5


// var score1 = prompt("Enter score 1: ");
// var score2 = prompt("Enter score 2: ");
// var score3 = prompt("Enter score 3: ");

// var averageScore = (Number(score1) + Number(score2) + Number(score3)) / 3;

// if(averageScore >= 50){
//     console.log("Average: " + averageScore.toFixed(2) + ", Status: Pass");
// } else {
//     console.log("Average: " + averageScore.toFixed(2) + ", Status: Fail");
// }


// 6

// var num1 = prompt("Enter first number: ");
// var num2 = prompt("Enter second number: ");

// var operator = prompt("Enter an operator (+, -, *, /): ");

// var firstNumber = Number(num1);
// var secondNumber = Number(num2);

// var result;    

// switch(operator){

//     case "+" :
//     result = firstNumber + secondNumber;
//     break;

//     case "-": 
//     result = firstNumber - secondNumber;
//     break;

//     case "*" :
//     result = firstNumber * secondNumber;
//     break;

//     case "/" :
//          result = firstNumber / secondNumber;
//         break

//         default:
//             result = "Invalid operator";
// }

// console.log(firstNumber +" " + operator + " " + secondNumber +" "+ "=" + result)



// 7

// var num = prompt("Enter a number:  ");

// var numberValue = (Number(num));

//     for( var i =1  ; i<= 10   ;i++ ){

//         var result =numberValue * i ;

//         console.log(numberValue + "x" + i + "=" + result);
//     }


// 8


// var result = ""

// for( var i=2    ; i<=10    ;i += 2    ){
//     result = result + i ;

// }

// console.log(result);



// 9


// var factorial =1 ;

// for( var i=1    ; i <=5      ; i++   ){

//     factorial = factorial * i ;



// }
// console.log(factorial);


// 10


// var n = 1;

// while( n*n <=50 ){
//     n++
// }

// console.log(n);


// 11


// var num1 =Number(prompt("Enter number 1 : "));
// var num2 =Number(prompt("Enter number 2 : "));


// num1 = num1 + num2
// num2 = num1 - num2
// num1 = num1 - num2

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);


// 12


// var ageInput = prompt("Enter your age ");
// var ticketInput = prompt( "Do you have a ticket? (yes/no)")


// var age = Number(ageInput);

// var hasTicket = ticketInput.toLowerCase() === "yes" ;

// var canEnter = age >=18 || hasTicket;

// console.log("Access granted: "+ canEnter);


// 13


// 14

// var hourInput = prompt("Enter hours worked:");
// var rateInput = prompt("Enter hourly rate:");

// var hours = Number(hourInput);
// var rate = Number(rateInput);

// var regularPay;
// var overtimePay;

// if( hours > 40         ){
//     var overTimeHours = hours - 40;
//     regularPay = 40 * rate ;
//     overtimePay = overTimeHours * rate * 1.5 ;


// }else{
//     regularPay = hours * rate ;
//     overtimePay = 0 ;


// }

// var totalPay = regularPay + overtimePay

// console.log("Regular: $" +regularPay +",  Overtime:  $" + overtimePay + ",  Total:  $"+ totalPay

//  )


// 15

// var weightInput = prompt("Enter weight in kg:");
// var heightInput = prompt("Enter height in meters:");

// var weight = Number(weightInput);
// var height = Number(heightInput);

// var bmi = weight / (height * height);
// var formattedBmi = bmi.toFixed(2);

// var category;

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log("BMI: " + formattedBmi + " - " + category);


// 16


// var amountInput = prompt("Enter purchase amount:");
// var amount = Number(amountInput);

// var tax = amount * 0.1;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }

// let finalPrice = amount + tax - discount;

// console.log( "Subtotal: $" + amount + ", Tax: $" + tax +", Discount: $" +discount +", Final: $" + finalPrice);


// 17


// var balanceInput = prompt("Enter current balance:");
// var operationInput = prompt("Enter operation (1: Balance, 2: Withdraw, 3: Deposit):");

// var currentBalance = Number(balanceInput);
// var operation = Number(operationInput);

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + currentBalance);
//     break;

//   case 2:
//     var withdrawInput = prompt("Enter amount to withdraw:");
//     var amount = Number(withdrawInput);
//     var newBalance = currentBalance - amount;
//     console.log("Withdrew $" + amount + ". New balance: $" + newBalance);
//     break;

//   case 3:
//     var depositInput = prompt("Enter amount to deposit:");
//     var depositAmount = Number(depositInput);
//     var updatedBalance = currentBalance + depositAmount;
//     console.log("Deposited $" + depositAmount + ". New balance: $" + updatedBalance);
//     break;

//   default:
//     console.log("Invalid operation");
// }


// 18

// 19

// 20



