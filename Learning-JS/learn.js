let heading = document.getElementById("heading")
let button = document.getElementById("button")
console.log(button)

let count = 0;
button.addEventListener("click",function(){
    console.log("Click counter", count++);
    heading.textContent = "Hello JavaScript"

    
})
