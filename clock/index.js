const MinuteE1=document.querySelector(".minute"); 
const SecondE1=document.querySelector(".second"); 
const HourE1=document.querySelector(".hour"); 



function update()
{



const date=new Date(); 
const minute= date.getMinutes(); 
const hour=date.getHours(); 
const second=date.getSeconds(); 



MinuteE1.style.transform=`rotate(${minute*360/60}deg)`; 
HourE1.style.transform=`rotate(${hour*360/12}deg)`; 
SecondE1.style.transform=`rotate(${second*360/60}deg)`; 

console.log(`${hour}:${minute}:${second}`);




 
}

let a=setInterval(()=>
{
    update(); 
},1000); 

console.log(a); 

