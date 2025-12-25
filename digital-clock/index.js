const hourE1=document.getElementById("hour"); 
const minuteE1=document.getElementById("Minute"); 
const secondE1=document.getElementById("Second"); 
const ampmE1=document.getElementById("ampm"); 


updateClock(); 

function updateClock()
{
    let hour=new Date().getHours(); 
    let second=new Date().getSeconds(); 
    let minute=new Date().getMinutes(); 

    hour=hour<10?"0"+hour:hour; 
    minute=minute<10?"0"+minute:minute; 
    second=second<10?"0"+second:second; 
    

    hourE1.innerText=hour; 
    minuteE1.innerText=minute; 
    secondE1.innerText=second; 
    ampmE1.innerText="Am"; 


    


     if(hour>12)
     {
        hour=12-hour; 
           ampmE1.innerText="Pm"; 
     }

     setTimeout(()=>
    {
        updateClock(); 

    },1000);

    
}
