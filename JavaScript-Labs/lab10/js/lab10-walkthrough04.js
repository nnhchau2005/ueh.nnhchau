/* put your event code here */

// Click vào move over me >> xuất chữ
/*
$(".panel").click(function () {
    $("#message").html("You clicked in the panel");
});
*/

// Cách 2:
/*
$(".panel").on("click", function () {
    $("#message").html("You clicked in the panel");
});
*/

// Cách 3:
/*
$(function () {
    $(".panel").on("click", function () {
        $("#message").html("You clicked in the panel");
    });
});
*/

// Move mouse xuất tọa độ.
$(function () {
    // chaining handlers
    $(".panel")
        .on("mousemove", function (e) {
            $("#message").html("x=" + e.pageX + " y=" + e.pageY);
        })
        .on("mouseleave", function (e) {
            $("#message").html("goodbye!");
        })
        .on("click", function () {
            $("#message").html("stopped move reporting");
            $(".panel").off("mousemove");
        });
});