const inputE1=document.getElementById("input") ;
const paraE1=document.getElementById("para"); 
const meaningContainerE1=document.getElementById("meaning-container"); 
const meaningE1=document.getElementById("meaning"); 
const titleE1=document.getElementById("title"); 
const audioE1=document.getElementById("audio"); 

async function fetchApI(word){

  try {
    paraE1.style.display="block"; 
    meaningContainerE1.style.display="none"; 
   
    paraE1.innerText=`Searching the meaning of the word "${word}"`;
    const url =`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    const result =await fetch(url).then((res)=>res.json());
    if(result.title)
      {
        meaningContainerE1.style.display="block"; 
        titleE1.innerText=word;
        meaningE1.innerText= "N/A";  
        audioE1.style.display="none";
        paraE1.style.display="none";

        console.log(result);  
      } 
    else{
      paraE1.style.display="none"; 
      meaningContainerE1.style.display="block";
      meaningE1.innerText= result[0].meanings[0].definitions[0].definition;  
      titleE1.innerText= result[0].word;  
      audioE1.style.display="inline-flex"; 
      audioE1.src=result[0].phonetics[0].audio; 
      

    }
  } catch (error) {
    console.log(error); 
    paraE1.innerText=`An Error Occured`;
  }
}

inputE1.addEventListener("keyup",(e)=>
{
   if(e.target.value && e.key==="Enter")
   {
    fetchApI(e.target.value); 
   }
})