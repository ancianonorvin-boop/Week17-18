function showService(){
    console.log("Welcome to Quick Wash Laundy");
    console.log("Wash and fold service");
}
showService()
showService()

function serviceSubtotal(price,loads){
    const total = price * loads;
    let discount = 0;
    if (loads >= 4){
        discount = total * 0.10;
    }
    return total - discount;
}
console.log("Subtotal PHP", serviceSubtotal(80,3));
console.log("Subtotal PHP", serviceSubtotal(80,4));
console.log("Subtotal PHP", serviceSubtotal(100,5));