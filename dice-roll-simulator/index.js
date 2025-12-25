const buttonE1=document.getElementById("roll");
const diceE1=document.getElementById("dice");
const ulE1=document.getElementById("list"); 


function rolldice()
{
    const index=Math.floor(Math.random()*6)+1; 
    const rollResult=getface(index); 

    
    diceE1.innerHTML=rollResult; 
    let i=0; 
            ulE1.innerHTML=`<li class="list">Roll ${i+1}: <span>${rollResult}</span></li>`
   


}   



function getface(index)
{
    switch (index) {
        case 1:
            return "&#9856";
            
          
        case 2:
            return "&#9857";
            
           
        case 3:
            return "&#9858";
            
            
        case 4:
            return "&#9859";
            
           
        case 5:
            return "&#9860";
            
            
        case 6:
            return "&#9861";
            
            

    
        default:
            return ""; 
           
    }
}


buttonE1.addEventListener("click",()=>
{
    diceE1.classList.add("roll-animation"); 

    setTimeout(()=>
    {
        
        diceE1.classList.remove("roll-animation");
        rolldice(); 
    },1000)
})

