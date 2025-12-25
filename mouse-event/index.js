const containerE1=document.querySelector(".container"); 

window.addEventListener("mousemove",(event)=>
{
    containerE1.innerHTML=`    <div class="Mouse-event">
    <span id="X">${event.clientX}</span>
        <h4>Mouse Position X (px)</h4>
    </div>
    <div class="Mouse-event">
       <span id="Y">${event.clientY}</span> 
        <h4>Mouse Position Y (px)</h4>
    </div>`
})