function ConcatenarCadena(){
    
    NombreCliente=document.getElementById("cajaNombre").value;
    ApellidoPa.Cliente=document.getElementById("cajaApellidoPaterno").value;
    ApellidoMa.Cliente=document.getElementById("cajaApellidoMaterno").value;
    NombreCompleto=NombreCliente+" "+ApellidoPa.Cliente+" "+ApellidoMa.Cliente;
    document.getElementById("cajaNombreCompleto").value=NombreCompleto;
}