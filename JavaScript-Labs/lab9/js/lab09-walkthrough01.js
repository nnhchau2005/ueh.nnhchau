/* code goes here */
//Tạo textarea và title
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

var title = document.getElementById("pageTitle");
title.innerHTML = "New Title";

//Thay đổi title New title >> Even newer title
document.getElementById("pageTitle").innerHTML = "Even newer title";

//Thay đổi nội dung của thẻ p
//msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

//trả về giá trị của thuộc tính class của thẻ p
msg.value = "My class is " + msg.getAttribute("class");

//trả về mảng có phần tử
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

//chọn tất cả các thẻ span và hiển thị nội dung của chúng trong textarea
elem = document.getElementsByTagName("span");
for (i=0; i<elem.length; i++) {
document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}

//chọn tất cả các thẻ có class là count-number
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (i=0; i<counts.length; i++) {
document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}

//chọn tất cả các thẻ p trong thẻ có id là first
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

//thêm class hidden cho textarea
document.getElementById("msgArea").setAttribute("class", "hidden");


document.getElementById("features").style.backgroundColor = "green";