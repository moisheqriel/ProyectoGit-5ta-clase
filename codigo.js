function convertidorMetrosAKilometros(){
    //Una variable es un espacio en memoria donde se almacena un valor
    /*Para los comentarios más extensos + de un párrafo*/
    //Asignación el valor de la caja 
    metros=parseInt(document.getElementById("cajametros").value);
    //Operación
    kilometros=metros/1000;
    //Craga  el valor de la variable en kilometros en la caja de texto
    document.getElementById("cajakm").value=kilometros;
}

function EquivalenciaFahrenheitCelsius(){

    fahrenheit=parseInt(document.getElementById("caja°F").value);
    celsius=(fahrenheit-32) *5/9;
    document.getElementById("caja°C").value=celsius;

}

function ConvertidorPesoMXAUSD(){

    MX=parseInt(document.getElementById("cajaMX").value);
    USD=MX *18.42;
    document.getElementById("cajaUSD").value=USD;

}


function CalculadoraDeIMC(){

    Kg=parseInt(document.getElementById("cajakg").value);
    m=parseInt(document.getElementById("cajam").value);
    IMC= Kg/(m*m);
    document.getElementById("cajaimc").value=IMC;

}