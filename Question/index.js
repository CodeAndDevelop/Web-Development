const btnE1=document.getElementById("btn"); 
const inputE1=document.getElementById("input"); 
const h1E1=document.getElementById("question"); 
const scoreE1=document.getElementById("score"); 
const formE1=document.getElementById("form"); 

let score=JSON.parse(localStorage.getItem("score")); 

if(!score)
{
   score=0; 
}

scoreE1.innerText=`score: ${score}`; 

const ran1=Math.floor(Math.random()*10); 
const ran2=Math.floor(Math.random()*10); 
const ans=ran1*ran2; 

h1E1.innerText=`What is ${ran1} multiply by ${ran2}`; 

formE1.addEventListener("submit",()=>
   {
   const value=+inputE1.value; 
   console.log(value); 
   console.log("hi"); 

   if(value===ans)
   {
      score++; 
      updateLocalStorage();
      

   }
   else{
      score--; 
      updateLocalStorage();
     
   }

})


function updateLocalStorage()
{
   localStorage.setItem("score",JSON.stringify(score)); 
}