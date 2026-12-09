const guest = 4;
const tours = [
    {name: "Heritage Walk", price: 750, available: true},
    {name: "River Tour", price: 500, available: false}

];

function quoteTotal(tour, guests){
    const subtotal = tour.price * guests;
    let discount = 0;
    if (guests >= 4){
        discount = subtotal * 0.10;
    }
    return subtotal - discount;
}
console.log(quoteTotal({price:750},4));
console.log(quoteTotal({price:500},4));
console.log(quoteTotal({price:800},5));


/*for (const tour of tours){
      if (tour.available){
        console.log(tour.name,"PHP", quoteTotal(750,4));
    }
    else {
        console.log(tour.name, "Unavailable");
    }
}
    */