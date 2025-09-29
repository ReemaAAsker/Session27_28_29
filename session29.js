// let after = document.getElementById("after");
// let before = document.getElementById("before");
// let content = document.getElementById("content");
// let container = document.getElementById("container");


// container.style.height = '60px';
// container.style.background = 'tomato';


// after.onclick = function () {
//     content.style.color = "black";

//     container.after(content);
// }

// before.onclick = function () {
//     content.style.color = "black";


//     container.before(content);
// }


// inside.onclick = function () {
//     content.style.color = "white";
//     container.append(content);
// }



let btnCLose = document.getElementById("close");
let btnOpen = document.getElementById("open");
let nav = document.getElementById("nav");


btnCLose.onclick = function () {
    nav.classList.add("hide");
    this.classList.add("hide");
    btnOpen.classList.remove("hide");

}
btnOpen.onclick = function () {
    nav.classList.remove("hide");
    btnCLose.classList.remove("hide");
    this.classList.add("hide");
}

