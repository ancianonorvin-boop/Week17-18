const heading = document.querySelector("#heading");
heading.textContent = "Week18 Day01";

const nameInput = document.querySelector("#name");
const message = document.querySelector("#message");
message.textContent = "Hello," + nameInput.value;

const list = document.querySelector("#tour-list");
const item = document.createElement("li");
item.textContent = "Heritage Walk";
list.append(item);

const item1 = document.createElement("li");
item1.textContent = "Food Trail";
list.append(item1);