
/* add code here */

// ===== Hiển thị ngày trong tuần bằng JS, thiếu thứ 7
/* var daysOfWeek = new Array("Mon","Tues","Wed","Thur", "Fri");
document.write(daysOfWeek+"<br>"); */

// =====add thêm thứ 7
var daysOfWeek = new Array(" Mon", " Tues", " Wed", " Thur", " Fri");
daysOfWeek.unshift(" Sun"); // thêm phần tử vào đầu mảng
daysOfWeek.push(" Sat"); // thêm phần tử vào cuối mảng
document.write(daysOfWeek + "<br/>");

// ===== hiển thị các ngày trong tuần bằng, chuỗi dayOfWeek < 4 in bth, >= 4 in nghiêng
document.write("<br/><table border=1>"); // tạo bảng
document.write("<tr>");
for (var i = 0; i < daysOfWeek.length; i++) { // vòng lặp để hiển thị các ngày trong tuần
    if (daysOfWeek[i].length < 5) // kiểm tra độ dài của chuỗi các dayOfWeek
        day = daysOfWeek[i];// in ra bình thường
    else 
        day = "<em>" + daysOfWeek[i] + "</em>"; // in ra nghiêng
    document.write("<th>" + day + "</th>"); // in ra các ngày trong tuần vào bảng
}
document.write("</tr>");

// ===== hiển thị các ngày trong tháng 30 ngày, mỗi tuần 7 ngày
for (var date = 1; date <= 30; date += 7) { // vòng lặp để hiển thị các ngày trong tháng, mỗi tuần 7 ngày
    document.write("<tr>"); // tạo hàng trong bảng
    for (var weekday = 0; weekday < 7; weekday++) { // vòng lặp để hiển thị các ngày trong tuần
        var dateInWeek = date + weekday; // tính toán ngày trong tuần
        document.write("<td>" + (dateInWeek <= 30 ? dateInWeek : "") + "</td>"); // in ra các ngày trong tuần vào bảng, nếu ngày > 30 thì in ra rỗng
    }
    document.write("</tr>");
}

document.write("</table>");


