const birthdayE1=document.getElementById("birthday"); 
const buttonE1=document.querySelector(".btn");
const resultE1=document.getElementById("result"); 

function calculateAge()
{
    let birthday=birthdayE1.value; 
    if(birthday==="")
    {
        alert("please Enter your birthday"); 
    }
    else
    {
        let year=Age(birthday); 
        resultE1.innerHTML=`You are ${year} year${year>1?"s":""} old`; 
    }


}



function Age(birthday)
{
    let currDate=new Date();
    let birthdayDate=new Date(birthday); 
    
    let age=currDate.getFullYear()-birthdayDate.getFullYear();
    let month=currDate.getMonth()-birthdayDate.getMonth();

    
    if(month<0 || (month===0 && currDate.getDate() < birthdayDate.getDate()))
    {
        age--; 
    }
    return age; 
}


buttonE1.addEventListener("click", ()=>
{
    calculateAge(); 
}); 