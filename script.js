let tasksData ={}



const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const columns = [todo,progress,done];
let dragElement = null;

function addtask(title,desc,column){
     const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable","true")
    div.innerHTML = `
                     <h2>${title}</h2>
                     <p>${desc}</p>
                     <button>Delete</button>
                     `

    column.appendChild(div)

    div.addEventListener("drag",(e) =>{
        dragElement=div;
    })

    const deleteButton = div.querySelector("button");
    deleteButton.addEventListener("click",()=>{
        div.remove();
        updateTaskCount();

    })
    return div;
}

        function updateTaskCount(){
            columns.forEach(elem =>{
            const tasks = elem.querySelectorAll(".task");
            const count = elem.querySelector(".right");

            tasksData[elem.id] = Array.from(tasks).map(t=>{
                return{
                    title: t.querySelector("h2").innerText,
                    desc: t.querySelector("p").innerText

                }
             })
             localStorage.setItem("tasks",JSON.stringify(tasksData)); 
            count.innerText = tasks.length;
        })
        }

if(localStorage.getItem("tasks")){
    const data = JSON.parse(localStorage.getItem("tasks"));

    console.log(data);
    for(const col in data){
        const column = document.querySelector( `#${col}`);
        data[col].forEach(task =>{
            addtask(task.title,task.desc,column);
        })


       
    }
     updateTaskCount();


}

const tasks = document.querySelectorAll(".task");
tasks.forEach(task =>{
    task.addEventListener("drag",(e) =>{
        
        dragElement = task;
        
    });
})

function addDragHover(element) {
    element.addEventListener("dragenter", (e) => {
        e.preventDefault();
        element.classList.add("hover-over");
    });

    element.addEventListener("dragleave", (e) => {
        e.preventDefault();
        element.classList.remove("hover-over");
    });
    element.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })
    element.addEventListener("drop",(e)=>{
        e.preventDefault();
          const columns = [todo,progress,done];
    
        element.appendChild(dragElement);
        element.classList.remove("hover-over");
        updateTaskCount();


         

    })
}



addDragHover(progress);
addDragHover(todo);
addDragHover(done);

const toggelModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".modal .bg");
const addTaskButton = document.querySelector("#add-new-task");

toggelModalButton.addEventListener("click",()=>{
    modal.classList.toggle("active");

})

modalbg.addEventListener("click",() =>{
    modal.classList.remove("active");
})

addTaskButton.addEventListener("click", ()=>{
    const taskTitle = document.querySelector("#task-title-input").value
    const taskDesc = document.querySelector("#task-description-input").value

    
    addtask(taskTitle,taskDesc,todo);
    updateTaskCount();
    modal.classList.remove("active")

    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-description-input").value = "";
})
