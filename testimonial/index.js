const testimonials =
[
{
    name:"Bikash Kumar Bhusal ", 
    text : "I love Apple! This is an amazing service and it has saved me and my small business so much time. I plan to use it for a long time to come.",
    url:"Bikash.jpg"
},

{
    name:"Puza Bhusal ", 
    text : "Hello everybody. I am studying Law and Journalism and I will be a lawyer and journalist. Isn't that amazing. ",
    url:"Puza.jpg"
},

{
    name:"Lila Paudel ", 
    text : "Hello everybody.I am a House wife. I used to do framing a long year ago . But now I am tired to do farming because I am getting old and I want to rest a while .  ",
    url:"Lila.jpg"
}


]

const imgE1=document.querySelector(".img");
const textE1= document.querySelector(".text"); 
const nameE1=document.querySelector(".username"); 

let idx=0; 
updateTestimonial(); 

function updateTestimonial()
{
    const {name,text,url}= testimonials[idx];
    imgE1.src=url; 
    textE1.innerText=text; 
    nameE1.innerText=name; 
    idx++; 


    if(idx===testimonials.length)
    {
        idx=0; 
    }
    setTimeout(()=>
    {
        updateTestimonial(); 
    },5000)
}


