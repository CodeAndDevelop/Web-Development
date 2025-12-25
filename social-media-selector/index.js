const IconE1=document.querySelector(".fa-angle-down"); 
const menuE1=document.querySelector(".menu"); 
const menuTextE1=document.querySelector(".menu p"); 
const ulE1=document.querySelector(".list"); 
const ulE1s=document.querySelectorAll(".list li"); 


console.log(ulE1s); 


menuE1.addEventListener("click",()=>
{
    IconE1.classList.toggle("active"); 
    ulE1.classList.toggle("hide"); 

}); 

ulE1s.forEach((ul)=>
{
    ul.addEventListener("click",()=>
    {
       menuTextE1.innerHTML=ul.innerHTML; 
       ulE1.classList.add("hide"); 
       IconE1.classList.toggle("active"); 
    })
})




