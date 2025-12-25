const crashes=["crash", "kick", "snare","tom"]; 
const containerE1=document.querySelector(".container"); 


crashes.forEach(crash => {
    const btnE1=document.createElement("button"); 
    containerE1.appendChild(btnE1); 
    btnE1.classList.add("btn");  
    btnE1.innerText=crash;
    
    btnE1.style.backgroundImage="url(image/"+crash+".png)";

    const audioE1=document.createElement("audio"); 
    containerE1.appendChild(audioE1); 

    audioE1.src="sound/"+crash+ ".mp3"; 


    btnE1.addEventListener("click",()=>
    {
        audioE1.play(); 
    })

    window.addEventListener("keydown",(event)=>
    {
        if(event.key===crash.slice(0,1))
        {
            audioE1.play(); 
            btnE1.style.transform="scale(.9)"; 
            setTimeout(()=>
            {
                btnE1.style.transform="scale(1)"; 
            })
        }
    })






});