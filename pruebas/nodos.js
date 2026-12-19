const Nodo = require("../src/Nodo");

const atencion1 = {
    fecha: "02/02",
    motivo: "Vacunacion",
    veterinario: "Dra. Rios",
    costo: 85000
};

const atencion2 = {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gomez",
    costo: 40000
};

const atencion3 = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Rios",
    costo: 150000
};

const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

const cabeza = nodo1;

let actual = cabeza;
let total = 0;

while (actual !== null) {
    console.log(actual.dato);
    total += actual.dato.costo;
    actual = actual.siguiente;
}

console.log("costo total:", total);

nodo1.siguiente = null;

actual = cabeza;

console.log("recorrido despues de perder el enlace:");

while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}