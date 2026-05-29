function login(){

    const nombre =
    document.getElementById("nombreNutriologo").value;

    if(nombre.trim() === ""){

        alert("Ingresa tu nombre");

        return;
    }

    sessionStorage.setItem(
        "nutriologo",
        nombre
    );

    window.location.href = "panel.html";
}