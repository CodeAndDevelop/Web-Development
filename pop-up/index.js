const btnE1=document.getElementById("btn");
const popE1=document.querySelector(".pop-up-container");
const containerE1=document.querySelector(".container"); 
const closeE1=document.querySelector(".close-icon"); 

console.log(btnE1); 

btnE1.addEventListener("click",()=>{
  console.log("clicked"); 
  containerE1.classList.add("active"); 
  popE1.classList.remove("active"); 


})


closeE1.addEventListener("click",()=>
{
    containerE1.classList.remove("active"); 
    popE1.classList.add("active"); 
    
})

