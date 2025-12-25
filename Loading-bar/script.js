const barE1=document.querySelector(".loading-bar-front"); 
const counterE1=document.querySelector(".counter");

let idx=0; 
update(); 

function update()
{
   barE1.style.width=idx+ "%"; 
   counterE1.innerText=`${idx}%`; 
   idx++; 
  if(idx<101)
  {
   setTimeout(update,20); 
  }
}