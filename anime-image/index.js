const btnE1=document.getElementById("btn"); 
const anime=document.querySelector(".anime-container"); 
const animeimg=document.querySelector(".anime-container img"); 
const url="https://api.nekosapi.com/v3/images";


btnE1.addEventListener("click",()=>
{
    getimage(); 
})

async function getimage()
{ 
    try {
        anime.style.display="block"; 
        const response=await fetch(url); 
        const data= await response.json(); 
        animeimg.src="spinner.svg"; 
        btnE1.disabled=true; 
        btnE1.innerText="loading"; 
        
        const randomNum=Math.floor(Math.random()*100); 
        console.log(randomNum); 
        animeimg.src=data.items[randomNum].image_url; 
        btnE1.disabled=false; 
        btnE1.innerText="Get image"; 

        
    } catch (error) {
     
        console.log("An error occured"); 
        console.log(error); 
    }

}