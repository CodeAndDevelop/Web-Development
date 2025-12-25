const textE1=document.getElementById("text"); 
const TotalE1=document.getElementById("tc"); 
const RemE1=document.getElementById("rc"); 



textE1.addEventListener("keyup",()=>
{
    updateText(); 
})
updateText(); 
function updateText()
{ 

    TotalE1.innerText=textE1.value.length;
    RemE1.innerText=textE1.getAttribute("maxlength")-textE1.value.length; 

}