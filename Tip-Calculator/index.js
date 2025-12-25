const totalE1=document.getElementById("total"); 
const billE1=document.getElementById("bill-amount"); 
const perE1=document.getElementById("tip-per"); 
const btnE1=document.getElementById("btn"); 


btnE1.addEventListener("click",()=>
{

    const bill=billE1.value; 
    const tip=perE1.value; 
    const total=bill*(1+tip/100);
    totalE1.innerText=`Total: Rs ${total.toFixed(2)}`;  
    

});