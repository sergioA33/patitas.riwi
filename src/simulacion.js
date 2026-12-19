const Recepcion = require("./Recepcion");
const RegistroClinico = require("./RegistroClinico");
const Editor = require("./Editor");

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const llegadas = [
    { mascota: "Toby", tipo: "General", motivo: "Control de vacunas", hora: "8:00", minutos: 480 },
    { mascota: "Max", tipo: "General", motivo: "Revision de piel", hora: "8:05", minutos: 485 },
    { mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicacion", hora: "8:10", minutos: 490 },
    { mascota: "Simon", tipo: "General", motivo: "Corte de unas", hora: "8:20", minutos: 500 },
    { mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", hora: "8:25", minutos: 505 },
    { mascota: "Nala", tipo: "General", motivo: "Desparasitacion", hora: "8:40", minutos: 520 },
    { mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", hora: "9:00", minutos: 540 }
];

function formatoHora(minutos) {
    const hora = Math.floor(minutos / 60);
    const minuto = minutos % 60;

    return hora + ":" + String(minuto).padStart(2, "0");
}

let indice = 0;
let tiempo = 480;
let finAtencion = 0;
let actual = null;

const resultados = [];

while (indice < llegadas.length || actual !== null) {

    while (
        indice < llegadas.length &&
        llegadas[indice].minutos <= tiempo
    ) {
        recepcion.registrarLlegada(llegadas[indice]);
        indice++;
    }

    if (actual !== null && tiempo >= finAtencion) {

        const atencion = {
            fecha: "Sabado",
            motivo: actual.motivo,
            veterinario: "Dra. Rios",
            costo: 0,
            horaLlegada: actual.hora,
            horaAtencion: formatoHora(actual.inicio)
        };

        if (actual.mascota === "Rocky") {
            console.log("corrigiendo registro equivocado");

            editor.agregar("Toby", atencion);
            editor.deshacer();
            editor.agregar("Rocky", atencion);
        } else {
            editor.agregar(actual.mascota, atencion);
        }

        actual = null;
    }

    if (actual === null) {
        actual = recepcion.llamarSiguiente();

        if (actual !== null) {
            actual.inicio = tiempo;
            actual.espera = tiempo - actual.minutos;
            finAtencion = tiempo + 20;

            resultados.push(actual);
        } else if (indice < llegadas.length) {
            tiempo = llegadas[indice].minutos;
            continue;
        } else {
            break;
        }
    }

    if (
        indice < llegadas.length &&
        llegadas[indice].minutos < finAtencion
    ) {
        tiempo = llegadas[indice].minutos;
    } else {
        tiempo = finAtencion;
    }
}

function mostrarReporte() {
    console.log("\nREPORTE DE ATENCION");

    for (const turno of resultados) {
        console.log({
            mascota: turno.mascota,
            llegada: turno.hora,
            atencion: formatoHora(turno.inicio),
            espera: turno.espera
        });
    }
}

function mostrarHistoriales() {
    console.log("\nHISTORIALES CLINICOS");

    const mascotas = [
        "Toby", "Max", "Luna", "Simon",
        "Kira", "Nala", "Rocky"
    ];

    for (const mascota of mascotas) {
        const historial = registro.obtenerHistorial(mascota);

        console.log(mascota);

        if (historial !== null) {
            console.table(historial.aArreglo());
        }
    }
}

mostrarReporte();
mostrarHistoriales();

console.log("\nPRUEBA DE SALA VACIA");

const siguiente = recepcion.llamarSiguiente();

if (siguiente === null) {
    console.log("no hay mascotas esperando");
}