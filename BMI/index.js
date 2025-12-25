const heightE1=document.getElementById("height"); 
const weightE1=document.getElementById("Weight"); 
const resultE1=document.getElementById("result"); 
const weightCondition=document.getElementById("weight-condition");

const btnE1=document.querySelector(".btn"); 


function calculate()
{
    const height=heightE1.value/100; 
    const weight=weightE1.value; 
    
    const result=weight/(height*height); 
    
    resultE1.value=result; 

    if(result<18.5)
    {
        weightCondition.innerText="Under Weight"; 
    }
    else if(result>=18.5 && result<=24.9)
    {
        weightCondition.innerText="Normal Weight"; 
    }
    else if(result>=25 && result<=29.9)
    {
        weightCondition.innerText="Over Weight"; 
    }
    else if(result>=30)
    {
        weightCondition.innerText="Obesity"; 
    }

    
}

btnE1.addEventListener("click",()=>
{
    calculate(); 
}); 