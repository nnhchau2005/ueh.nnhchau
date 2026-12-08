/* put your DOM code here */
$(function () {
    // create a new DOM element
    var img = $('<img src="images/art/thumbs/13030.jpg" >');
    // and now add the new element after the panel
    var panel = $('.panel');
    //panel.after(img); // ở sau
    //panel.before(img); // ở trước
    img.insertBefore(panel);

    //panel.append(img); // center-right
    //img.appendTo(panel); // center-right

    //panel.prepend(img); //center-left
    //img.prependTo(panel);
});
