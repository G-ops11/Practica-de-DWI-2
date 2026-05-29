import {
    obtenerPacientes,
    guardarPacientes
}
from "./storage.js";

export function guardarPaciente(){

    const nombre =
    document.getElementById("nombrePaciente").value;

    const edad =
    parseInt(
        document.getElementById("edadPaciente").value
    );

    const peso =
    parseFloat(
        document.getElementById("pesoPaciente").value
    );

    const altura =
    parseFloat(
        document.getElementById("alturaPaciente").value
    );

    if(!nombre || !edad || !peso || !altura){

        alert("Completa todos los campos");

        return;
    }

    const imc =
    peso / (altura * altura);

    const imcRedondeado =
    imc.toFixed(2);

    let diagnostico = "";

    if(imc < 18.5){

        diagnostico = "Bajo Peso";

    }else if(imc < 25){

        diagnostico = "Peso Normal";

    }else if(imc < 30){

        diagnostico = "Sobrepeso";

    }else{

        diagnostico = "Obesidad";
    }

    const pacientes =
    obtenerPacientes();

    const nuevoPaciente = {

        id: Date.now(),

        nombre,
        edad,
        peso,
        altura,

        imc: imcRedondeado,

        diagnostico
    };

    pacientes.push(nuevoPaciente);

    guardarPacientes(pacientes);

    document.getElementById("nombrePaciente").value = "";
    document.getElementById("edadPaciente").value = "";
    document.getElementById("pesoPaciente").value = "";
    document.getElementById("alturaPaciente").value = "";

    alert(
        `Paciente guardado

IMC: ${imcRedondeado}

Diagnóstico: ${diagnostico}`
    );
}