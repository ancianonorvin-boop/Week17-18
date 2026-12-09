const tours = ["Heritage Walk", "River Tour", "Food Trail"];
console.log(tours[0]);
console.log(tours[1]);
console.log(tours[2]);
console.log(tours[tours.length - 3]);

for (let ticket=0; ticket<=100; ticket=ticket + 10) {
console.log("Ticket", ticket);
}

const guestCounts = ["5", "4", "1", "5"];
let totalGuests = 0;
for (const count of guestCounts){
    totalGuests = totalGuests + count;
}
console.log("Guests", totalGuests); 
