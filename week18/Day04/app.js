/*const form = document.querySelector("#demo");
const input = document.querySelector("#name");
const error = document.querySelector("#name-error");
const message = document.querySelector("#message");

form.addEventListener("submit", function(event){
    event.preventDefault();
    error.textContent = "";
    message.textContent = "";
    input.removeAttribute("aria-invalid");

    if (input.value.trim() === "") {
        error.textContent = "Enter a fictional name.";
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
    }
    message.textContent = "Name accepted.";
});
*/
/*
const form = document.querySelector("#demo");
const input = document.querySelector("#name");
const error = document.querySelector("#name-error");
const message = document.querySelector("#message");

form.addEventListener("submit", function(event){
    event.preventDefault();
    error.textContent = "";
    message.textContent = "";

    const guests = input.valueAsNumber;

    if (!Number.isInteger(guests) || guests < 1 || guests > 6){
    error.textContent = "Enter 1 to 6 whole guests.";
    input.focus();
    return;
    }
    message.textContent = "Count accepted: " + guests;
});
*/
const input = document.querySelector("#name");
const result = document.querySelector("#result");
document.querySelector("#preview").addEventListener("click", function(){
    result.textContent = "Hello," + input.value;
})
input.addEventListener("input", function(){
    result.textContent = "";
})
document.querySelector("#clear").addEventListener("click", function(){
    input.value = "";
    result.textContent="";
    input.focus();
})