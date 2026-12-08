/* add code below this */
// Đã cũ
/* var stringOne = new String("Test");
document.write(stringOne); */

// THAY ĐỔI
var stringOne = new String("Test");
var stringTwo = "Test";
var stringThree = "Test";
var stringFour = new String("Test");

if (stringOne == stringTwo)
document.write("<br>stringOne has = value to stringTwo");
if (stringOne == stringFour)
document.write("<br>stringOne has = value to stringFour");
if (stringOne === stringTwo)
document.write("<br>stringOne has = value and = type to stringTwo");
if (stringTwo === stringThree)
document.write("<br>stringTwo has = value and = type to stringThree");
if (stringTwo === stringFour)
document.write("<br>stringTwo has = value and = type to stringThree");

document.write("<br>typeof stringOne=" + typeof stringOne);
document.write("<br>typeof stringThree=" + typeof stringThree);

var dateOne = new Date();
document.write("<H2>" + dateOne + "</H2>");

document.write("<br> Tính số PI: " + Math.PI+"<br/>");
document.write("<br> Tính căn bậc hai của 4: " + Math.sqrt(4)+"<br/>");
document.write("<br> Tạo số ngẫu nhiên: " + Math.random()+"<br/>");