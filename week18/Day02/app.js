//const button = document.querySelector("#hello");
//const message = document.querySelector("#message");
//function sayHello() {
//message.textContent = "Hello, explorer!";
//}
//button.addEventListener("mouseleave", sayHello);

//const nameInput = document.querySelector("#name");
//const message = document.querySelector("#message");
//function greet() {
//    message.textContent = "Hello, " + nameInput.value;
//}
//nameInput.addEventListener("input", greet);

const button = document.querySelector("#toggle");
const notice = document.querySelector("#notice");
function toggleNotice(){
    notice.classList.toggle("highlight");
}
button.addEventListener("click", toggleNotice);