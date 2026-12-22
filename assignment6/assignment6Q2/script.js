
let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");

let totalTasks = document.getElementById("totalTasks");

let completedTasks = document.getElementById("completedTasks");




function addTask() {

    let taskText = taskInput.value.trim();

    

    if (taskText === "") {

        alert("Please enter a task!");

        return;
    }

    

    let li = document.createElement("li");




    let taskContent = document.createElement("div");

    taskContent.className = "task-content";




    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";


    

    let span = document.createElement("span");

    span.textContent = taskText;


    

    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {

            span.classList.add("completed");

        }
        else {

            span.classList.remove("completed");

        }

        updateCount();

    });


    

    let deleteButton = document.createElement("button");

    deleteButton.innerHTML = "&#128465;";

    deleteButton.className = "delete";


    

    deleteButton.addEventListener("click", function() {

        li.remove();

        updateCount();

    });


    

    taskContent.appendChild(checkbox);

    taskContent.appendChild(span);

    li.appendChild(taskContent);

    li.appendChild(deleteButton);


    

    taskList.appendChild(li);


    

    taskInput.value = "";


    

    updateCount();

}




function updateCount() {

    let tasks = taskList.children;

    let total = tasks.length;

    let completed = 0;


    

    for (let i = 0; i < tasks.length; i++) {

        let checkbox = tasks[i].querySelector("input");

        if (checkbox.checked) {

            completed++;

        }

    }


    

    totalTasks.innerHTML = total;


    

    completedTasks.innerHTML = completed;

}




taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});
