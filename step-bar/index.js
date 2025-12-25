const prevE1=document.getElementById("prev"); 
const nextE1=document.getElementById("next"); 

const backE1=document.querySelector(".progress-bar-back"); 
const frontE1=document.querySelector(".progress-bar-front"); 

const stepsE1=document.querySelectorAll(".step"); 

let currentChecked=1; 

prevE1.addEventListener("click",()=>
{   
    currentChecked--; 
   if(currentChecked<1)
    {
        currentChecked=1; 
    } 
    updateStep(); 

})
nextE1.addEventListener("click",()=>
{ 
    currentChecked++; 
    if(currentChecked>stepsE1.length)
    {
        currentChecked=stepsE1.length; 
    }
    console.log(currentChecked); 
    updateStep(); 

})

function updateStep()
{
    stepsE1.forEach((stepE1,idx) => {
        
        if(idx<currentChecked)
        {
            stepE1.classList.add("checked"); 
            stepE1.innerHTML=`  <i class="fas fa-check"></i>
                <small>${idx === 0 ? "Start" : idx === stepsE1.length-1 ? "Final" : "Step "+idx}</small>`
            }else {
                stepE1.classList.remove("checked"); 
                stepE1.innerHTML=`<i class="fas fa-times"></i>`
            }
            const checkedNumber=document.querySelectorAll(".checked"); 

            frontE1.style.width=((checkedNumber.length-1)/(stepsE1.length-1))*100+"%"; 
    });

    if(currentChecked===1)
    {
        prevE1.disabled=true; 
    }else if(currentChecked ===stepsE1.length)
    {
        nextE1.disabled=true; 
    }else
    {
        nextE1.disabled=false; 
        prevE1.disabled=false; 

    }

   
    
}

