const btnE1=document.getElementById("btn"); 
const emojiNameE1=document.getElementById("emoji"); 


const Emoji=[]; 

async function getEmoji()
{
    let response=await fetch("https://emoji-api.com/emojis?access_key=1aa7f4245e3bcbad3dd070604ee42f6637acbe34");

    data=await response.json();
    
     

    for(let i=0; i<1500; i++)
    {
        
        Emoji.push({
            emojiName:data[i].character, 
            emojiCode:data[i].unicodeName,
        }); 
    }
}
getEmoji(); 
console.log(Emoji); 

btnE1.addEventListener("click",()=>
{  
    const random=Math.floor(Math.random()*Emoji.length); 
    console.log(random); 
    btnE1.innerText=Emoji[random].emojiName; 
    emojiNameE1.innerText=Emoji[random].emojiCode; 
    

})

