/* code goes here */
var isCanadian = true;

/*
function calculateTax(amount) {
    return amount * taxRate();

    function taxRate() {
        // remember : variables defined outside of a function have global scope
        // and can be accessed inside of a function
        if (isCanadian) {
            return 0.05;
        } else {
            return 0.0;
        }
    }
}
    */

//ngắn gọn hơn 2 đoạn code trên/ dưới
function calculateTax(amount, tax) {
    return amount * tax();
}
function calculateTotal(price, quantity) {
    var amount = price * quantity;
    return amount + calculateTax(amount, function () {
        if (isCanadian) {
            return 0.05;
        } else {
            return 0.0;
        }
    });
}

/*function calculateTotal(price, quantity) {
    return (price * quantity) + calculateTax(price * quantity);
}*/