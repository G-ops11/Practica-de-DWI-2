import {
    obtenerConsultas,
    guardarConsultas
} from "./storage.js";

let editando = false;
let consultaEditando = null;

export function guardarConsulta(){

    const pacienteId =
    document.getElementById("listaPacientes").value;

    const evolucion =
    document.getElementById("evolucion").value;

    const plan =
    document.getElementById("plan").value;

    let consultas = obtenerConsultas();

    if(editando){

        const indice =
        consultas.findIndex(
            c => c.id === consultaEditando
        );

        if(indice !== -1){

            consultas[indice].pacienteId =
            pacienteId;

            consultas[indice].evolucion =
            evolucion;

            consultas[indice].plan =
            plan;
        }

        guardarConsultas(consultas);

        editando = false;
        consultaEditando = null;

        document.getElementById("btnConsulta")
        .innerText = "Guardar Consulta";

        alert("Consulta actualizada correctamente");

    }else{

        const nuevaConsulta = {

            id: Date.now(),

            pacienteId,

            fecha:
            new Date().toLocaleDateString(),

            hora:
            new Date().toLocaleTimeString(),

            evolucion,

            plan
        };

        consultas.unshift(nuevaConsulta);

        guardarConsultas(consultas);

        alert("Consulta guardada correctamente");
    }

    document.getElementById("evolucion").value = "";
    document.getElementById("plan").value = "";
}
window.editarConsulta = function(id){

    const consultas =
    obtenerConsultas();

    const consulta =
    consultas.find(
        c => c.id === id
    );

    if(!consulta){

        return;
    }

    document.getElementById(
        "modalEditar"
    ).style.display = "block";

    document.getElementById(
        "editarEvolucion"
    ).value = consulta.evolucion;

    document.getElementById(
        "editarPlan"
    ).value = consulta.plan;

    document.getElementById(
        "guardarEdicion"
    ).onclick = function(){

        consulta.evolucion =
        document.getElementById(
            "editarEvolucion"
        ).value;

        consulta.plan =
        document.getElementById(
            "editarPlan"
        ).value;

        guardarConsultas(
            consultas
        );

        document.getElementById(
            "modalEditar"
        ).style.display = "none";

        window.dispatchEvent(
            new Event(
                "actualizarConsultas"
            )
        );

        alert(
            "Consulta actualizada correctamente"
        );
    };
}