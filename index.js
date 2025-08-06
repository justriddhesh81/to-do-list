document.addEventListener("DOMContentLoaded",()=>{
    const input=document.querySelector(".input-box");
    const clear=document.querySelector(".clearbox input");
    const add=document.querySelector(".add input");
    const task=document.getElementById("taskList");
    add.addEventListener("click",()=>addTask(input,task));
    clear.addEventListener("click", ()=>clearContent(task));
    function addTask(input, task){
        const userInput=input.value.trim();
        if(userInput===""){
            return;
        }
        const taskItem=document.createElement("div");
        taskItem.classList.add("task-item");

        const checkBox=document.createElement("input");
        checkBox.type="checkbox";
        const span=document.createElement("span");
        span.textContent=userInput;
        taskItem.append(checkBox);
        taskItem.append(span);
        task.append(taskItem);
        input.value="";
    }
    function clearContent(task){
    const tasks = task.querySelectorAll(".task-item input[type=checkbox]");
    tasks.forEach(checkbox => {
        if (checkbox.checked) {
            checkbox.parentElement.remove();
        }
    });
}

})