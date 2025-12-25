const countersE1=document.querySelectorAll(".counter"); 


countersE1.forEach((counterE1) => {

counterE1.innerText="0"; 
increment(); 

function increment()
{
    let currentNum=+counterE1.innerText; 
    const dataCeli=counterE1.getAttribute("data-celi"); 

    const incrementValue=dataCeli/15; 
   

    
    if(currentNum<dataCeli)
        {
        currentNum=Math.ceil(currentNum+incrementValue);
        counterE1.innerText=currentNum; 
        setTimeout(() => {
            increment(); 
        }, 50);
    }
    else
    {
        counterE1.innerText=dataCeli; 
    }
}


    
});