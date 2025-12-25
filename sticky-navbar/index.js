const navbarE1=document.querySelector(".nav-bar"); 
const bottomE1=document.querySelector(".bottom-container"); 
 


window.addEventListener("scroll",()=>
    {
    console.log(window.scrollY , navbarE1.offsetHeight, bottomE1.offsetTop); 
    if(window.scrollY >bottomE1.offsetTop-navbarE1.offsetHeight-50)
    {
        navbarE1.classList.add("active"); 
    }else{
        navbarE1.classList.remove("active"); 
    }
});