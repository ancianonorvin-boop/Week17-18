//const form = document.querySelector("#demo");
//const nameInput = document.querySelector("#name");
//const message = document.querySelector("#message");
//function greet(event) {
//    event.preventDefault();
//    message.textContent = "Hello, " + nameInput.value;
//}
//form.addEventListener("submit", greet);


// HTML Constraints
const form = document.querySelector("#demo");
const message = document.querySelector("#message");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  message.textContent = "The browser accepted this count.";
});




//const form = document.querySelector("#demo");
//const input = document.querySelector("#guest");
//const message = document.querySelector("#message");
//form.addEventListener("submit", function(event){
//        event.preventDefault();
//        const guests = input.valueAsNumber;
//        message.textContent = "Value: " + guests +  
//         "; whole number: " + Number.isInteger(guests);
//});