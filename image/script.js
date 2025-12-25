const imageContainerE1=document.querySelector(".image-container"); 

const btnE1=document.querySelector(".btn"); 


btnE1.addEventListener("click",()=>
{
   imgNum=10; 
    addNewImages(); 
})


function addNewImages()
{
    for (let index = 0; index < imgNum; index++) {
        
        const newImageE1=document.createElement("img"); 
        let src=`https://picsum.photos/300?random=${Math.floor(Math.random()*2000)}`;
       
        const img = document.querySelector("img"); 
        img.src = "https://picsum.photos/200/301";
        imageContainerE1.appendChild(newImageE1);
        console.log(src);
    }

}