const tour = {
name: "Heritage Walk",
price: 750,
available: true
};
console.log(tour.name);
console.log(tour.price);
console.log(tour.available);

tour.price = 800;
tour.available = false;

console.log("\n" + tour.price);
console.log(tour.available);

const Tours = [
    {name: "Heritage Walk", price: 750},
    {name: "River Tour", price: 500},
    {name: "Food Trail", price: 600}
];
for (const tour of Tours){
    console.log(tour.name, tour.price);
}

const tours = [
    {name: "Heritage Walk", available: true},
    {name: "River Tour", available: false}
];
tours [0].name = 1;
tours [1].available = true;

for (const tour of tours){
    if (tour.available){
        console.log(tour.name);
    }
}
