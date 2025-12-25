const timerE1=document.getElementById("timer"); 
const startE1=document.getElementById("start"); 
const stopE1=document.getElementById("stop"); 
const resetE1=document.getElementById("reset"); 


let interval; 
let timeleft=1500; 

function updateTimer()
{
    let minutes=Math.floor(timeleft/60); 
    let second=Math.floor(timeleft%60); 

    let formattedTime=`${minutes.toString().padStart(2,"0")}:${second.toString().padStart(2,"0")}`; 
    timerE1.innerHTML=formattedTime; 

    
}

function startTimer()
{
    interval=setInterval(() => {
        if(timeleft===0)
            {
                clearInterval(interval); 
                alert("Times up!"); 
                timeleft=1500; 
                updateTimer(); 
            }
            updateTimer(); 
            timeleft--; 
    },1000);
    
}


function stopTimer()
{
   clearInterval(interval); 
   updateTimer(); 
}


function resetTimer()
{
   clearInterval(interval); 
   timeleft=1500; 
   updateTimer(); 
}

startE1.addEventListener("click",()=>
{
    startTimer(); 
})
stopE1.addEventListener("click",()=>
{
   stopTimer(); 
})
resetE1.addEventListener("click",()=>
{
  resetTimer(); 
})
