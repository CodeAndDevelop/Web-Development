const btnE1=document.getElementById("btn"); 
const url="https://dummyjson.com/quotes"; 
const quoteE1=document.getElementById("quote"); 
const authorE1=document.getElementById("Autor"); 

getQuote(); 

btnE1.addEventListener("click",()=>
{
    getQuote(); 
})

async function getQuote(){

    try {
        btnE1.innerText="Loading....."; 
        btnE1.disabled=true; 

        quoteE1.innerText="updating....."; 
        authorE1.innerText="updating....."; 

        const response=await fetch(url); 
        const data=await response.json();
        
        console.log(data); 
        const random=Math.floor(Math. random() * 30); 
        console.log(random); 
        const quote=data.quotes[random].quote; 
        const author=data.quotes[random].author; 
        
        
        quoteE1.innerText=quote; 
        authorE1.innerText=author; 
        btnE1.disabled=false; 
        btnE1.innerText="Next Quote"; 
        
        
        console.log(data); 
        
    } catch (error) {

        
        
        quoteE1.innerText="An Error Occured"; 
        authorE1.innerText="Error"; 
    }

 
}