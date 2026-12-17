const taskInput = document.getElementById("taskInput");
const addbtn = document.getElementById("addbtn");
const taskList = document.getElementById("taskList");
function addTask() {
    const taskText = taskInput.value.trim();
    if(taskText === "") {
        return;
    }
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskText;
    span.style.cursor = "pointer";
    span.addEventListener("click",function() {
        span.classList.toggle("Completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click" , function(){
        li.remove();
    });
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = "";
    taskInput.focus();
}
addbtn.addEventListener("click",addTask);
taskInput.addEventListener("keydown", function(event) {
    if(event.key==="Enter"){
        addTask();
    }
});