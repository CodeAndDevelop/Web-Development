const buttonE1=document.querySelector(".btn"); 
const inputE1=document.getElementById("input"); 
const iconE1=document.querySelector(".far"); 
const alertE1=document.querySelector(".alert"); 

iconE1.addEventListener("click",()=>
{
    
        alertE1.classList.remove("active"); 
    
        setTimeout(()=>
        {
            alertE1.classList.add("active"); 
        },1000)

    
    copied(); 
    
})

function copied()
{
    console.log("selected"); 
    inputE1.select(); 
    inputE1.setSelectionRange(0,99999); 
    navigator.clipboard.writeText(inputE1.value); 
   

    

}

buttonE1.addEventListener("click",()=>
{

    getPassword(); 

})


function getPassword()
{
    const char="0123456789!@#$%^&*abcdefghijklmnopqrstABCDEFGHIJKLMNOPQRSTUVWXYZ"; 
    const passwordlength=10; 
    let password=""; 

    for(let i=0; i<passwordlength; i++)
    {
        const randomNum=Math.floor(Math.random()*char.length); 
        password+=char.substring(randomNum,randomNum+1); 
    
    }
    inputE1.value=password; 
    alertE1.innerText=password+" copied";
    

    
    
    
}




