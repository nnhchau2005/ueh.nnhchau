/* code goes here */

// variable to hold the function that will be called when the button is clicked
/*function simpleHandler(event) {
    alert("button was clicked");
}*/

var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler);

var img = document.getElementById("mainImage");
/* changes the style of the image when it is moused over */
img.addEventListener("mouseover", function (event) {
    img.className = "makeItGray"; // changes the class of the image to make it gray
});

/* remove the styling when mouse leaves image */
img.addEventListener("mouseout", function (event) {
    img.className = "makeItNormal";
});


/* Thay thế func simpleHandler bằng code sau
để ẩn/hiện nội dung khi click vào button */

function simpleHandler(event) {
    var content = document.getElementById("content");
    if (btn.innerHTML == "Hide") {
        content.style.display = "none";
        btn.innerHTML = "Show";
        content.className = "makeItDisappear";
        //tạo độ trễ 1 giây trước khi hiện nội dung
        setTimeout(function () {
            content.style.display = "none";
        }, 1000);
    }
    else {
        content.style.display = "block";
        setTimeout(function () {
            content.className = "makeItNormal";
        }, 500);
        btn.innerHTML = "Hide";
    }
}