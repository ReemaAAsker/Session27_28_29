// function greeting() {
//     console.log("Hello from greeting function");
// }

let btn = document.getElementById("btn");
// btn.onclick = function greeting() {
//     this.style.background = "red";


// }
// btn.onclick = function greeting() {
//     this.style.color = "yello";


// }


// btn.addEventListener("click", function () {

//     this.style.background = "red";

// });
// btn.addEventListener("click", function () {

//     this.style.color = "blue";
// });
// btn.addEventListener("click", function () {

//     this.style.fontSize = "10px";
// });
// btn.onclick = function greeting() {
//     this.style.background = "red";


// }
// btn.onclick = function greeting() {
//     this.style.color = "yello";


// }


// btn.onclick = function greeting() {
//     this.style.fontSize = "10px";


// }









// btn.addEventListener("click", function greeting() {
//     console.log("Hello from greeting function using event listener");
// });


// btn.onclick = 'test';
// btn.addEventListener("click", 'test');


// btn.onmouseover = function () {
//     this.style.background = "yellow";
// };
// btn.onmouseout = function () {
//     this.style.background = "tomato";
// };
//keyboard events

let input = document.getElementById("name");

// onkeydown
// onkeyup  

let number = 0;

// input.onkeydown = function () {



// }

// input.onkeyup = function () {

//     console.log("finish");
// }

// input.onfocus = function () {

//     input.style.outlineColor = 'blue';
// }

// onload = function () {
//     // input.style.outlineColor = "red";
//     this.document.body.style.backgroundColor = "tomato";
// }


// input.onblur = function () {
//     input.style.outlineColor = 'blue';
// }

let dollar = document.getElementById("dollar");
let shekl = document.getElementById("shekel");

dollar.onkeyup = function () {
    shekl.value = dollar.value * 3.5;
}

shekl.onkeyup = function () {
    dollar.value = shekl.value / 3.5;
}

