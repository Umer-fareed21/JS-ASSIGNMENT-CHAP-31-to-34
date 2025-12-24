/************ Q1: current date & time ************/
var now = new Date();
console.log("Q1 Current Date & Time:", now);





/************ Q2: current month in words ************/
var months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
console.log("Q2 Current Month:", months[now.getMonth()]);





/************ Q3: first 3 letters of current day ************/
var days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
console.log("Q3 Today is:", days[now.getDay()]);





/************ Q4: Fun day check ************/
if (now.getDay() === 0 || now.getDay() === 6) {
  console.log("Q4 It's Fun day");
} else {
  console.log("Q4 It's not Fun day");
}




/************ Q5: first or last days of month ************/
var date = now.getDate();
if (date < 16) {
  console.log("Q5 First fifteen days of the month");
} else {
  console.log("Q5 Last days of the month");
}




/************ Q6: minutes since Jan 1, 1970 ************/
var millisec = now.getTime();
var minutes = millisec / (1000 * 60);
console.log("Q6 Minutes since Jan 1, 1970:", Math.floor(minutes));





/************ Q7: AM or PM ************/
var hours = now.getHours();
if (hours < 12) {
  console.log("Q7 It's AM");
} else {
  console.log("Q7 It's PM");
}





/************ Q8: last day of last month of 2020 ************/
var laterDate = new Date(2020, 11, 31);
console.log("Q8 Last date of 2020:", laterDate);







/************ Q9: days passed since 1st Ramadan (June 18, 2015) ************/
var ramadanStart = new Date(2015, 5, 18);
var diffDays = Math.floor((now - ramadanStart) / (1000 * 60 * 60 * 24));
console.log("Q9 Days since 1st Ramadan:", diffDays);





/************ Q10: seconds passed between ref date & start of 2015 ************/
var start2015 = new Date(2015, 0, 1);
var seconds = Math.floor((now - start2015) / 1000);
console.log("Q10 Seconds since Jan 1, 2015:", seconds);






/************ Q11: current date + 1 hour ************/
var newDate = new Date();
newDate.setHours(newDate.getHours() + 1);
console.log("Q11 Date after 1 hour:", newDate);





/************ Q12: date 100 years back ************/
var pastDate = new Date();
pastDate.setFullYear(pastDate.getFullYear() - 100);
console.log("Q12 Date 100 years back:", pastDate);






/************ Q13: age to birth year ************/
var age = prompt("Enter your age:");
var birthYear = now.getFullYear() - age;
console.log("Q13 Your birth year:", birthYear);





/************ Q14: K-Electric Bill ************/
var customerName = "Umer";
var units = 410;
var chargesPerUnit = 16;
var lateSurcharge = 350;

var netAmount = units * chargesPerUnit;
var grossAmount = netAmount + lateSurcharge;

console.log("Q14 --- K-Electric Bill ---");
console.log("Customer Name:", customerName);
console.log("Current Month:", months[now.getMonth()]);
console.log("Number of Units:", units);
console.log("Charges per Unit:", chargesPerUnit.toFixed(2));
console.log("Net Amount Payable:", netAmount.toFixed(2));
console.log("Late Payment Surcharge:", lateSurcharge.toFixed(2));
console.log("Gross Amount Payable:", grossAmount.toFixed(2));
