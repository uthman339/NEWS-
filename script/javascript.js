console.log("Javascript working");

console.log(document.querySelectorAll("button"));

let mainBody = document.querySelector("main");
let buttons = document.querySelectorAll("button");
let sucessMessage = document.getElementById("success-message");


// console.log(buttons[0]);
// console.log(buttons[1]);
// console.log(mainBody);

buttons[0].addEventListener("click", function(event){
    event.preventDefault();
    sucessMessage.style.display = "block";
    mainBody.style.display = "none";
    console.log("Submit Working");
});

buttons[1].addEventListener("click", function(event){
    event.preventDefault();
    console.log("Dismiss Btn is Working");
    successMessage.style.display = "none";
    mainBody.style.display = "block";
});