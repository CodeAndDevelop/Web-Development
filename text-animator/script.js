const containerE1=document.querySelector(".container"); 


let careers=["Youtuber","Instructor","Web Developer","Free Lancer"]; 


let careersIndex=0; 
let charIdx=0; 

update(); 
function update()
{
    charIdx++;
containerE1.innerHTML=`<h1>I am ${careers[careersIndex].slice(0,1)=== "I" ? "an":"a"} ${careers[careersIndex].slice(0,charIdx)}.</h1>`
 
if(charIdx===careers[careersIndex].length)
{
    careersIndex++; 
    charIdx=0; 
}

if(careersIndex===careers.length)
{
    careersIndex=0; 

}

setTimeout(update,400); 
 

}