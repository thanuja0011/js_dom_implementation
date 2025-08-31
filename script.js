const nameValue = document.getElementById("name");
const greetBtn = document.getElementById("greet_btn");
const titleText = document.getElementById("title_text");
const red_color = document.getElementById("red");
const blue_color = document.getElementById("blue");
const green_color = document.getElementById("green");
const yellow_color = document.getElementById("yellow");

greetBtn.addEventListener("click", () => {
  titleText.innerHTML = "Hello, " + nameValue.value;
});

red_color.addEventListener("click", () => {
  red_color.style.backgroundColor = "red";
  red_color.style.color = "#fff";
});

blue_color.addEventListener("click", () => {
  blue_color.style.backgroundColor = "blue";
  blue_color.style.color = "#fff";
});

green_color.addEventListener("click", () => {
  green_color.style.backgroundColor = "green";
  green_color.style.color = "#fff";
});

yellow_color.addEventListener("click", () => {
  yellow_color.style.backgroundColor = "yellow";
});
