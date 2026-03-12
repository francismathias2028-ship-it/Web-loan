function calculateLoan(){

let amount = document.getElementById("amount").value;
let months = document.getElementById("months").value;

let rate = 0;

if(months == 3) rate = 0.03;
if(months == 6) rate = 0.06;
if(months == 12) rate = 0.12;

let interest = amount * rate;
let total = Number(amount) + interest;
let monthly = total / months;

document.getElementById("result").innerHTML =
"Total repayment: " + total +
"<br>Monthly payment: " + monthly.toFixed(2);

}