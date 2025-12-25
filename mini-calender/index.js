const monthE1=document.getElementById("month-name"); 
const dayE1=document.getElementById("day-name"); 
const dateE1=document.getElementById("date-name"); 
const yearE1=document.getElementById("year-name");

date=new Date();

const month=date.getMonth(); 
monthE1.innerText=date.toLocaleString("en",{
    month:"long"
});


dayE1.innerText=date.toLocaleString("en",
    {
    weekday:"long"

})

dateE1.innerText=date.getDate(); 
yearE1.innerText=date.getFullYear(); 