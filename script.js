const one = document.querySelector(".wkap")
const two = document.querySelector(".wera")
const three = document.querySelector(".text")
const four = document.querySelector(".tasks")

one.addEventListener("click", function(){
    const task = two.value.trim();
    
    if(task === ""){
        three.textContent = "Please enter a task!"
    } else{
        three.textContent = "";
        
        const newtask = document.createElement("div");
        const tasktext = document.createElement("span");
        const Washla = document.createElement("button");
        const check = document.createElement("input")

        check.type = "checkbox";


          check.addEventListener("change", function(){
            tasktext.classList.toggle("completed");
        });
        
        tasktext.textContent = task;
        Washla.textContent = "Delete";
        newtask.classList.add("axalitaski")
        Washla.classList.add("delete");


        Washla.addEventListener("click", function(){
            newtask.remove()
        })

        newtask.appendChild(check);
        newtask.appendChild(tasktext);
        newtask.append(Washla)
        four.appendChild(newtask)
    }
});
