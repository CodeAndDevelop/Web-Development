const tabsE1=document.querySelector(".btn-container"); 
const btnsE1=document.querySelectorAll(".btn"); 
const articles=document.querySelectorAll(".tabs"); 

tabsE1.addEventListener("click",(event)=>
{
    const id=event.target.dataset.id;
    
    if(id)
    {
       btnsE1.forEach((btnE1)=>
    {
        btnE1.classList.remove("live"); 
    })
    event.target.classList.add("live"); 
    }

    articles.forEach((article)=>{
        article.classList.remove("live"); 
        const steps=document.getElementById(id); 
        steps.classList.add("live"); 
    })

})