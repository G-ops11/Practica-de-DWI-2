const usuario =
sessionStorage.getItem("nutriologo");

if(!usuario){

    window.location.href = "../index.html";
}

document.getElementById("usuario")
.innerText =
"Bienvenido " + usuario;

export function cerrarSesion(){

    sessionStorage.clear();

    window.location.href = "../index.html";
}

window.cerrarSesion = cerrarSesion;