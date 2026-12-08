/* code goes here */

/*sự kiện focus và blur được sử dụng để thay đổi màu nền
của các trường nhập liệu khi người dùng nhấp vào hoặc
rời khỏi trường đó. Khi người dùng nhấp vào một trường
nhập liệu (focus), màu nền sẽ chuyển sang màu vàng nhạt
(#FFE393). Khi người dùng rời khỏi trường nhập liệu (blur),
 màu nền sẽ trở lại màu trắng.*/

function setBackground(e) {
    if (e.type == "focus") {
        e.target.style.backgroundColor = "#FFE393";
    }
    else if (e.type == "blur") {
        e.target.style.backgroundColor = "white";
    }
}

// gán hàm ẩn danh 
window.addEventListener("load", function () {
    var cssSelector = "input[type=text],input[type=password]";
    var fields = document.querySelectorAll(cssSelector);
    for (i = 0; i < fields.length; i++) {
        fields[i].addEventListener("focus", setBackground);
        fields[i].addEventListener("blur", setBackground);
    }
});
