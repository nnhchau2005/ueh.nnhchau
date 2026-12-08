// define functions in this file

/* function outputBox() {
document.write("<div class='movingDiv' id='div1'>");
document.write("This is div 1");
document.write("</div>");
}
// Gọi hàm này trong html: outputBox();
*/

function outputBox() {
    box = "<div style='background-color: lightgreen;' class='movingDiv' id='div1'>";
    box += "Đây là id=div1 của func_outputBox()";
    box += "</div>";
    return box;
}
// Gọi hàm này trong html: document.write(outputBox());

function outputBox2(num) {
    box = "<div style='background-color: lightgray;' class='movingDiv' id='div" + num + "'>";
    box += "Box cộng dồn:" + num;
    box += "</div>";
    return box;
}

// this variable has global scope, biến toàn cục
var boxClass = 'movingDiv';
function outputBox3(num) {
    box = "<div style='background-color: lightblue;' class='" + boxClass + "' id='div" + num + "'>";
    box += "Box3 cộng dồn:" + num;
    box += "</div>";
    return box;
}

  console.log(box);
