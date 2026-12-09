function addition(price, quantity){
     return price * quantity;
      }
      console.log("Bigas;", addition(15,3));
      console.log("Sardinas", addition(100000,5));
      console.log("Tubig", addition(20,2));

function totalFor(price, guests) {
    const subtotal = price * guests;
    let discount = 0;
    if (guests >= 4){

        discount = subtotal * 0.10;
    }
    return subtotal - discount;

}
console.log(totalFor(750,3));
console.log(totalFor(750,4));