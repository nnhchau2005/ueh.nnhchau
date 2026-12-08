var msg = $('#msgArea');
msg.val("here is some new text");

$('#first').html("new Title");

$('#msgArea').val("My class is " + $('#msgArea').attr("class") );

// Đổi màu button sang đỏ
var buttons = $('button');
buttons.css('background-color', 'red');

// đổi màu <body> sang vàng
var temp = $('body');
temp.css("background-color", "ivory");

$('.center-icons').addClass('selected');