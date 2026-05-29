export function obtenerPacientes(){

    return JSON.parse(
        localStorage.getItem("pacientes")
    ) || [];
}

export function guardarPacientes(pacientes){

    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );
}

export function obtenerConsultas(){

    return JSON.parse(
        localStorage.getItem("consultas")
    ) || [];
}

export function guardarConsultas(consultas){

    localStorage.setItem(
        "consultas",
        JSON.stringify(consultas)
    );
}

export function obtenerCitas(){

    return JSON.parse(
        localStorage.getItem("citas")
    ) || [];
}

export function guardarCitas(citas){

    localStorage.setItem(
        "citas",
        JSON.stringify(citas)
    );
}