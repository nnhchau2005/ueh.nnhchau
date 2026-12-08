/* code goes here */

// Tạo phần tử <p> và thêm nó vào phần tử có id là "first"
var first = document.getElementById("first");
var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");
    p.appendChild(text);
    first.appendChild(p);


// Xóa một phần tử khỏi danh sách biểu tượng
var icons = document.getElementById("iconList");
icons.removeChild( document.getElementById("deleteThisOne") );

