import {
    obtenerCitas,
    guardarCitas
}
from "./storage.js";

let editandoCita = false;
let citaEditando = null;

export function guardarCita(){

    const pacienteId =
    document.getElementById("pacienteCita").value;

    const fecha =
    document.getElementById("fechaCita").value;

    const hora =
    document.getElementById("horaCita").value;

    const motivo =
    document.getElementById("motivoCita").value;

    if(!fecha || !hora){

        alert("Completa todos los campos");

        return;
    }

    let citas =
    obtenerCitas();

    if(editandoCita){

        const index =
        citas.findIndex(
            c => c.id === citaEditando
        );

        if(index !== -1){

            citas[index] = {

                ...citas[index],

                pacienteId,
                fecha,
                hora,
                motivo
            };
        }

        editandoCita = false;

        citaEditando = null;

        document.getElementById("btnCita")
        .innerText =
        "Agendar Cita";

        alert("Cita actualizada");

    }else{

        citas.push({

            id: Date.now(),

            pacienteId,

            fecha,

            hora,

            motivo,

            estado: "Pendiente"
        });

        alert("Cita agendada");
    }

    guardarCitas(citas);

    limpiarFormulario();

    window.dispatchEvent(
        new Event("actualizarCitas")
    );
}

function limpiarFormulario(){

    document.getElementById("fechaCita").value = "";

    document.getElementById("horaCita").value = "";

    document.getElementById("motivoCita").value = "";
}

window.editarCita = function(id){

    const citas =
    obtenerCitas();

    const cita =
    citas.find(
        c => c.id === id
    );

    if(!cita){

        return;
    }

    document.getElementById("pacienteCita").value =
    cita.pacienteId;

    document.getElementById("fechaCita").value =
    cita.fecha;

    document.getElementById("horaCita").value =
    cita.hora;

    document.getElementById("motivoCita").value =
    cita.motivo;

    editandoCita = true;

    citaEditando = id;

    document.getElementById("btnCita")
    .innerText =
    "Guardar Cambios";
}

window.completarCita = function(id){

    const citas =
    obtenerCitas();

    const index =
    citas.findIndex(
        c => c.id === id
    );

    if(index === -1){

        return;
    }

    citas[index].estado =
    "Completada";

    guardarCitas(citas);

    window.dispatchEvent(
        new Event("actualizarCitas")
    );
}