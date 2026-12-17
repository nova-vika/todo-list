let red = document.getElementById("button-red");
let yellow = document.getElementById("button-yellow");
let blue = document.getElementById("button-blue");
let heading = document.getElementById("heading");
red.addEventListener("click",function(){
    heading.style.color="red"
})
yellow.addEventListener("click",function(){
    heading.style.color="yellow"
})
blue.addEventListener("click",function(){
    heading.style.color="blue"
})