const containerE1=document.querySelector(".container");


for(let i=0; i<30; i++)
{
    const colorContainerE1=document.createElement("div");
    colorContainerE1.classList.add("color-container"); 
    containerE1.appendChild(colorContainerE1); 

    
    
     
}


const colorContainerE1s=document.querySelectorAll(".color-container"); 
generateColors(); 


function generateColors()
{
    colorContainerE1s.forEach(colorContainerE1 => {
        const newColorCode=randomColor(); 
        console.log(newColorCode); 
        colorContainerE1.style.backgroundColor="#" + newColorCode; 
        colorContainerE1.innerText="#"+newColorCode; 

        
    });
}


function randomColor()
{
    const chars="0123456789abcdef";
    const ColorCodeLength=6; 
    let color=""; 

    for (let index = 0; index < ColorCodeLength; index++) {
        const randomNum=Math.floor(Math.random()*chars.length); 
        color+=chars.substring(randomNum,randomNum+1); 
        
    }
    return color; 
}
