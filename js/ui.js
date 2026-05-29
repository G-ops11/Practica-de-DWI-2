import "./auth.js";

import {
    obtenerPacientes,
    obtenerConsultas,
    obtenerCitas
}
from "./storage.js";

import {
    guardarPaciente
}
from "./pacientes.js";

import {
    guardarConsulta
}
from "./consultas.js";

import {
    guardarCita
}
from "./citas.js";

document.getElementById("btnPaciente")
.addEventListener("click", () => {

    guardarPaciente();

    cargarPacientes();

    mostrarPacientes();

    actualizarEstadisticas();
});

document.getElementById("btnConsulta")
.addEventListener("click", () => {

    guardarConsulta();

    mostrarHistorial();

    actualizarEstadisticas();
});

document.getElementById("btnCita")
.addEventListener("click", () => {

    guardarCita();

    mostrarCitas();

    actualizarEstadisticas();
});

document.getElementById("btnLimpiar")
.addEventListener(
    "click",
    limpiarDatos
);


window.addEventListener(
    "actualizarConsultas",
    mostrarHistorial
);

document.getElementById(
    "cerrarModal"
).onclick = function(){

    document.getElementById(
        "modalEditar"
    ).style.display = "none";
};


function cargarPacientes(){

    const pacientes =
    obtenerPacientes();

    const selectConsulta =
    document.getElementById(
        "listaPacientes"
    );

    const selectCita =
    document.getElementById(
        "pacienteCita"
    );

    selectConsulta.innerHTML = "";
    selectCita.innerHTML = "";

    pacientes.forEach(paciente => {

        const opcion = `

        <option value="${paciente.id}">
            ${paciente.nombre}
        </option>

        `;

        selectConsulta.innerHTML += opcion;
        selectCita.innerHTML += opcion;
    });
}

function mostrarPacientes(){

    const pacientes =
    obtenerPacientes();

    const contenedor =
    document.getElementById(
        "listaDatosPacientes"
    );

    contenedor.innerHTML = "";

    pacientes.forEach(paciente => {

        contenedor.innerHTML += `

        <div class="consulta">

            <h3>${paciente.nombre}</h3>

            <p>
            <strong>Edad:</strong>
            ${paciente.edad}
            </p>

            <p>
            <strong>Peso:</strong>
            ${paciente.peso}
            </p>

            <p>
            <strong>Altura:</strong>
            ${paciente.altura}
            </p>

            <p>
            <strong>IMC:</strong>
            ${paciente.imc}
            </p>

            <p>
            <strong>Diagnóstico:</strong>
            ${paciente.diagnostico}
            </p>

        </div>

        `;
    });
}

function mostrarHistorial(){

    const historial =
    document.getElementById(
        "resultadoHistorial"
    );

    const consultas =
    obtenerConsultas();

    const pacientes =
    obtenerPacientes();

    historial.innerHTML = "";

    consultas.forEach(c => {

        const paciente =
        pacientes.find(
            p => p.id == c.pacienteId
        );

        if(!paciente){

            return;
        }

        historial.innerHTML += `

        <div class="consulta">

            <h3>${paciente.nombre}</h3>

            <p>
            <strong>Fecha:</strong>
            ${c.fecha}
            </p>

            <p>
            <strong>Hora:</strong>
            ${c.hora}
            </p>

            <p>
            <strong>Evolución:</strong>
            ${c.evolucion}
            </p>

            <p>
            <strong>Plan:</strong>
            ${c.plan}
            </p>

            <button
            onclick="editarConsulta(${c.id})">

                Editar

            </button>

        </div>

        `;
    });
}

function mostrarCitas(){

    const contenedor =
    document.getElementById(
        "listaCitas"
    );

    const citas =
    obtenerCitas();

    const pacientes =
    obtenerPacientes();

    contenedor.innerHTML = "";

    citas.forEach(cita => {

        const paciente =
        pacientes.find(
            p => p.id == cita.pacienteId
        );

        if(!paciente){

            return;
        }

        const colorEstado =

        cita.estado === "Completada"

        ? "#51cf66"

        : "#ffd43b";

        contenedor.innerHTML += `

        <div
        class="consulta"
        style="
        border-left:
        6px solid ${colorEstado};
        ">

            <h3>
                ${paciente.nombre}
            </h3>

            <p>
                <strong>Fecha:</strong>
                ${cita.fecha}
            </p>

            <p>
                <strong>Hora:</strong>
                ${cita.hora}
            </p>

            <p>
                <strong>Motivo:</strong>
                ${cita.motivo}
            </p>

            <p>
                <strong>Estado:</strong>
                ${cita.estado}
            </p>

            <button
            onclick="editarCita(${cita.id})">

                Editar

            </button>

            ${
                cita.estado === "Pendiente"

                ?

                `<button
                onclick="completarCita(${cita.id})">

                    Marcar Completada

                </button>`

                :

                ""
            }

        </div>

        `;
    });
}

function actualizarEstadisticas(){

    const totalPacientes =
    document.getElementById(
        "totalPacientes"
    );

    const totalConsultas =
    document.getElementById(
        "totalConsultas"
    );

    const totalCitas =
    document.getElementById(
        "totalCitas"
    );

    if(totalPacientes){

        totalPacientes.innerText =
        `Pacientes: ${obtenerPacientes().length}`;
    }

    if(totalConsultas){

        totalConsultas.innerText =
        `Consultas: ${obtenerConsultas().length}`;
    }

    if(totalCitas){

        totalCitas.innerText =
        `Citas: ${obtenerCitas().length}`;
    }
}

function limpiarDatos(){

    const confirmar = confirm(
        "¿Seguro que deseas eliminar todos los datos?"
    );

    if(!confirmar){

        return;
    }

    localStorage.removeItem(
        "pacientes"
    );

    localStorage.removeItem(
        "consultas"
    );

    localStorage.removeItem(
        "citas"
    );

    document.getElementById(
        "listaDatosPacientes"
    ).innerHTML = "";

    document.getElementById(
        "resultadoHistorial"
    ).innerHTML = "";

    document.getElementById(
        "listaCitas"
    ).innerHTML = "";

    document.getElementById(
        "listaPacientes"
    ).innerHTML = "";

    document.getElementById(
        "pacienteCita"
    ).innerHTML = "";

    actualizarEstadisticas();

    alert(
        "Pacientes, consultas y citas eliminadas correctamente"
    );
}

window.addEventListener(
    "actualizarCitas",
    mostrarCitas
);

cargarPacientes();

mostrarPacientes();

mostrarHistorial();

mostrarCitas();

actualizarEstadisticas();