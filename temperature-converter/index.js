const CelsiusE1=document.getElementById("celsius"); 
const FahrenheitE1=document.getElementById("fahrenheit"); 
const KelvinE1=document.getElementById("kelvin"); 



function computeTemp(event)
{  

    const currentValue=+event.target.value; 
    console.log("currentValue"); 

    switch (event.target.name) {
        case "celsius":
            FahrenheitE1.value=(currentValue+32).toFixed(2);
            KelvinE1.value=(currentValue+273.32).toFixed(2); 
            break;
        case "fahrenheit":
            console.log("currentValue"); 
            CelsiusE1.value =((currentValue-32)/1.8).toFixed(2);
            KelvinE1.value=((currentValue-32)/1.8+273.32).toFixed(2); 
            break;
        case "kelvin":
            console.log("currentValue"); 
            CelsiusE1.value=(currentValue-273.32).toFixed(2);
            FahrenheitE1.value=((currentValue-273.32)*1.8+32).toFixed(2); 
            break;
         
        default:
            break;
    }

}