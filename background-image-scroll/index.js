const bgImageE1=document.querySelector(".bg-image"); 

window.addEventListener("scroll",() =>
{
    update(); 
}); 

function update()
{

    bgImageE1.style.opacity=1-window.pageYOffset/1000; 
      bgImageE1.style.width=160-window.pageYOffset/8+"%";  
}

