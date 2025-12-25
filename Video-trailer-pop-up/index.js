const btnE1=document.querySelector(".btn"); 
const MainE1=document.querySelector(".main-container");
const TrailerE1=document.querySelector(".video-container"); 
const IconE1=document.querySelector(".icon") ;
const videoE1=document.querySelector("video"); 


btnE1.addEventListener("click",()=>
{
    MainE1.classList.add("unactive"); 
    TrailerE1.classList.remove("active"); 
    IconE1.classList.add("close-icon"); 

})

IconE1.addEventListener("click",()=>
{
    MainE1.classList.remove("unactive"); 
    TrailerE1.classList.add("active"); 
    IconE1.classList.remove("close-icon"); 
    videoE1.pause(); 
    videoE1.currentTime="0"; 
    
    
})