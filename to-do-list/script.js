const inputE1=document.querySelector(".input"); 
const formE1=document.querySelector(".form"); 
const ulE1=document.querySelector(".list"); 

let list=JSON.parse(localStorage.getItem("list")); 

console.log(list); 


list.forEach(task=>
{
   toDoList(task); 
})

formE1.addEventListener("submit",(event)=>
{
    event.preventDefault(); 
    toDoList(); 


})

function toDoList(task){
    let Task=inputE1.value;
    if(task)
    {
        Task=task.name; 
    }
    const listE1=document.createElement("li"); 
    if(task && task.checked)
    {
        listE1.classList.add("checked"); 
    }
    listE1.innerText=Task; 
    ulE1.appendChild(listE1); 
    inputE1.value=""; 

    const checkbtnE1=document.createElement("div"); 
    checkbtnE1.innerHTML=` <i class="fas fa-check-square" ></i>`;
    listE1.appendChild(checkbtnE1); 


    const trashE1=document.createElement("div"); 
    trashE1.innerHTML=` <i class="fas fa-trash" ></i>`;
    listE1.appendChild(trashE1); 

    checkbtnE1.addEventListener("click",()=>
    {
           listE1.classList.toggle("checked");
           updateLocalStorage();  
    })

    trashE1.addEventListener("click",()=>
    {
        ulE1.removeChild(listE1);
        updateLocalStorage();  
    })

    updateLocalStorage(); 



}


function updateLocalStorage()
{
    const listsE1=document.querySelectorAll("li"); 
     list=[]; 

    listsE1.forEach((listE1)=>
    {
        list.push({
            name:listE1.innerText,
            checked:listE1.classList.contains("checked") 

        })
    })
    localStorage.setItem("list",JSON.stringify(list)); 
}



